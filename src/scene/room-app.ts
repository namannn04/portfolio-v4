import * as THREE from 'three';
import { CSS3DObject, CSS3DRenderer } from 'three/examples/jsm/renderers/CSS3DRenderer.js';
import { buildRoom, SCREEN } from './room';
import { RoomAudio } from './audio';

export function webglOk() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export type RoomElements = {
  canvas: HTMLCanvasElement;
  cssLayer: HTMLElement;
  capture: HTMLElement;
  hud: HTMLElement;
  hint: HTMLElement;
  loader: HTMLElement;
  enterBtn: HTMLButtonElement;
  muteBtn: HTMLButtonElement;
  fillEl: HTMLElement;
  statusEl: HTMLElement;
};

/** Builds the 3D room into the given elements. Returns a function that tears everything down. */
export function initRoom(els: RoomElements): () => void {
  const { canvas, cssLayer, capture, hud, hint, loader, enterBtn, muteBtn, fillEl, statusEl } = els;
  const isTouch = matchMedia('(pointer: coarse)').matches;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // every listener, timer and frame is tracked so React can unmount the room cleanly
  const abort = new AbortController();
  const signal = abort.signal;
  const timers = new Set<number>();
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  };
  let raf = 0;

  // ---------- renderers ----------
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.setClearColor(0x050507, 1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const cssRenderer = new CSS3DRenderer();
  cssRenderer.setSize(innerWidth, innerHeight);
  cssLayer.appendChild(cssRenderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x050507, 4, 9);
  const cssScene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.01, 40);

  // ---------- lights ----------
  scene.add(new THREE.HemisphereLight('#6d7fb8', '#1a120c', 0.55));
  const moon = new THREE.DirectionalLight('#8aa6ff', 0.9);
  moon.position.set(-2.5, 2.6, 1.2);
  moon.castShadow = true;
  moon.shadow.mapSize.set(1024, 1024);
  moon.shadow.camera.left = -1.5;
  moon.shadow.camera.right = 1.5;
  moon.shadow.camera.top = 1.5;
  moon.shadow.camera.bottom = -1.5;
  moon.shadow.bias = -0.0005;
  scene.add(moon);
  const fill = new THREE.PointLight('#ffb36b', 0.6, 4, 2);
  fill.position.set(1.2, 1.9, 1.4);
  scene.add(fill);

  // ---------- room ----------
  const room = buildRoom();
  scene.add(room.group);

  // ---------- the screen: an iframe placed exactly over the CRT glass ----------
  const SCREEN_PX = { w: 1280, h: 960 };
  const wrap = document.createElement('div');
  wrap.className = 'screen-wrap';
  // The power-on animation runs on an inner element: animating the CSS3D element itself
  // would override the 3D transform the renderer writes to it.
  const tube = document.createElement('div');
  tube.className = 'screen-tube';
  const iframe = document.createElement('iframe');
  iframe.title = 'NamanOS';
  iframe.allow = 'autoplay';
  tube.appendChild(iframe);
  wrap.appendChild(tube);
  // Browsers lose precision when CSS 3D transforms use metre-sized units, so the CSS scene
  // lives at 1000x scale and is drawn with a scaled copy of the camera.
  const CSS_SCALE = 1000;
  const cssCamera = new THREE.PerspectiveCamera(camera.fov, camera.aspect, 10, 40000);
  const cssObj = new CSS3DObject(wrap);
  cssObj.position.copy(SCREEN.center).multiplyScalar(CSS_SCALE);
  cssObj.scale.setScalar((SCREEN.width / SCREEN_PX.w) * CSS_SCALE);
  cssScene.add(cssObj);

  // ---------- camera rig ----------
  const IDLE_TARGET = new THREE.Vector3(-0.04, 1.0, -0.12);
  const rig = { yaw: 0.42, pitch: 0.2, radius: 1.5, dragYaw: 0, dragPitch: 0, px: 0, py: 0 };
  const focusPose = () => {
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const fillPct = isTouch ? 0.98 : 0.9;
    const dh = SCREEN.height / fillPct / (2 * Math.tan(vFov / 2));
    const dw = SCREEN.width / fillPct / (2 * Math.tan(vFov / 2) * camera.aspect);
    const d = Math.max(dh, dw);
    return { pos: SCREEN.center.clone().add(new THREE.Vector3(0, 0, d)), target: SCREEN.center.clone() };
  };
  const idleRadius = () => rig.radius * THREE.MathUtils.clamp(1.15 / camera.aspect, 1, 2.3);
  function idlePose(t: number) {
    const sway = reducedMotion ? 0 : Math.sin(t * 0.15) * 0.03;
    const yaw = rig.yaw + rig.dragYaw + rig.px * 0.08 + sway;
    const pitch = rig.pitch + rig.dragPitch + rig.py * 0.04;
    const r = idleRadius();
    const pos = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch) * r, Math.sin(pitch) * r, Math.cos(yaw) * Math.cos(pitch) * r).add(IDLE_TARGET);
    return { pos, target: IDLE_TARGET.clone() };
  }

  type Mode = 'intro' | 'idle' | 'to-focus' | 'focus' | 'to-idle';
  let mode: Mode = 'intro';
  const camPos = new THREE.Vector3(2.2, 2.3, 3.8);
  const camTarget = IDLE_TARGET.clone();
  let tween: { fromP: THREE.Vector3; fromT: THREE.Vector3; t: number; dur: number; to: () => { pos: THREE.Vector3; target: THREE.Vector3 } } | null = null;
  const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  function startTween(to: () => { pos: THREE.Vector3; target: THREE.Vector3 }, dur: number) {
    tween = { fromP: camPos.clone(), fromT: camTarget.clone(), t: 0, dur: reducedMotion ? 0.01 : dur, to };
  }

  // ---------- audio ----------
  const audio = new RoomAudio();
  let muted = localStorage.getItem('nd-muted') === '1';
  function applyMute() {
    audio.setMuted(muted);
    muteBtn.textContent = `Sound: ${muted ? 'off' : 'on'}`;
    muteBtn.setAttribute('aria-pressed', String(muted));
    iframe.contentWindow?.postMessage({ type: 'scene:mute', muted }, location.origin);
  }
  muteBtn.addEventListener(
    'click',
    () => {
      muted = !muted;
      localStorage.setItem('nd-muted', muted ? '1' : '0');
      applyMute();
    },
    { signal },
  );

  // ---------- hints ----------
  let hintTimer = 0;
  function showHint(html: string, ms = 0) {
    hint.innerHTML = html;
    hint.classList.remove('hidden');
    clearTimeout(hintTimer);
    if (ms) hintTimer = later(() => hint.classList.add('hidden'), ms);
  }

  // ---------- focus / unfocus ----------
  function focusScreen() {
    if (mode === 'focus' || mode === 'to-focus' || mode === 'intro') return;
    if (isTouch && innerWidth < 760) {
      // Phones: the desktop is easier to use full screen.
      audio.whoosh();
      mode = 'to-focus';
      startTween(focusPose, 1.0);
      later(() => (location.href = '/os?skipboot'), 900);
      return;
    }
    mode = 'to-focus';
    audio.whoosh();
    capture.classList.add('off');
    document.body.classList.add('focused');
    startTween(focusPose, 1.3);
    showHint('Press <kbd>ESC</kbd> or click outside the screen to step back', 4000);
  }
  function unfocus() {
    if (mode !== 'focus' && mode !== 'to-focus') return;
    mode = 'to-idle';
    document.body.classList.remove('focused');
    audio.whoosh();
    capture.classList.remove('off');
    (document.activeElement as HTMLElement | null)?.blur?.();
    startTween(() => idlePose(clock.elapsedTime), 1.3);
    showHint('Click the monitor to use the computer', 3500);
  }

  addEventListener(
    'keydown',
    (e) => {
      if (e.code === 'Escape') unfocus();
      pressKey(e.code, true);
    },
    { signal },
  );
  addEventListener('keyup', (e) => pressKey(e.code, false), { signal });
  cssRenderer.domElement.addEventListener(
    'pointerdown',
    (e) => {
      if (mode === 'focus' && e.target !== iframe) unfocus();
    },
    { signal },
  );

  // ---------- raycasting & drag in idle mode ----------
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let drag: { x: number; y: number; yaw: number; pitch: number; moved: boolean } | null = null;
  function hitMonitor(x: number, y: number) {
    ndc.set((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObjects(room.clickables, false).length > 0;
  }
  capture.addEventListener(
    'pointerdown',
    (e) => {
      capture.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, yaw: rig.dragYaw, pitch: rig.dragPitch, moved: false };
    },
    { signal },
  );
  capture.addEventListener('pointermove', (e) => {
    rig.px = (e.clientX / innerWidth) * 2 - 1;
    rig.py = (e.clientY / innerHeight) * 2 - 1;
    if (drag) {
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
      rig.dragYaw = THREE.MathUtils.clamp(drag.yaw - dx * 0.004, -0.95, 0.75);
      rig.dragPitch = THREE.MathUtils.clamp(drag.pitch + dy * 0.003, -0.15, 0.45);
      capture.style.cursor = 'grabbing';
    } else if (mode === 'idle') capture.classList.toggle('hover', hitMonitor(e.clientX, e.clientY));
  }, { signal });
  capture.addEventListener('pointerup', (e) => {
    const d = drag;
    drag = null;
    capture.style.cursor = '';
    if (d && !d.moved && mode === 'idle' && hitMonitor(e.clientX, e.clientY)) focusScreen();
  }, { signal });

  // ---------- messages from the OS ----------
  const pointerTarget = new THREE.Vector2(0.5, 0.5);
  const mouseHome = room.mouse.position.clone();
  function pressKey(code: string, down: boolean) {
    const k = room.keys.get(code);
    if (k) k.position.y = k.userData.baseY - (down ? 0.004 : 0);
    if (k || down) audio.key(down, code === 'Space' || code === 'Enter' || code === 'Backspace' || code.startsWith('Shift'));
  }
  addEventListener('message', (e) => {
    if (e.origin !== location.origin || !e.data || typeof e.data.type !== 'string') return;
    const m = e.data;
    switch (m.type) {
      case 'os:key':
        if (m.key === 'Escape' && m.down) unfocus();
        pressKey(m.key, m.down);
        break;
      case 'os:mouse':
        room.mouseButton.position.y = room.mouseButton.userData.baseY - (m.down ? 0.0015 : 0);
        audio.click(m.down);
        if (mode === 'idle' && m.down) focusScreen();
        break;
      case 'os:pointer':
        pointerTarget.set(m.x, m.y);
        break;
      case 'os:ready':
        screenOn = true;
        applyMute();
        break;
      case 'os:shutdown':
        screenOn = false;
        break;
    }
  }, { signal });

  // ---------- resize ----------
  function resize() {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    cssCamera.aspect = camera.aspect;
    cssCamera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    cssRenderer.setSize(innerWidth, innerHeight);
    if (mode === 'focus') {
      const p = focusPose();
      camPos.copy(p.pos);
      camTarget.copy(p.target);
    }
  }
  addEventListener('resize', resize, { signal });
  resize();

  // ---------- loop ----------
  const clock = new THREE.Clock();
  let screenOn = false;
  let glow = 0;
  function tick() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    if (tween) {
      tween.t = Math.min(1, tween.t + dt / tween.dur);
      const k = ease(tween.t);
      const to = tween.to();
      camPos.lerpVectors(tween.fromP, to.pos, k);
      camTarget.lerpVectors(tween.fromT, to.target, k);
      if (tween.t >= 1) {
        tween = null;
        if (mode === 'to-focus') {
          mode = 'focus';
          iframe.contentWindow?.focus();
        } else if (mode === 'to-idle' || mode === 'intro') mode = 'idle';
      }
    } else if (mode === 'idle') {
      const p = idlePose(t);
      camPos.lerp(p.pos, 1 - Math.exp(-dt * 4));
      camTarget.lerp(p.target, 1 - Math.exp(-dt * 4));
    }
    camera.position.copy(camPos);
    camera.lookAt(camTarget);

    // CRT glow and LED follow the OS power state
    glow += ((screenOn ? 1 : 0) - glow) * (1 - Math.exp(-dt * 3));
    room.screenGlow.intensity = glow * (0.55 + Math.sin(t * 60) * 0.02);
    room.led.emissiveIntensity = 0.2 + glow * 2.2;

    // mouse glides over the pad with the cursor inside the OS
    const mx = mouseHome.x + (pointerTarget.x - 0.5) * 0.14;
    const mz = mouseHome.z + (pointerTarget.y - 0.5) * 0.1;
    room.mouse.position.x += (mx - room.mouse.position.x) * (1 - Math.exp(-dt * 12));
    room.mouse.position.z += (mz - room.mouse.position.z) * (1 - Math.exp(-dt * 12));

    // steam
    for (const s of room.steam) {
      s.userData.t = (s.userData.t + dt * 0.22) % 1;
      const k = s.userData.t as number;
      const o = s.userData.origin as THREE.Vector3;
      s.position.set(o.x + Math.sin(k * 6 + t) * 0.012 * k, o.y + k * 0.16, o.z + Math.cos(k * 5 + t) * 0.008 * k);
      s.scale.setScalar(0.02 + k * 0.05);
      (s.material as THREE.SpriteMaterial).opacity = Math.sin(k * Math.PI) * 0.22;
    }

    // dust drifts slowly through the lamp light
    if (!reducedMotion) {
      room.dust.rotation.y = Math.sin(t * 0.05) * 0.1;
      room.dust.position.y = Math.sin(t * 0.2) * 0.02;
    }
    // fade dust out as the camera nears the glass so specks never sit on top of the page
    const near = THREE.MathUtils.clamp((camPos.distanceTo(SCREEN.center) - 0.45) / 0.5, 0, 1);
    (room.dust.material as THREE.PointsMaterial).opacity = near * 0.55;
    room.dust.visible = near > 0.01;
    room.lamp.intensity = 9 + Math.sin(t * 2.1) * 0.08;

    renderer.render(scene, camera);
    cssCamera.position.copy(camera.position).multiplyScalar(CSS_SCALE);
    cssCamera.quaternion.copy(camera.quaternion);
    cssRenderer.render(cssScene, cssCamera);
    raf = requestAnimationFrame(tick);
  }

  // ---------- loading & entry ----------
  const steps = ['building the room...', 'warming up the CRT...', 'brewing coffee...', 'setting up the chessboard...', 'ready.'];
  let step = 0;
  const stepTimer = setInterval(() => {
    step++;
    fillEl.style.width = `${(step / (steps.length - 1)) * 100}%`;
    statusEl.textContent = steps[Math.min(step, steps.length - 1)];
    if (step >= steps.length - 1) {
      clearInterval(stepTimer);
      enterBtn.disabled = false;
      enterBtn.focus();
    }
  }, 280);

  // compile shaders and render once behind the loader so the first visible frame is smooth
  renderer.compile(scene, camera);
  camera.position.copy(camPos);
  camera.lookAt(camTarget);
  raf = requestAnimationFrame(tick);

  enterBtn.addEventListener('click', () => {
    if (loader.classList.contains('gone')) return;
    loader.classList.add('gone');
    hud.classList.remove('hidden');
    audio.start();
    applyMute();
    startTween(() => idlePose(clock.elapsedTime), 3.2);
    later(() => {
      audio.powerOn();
      tube.classList.add('power-on');
      iframe.src = '/os';
    }, 1200);
    later(() => showHint(isTouch ? 'Tap the monitor to use the computer · drag to look around' : 'Click the monitor to use the computer · drag to look around', 6000), 3400);
  }, { signal });

  return () => {
    abort.abort();
    cancelAnimationFrame(raf);
    clearInterval(stepTimer);
    timers.forEach((id) => clearTimeout(id));
    audio.dispose();
    document.body.classList.remove('focused');
    cssRenderer.domElement.remove();
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      mesh.geometry?.dispose();
      const mats = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
      mats.forEach((m) => {
        Object.values(m).forEach((v) => v instanceof THREE.Texture && v.dispose());
        m.dispose();
      });
    });
    renderer.dispose();
  };
}

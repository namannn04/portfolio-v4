import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  labelTexture,
  loadImage,
  nightSkyTexture,
  photoFrameTexture,
  posterTexture,
  rugTexture,
  stickyNoteTexture,
  wallTexture,
  woodTexture,
} from './textures';

export const DESK_Y = 0.75;
export const SCREEN = { center: new THREE.Vector3(0, 1.135, -0.0785), width: 0.384, height: 0.288 };

export type Room = {
  group: THREE.Group;
  screenHole: THREE.Mesh;
  monitor: THREE.Group;
  keys: Map<string, THREE.Mesh>;
  mouse: THREE.Group;
  mouseButton: THREE.Mesh;
  led: THREE.MeshStandardMaterial;
  screenGlow: THREE.PointLight;
  lamp: THREE.SpotLight;
  lampBulb: THREE.MeshStandardMaterial;
  steam: THREE.Sprite[];
  dust: THREE.Points;
  clickables: THREE.Object3D[];
};

const mat = (color: string, o: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0, ...o });

function shadow<T extends THREE.Object3D>(o: T, cast = true, receive = true) {
  o.traverse((c) => {
    if ((c as THREE.Mesh).isMesh) {
      c.castShadow = cast;
      c.receiveShadow = receive;
    }
  });
  return o;
}

function box(w: number, h: number, d: number, m: THREE.Material, r = 0) {
  const g = r > 0 ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d);
  return new THREE.Mesh(g, m);
}

// ---------------- room shell ----------------
function buildShell(g: THREE.Group) {
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), mat('#2a1d14', { map: woodTexture('#3b2a1c', '#21160d', 21, [6, 6]), roughness: 0.85 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  g.add(floor);

  const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.6), mat('#fff', { map: rugTexture(), roughness: 1 }));
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0, 0.003, 0.5);
  rug.receiveShadow = true;
  g.add(rug);

  const wallMat = mat('#ffffff', { map: wallTexture(), roughness: 0.95 });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.2), wallMat);
  back.position.set(0, 1.6, -0.62);
  back.receiveShadow = true;
  g.add(back);
  const left = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.2), wallMat);
  left.rotation.y = Math.PI / 2;
  left.position.set(-2.2, 1.6, 2.2);
  left.receiveShadow = true;
  g.add(left);

  // skirting board
  const skirt = box(8, 0.1, 0.02, mat('#16161b'));
  skirt.position.set(0, 0.05, -0.61);
  g.add(skirt);

  // window with a night skyline
  const win = new THREE.Group();
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: nightSkyTexture() }));
  win.add(sky);
  const frameM = mat('#d9d4c7', { roughness: 0.5 });
  for (const [w, h, x, y] of [
    [1.0, 0.05, 0, 0.475],
    [1.0, 0.05, 0, -0.475],
    [0.05, 1.0, 0.475, 0],
    [0.05, 1.0, -0.475, 0],
    [0.025, 0.9, 0, 0],
    [0.9, 0.025, 0, 0],
  ] as const) {
    const b = box(w, h, 0.04, frameM);
    b.position.set(x, y, 0.02);
    win.add(b);
  }
  const sill = box(1.1, 0.03, 0.12, frameM);
  sill.position.set(0, -0.51, 0.05);
  win.add(sill);
  win.position.set(-1.25, 1.62, -0.6);
  g.add(shadow(win, false, true));

  // poster
  const poster = new THREE.Group();
  const pframe = box(0.46, 0.63, 0.02, mat('#111'));
  poster.add(pframe);
  const art = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.59), mat('#fff', { roughness: 0.4 }));
  art.position.z = 0.011;
  poster.add(art);
  poster.position.set(0.95, 1.62, -0.6);
  poster.rotation.z = -0.015;
  g.add(shadow(poster, false, true));
  // wait for web fonts so the poster text is not drawn in a fallback face
  Promise.all([loadImage('/assets/nd-logo.png'), document.fonts.ready]).then(([img]) => {
    (art.material as THREE.MeshStandardMaterial).map = posterTexture(img);
    (art.material as THREE.MeshStandardMaterial).needsUpdate = true;
  });

  // shelf with books above the desk
  const shelf = box(0.8, 0.025, 0.18, mat('#5a3a22', { map: woodTexture('#6b4529', '#3e2513', 5) }));
  shelf.position.set(-0.05, 1.82, -0.52);
  g.add(shadow(shelf));
  const bookColors = ['#8b1e1e', '#1e3d8b', '#2f6b3a', '#c29a2a', '#3b3b3b', '#6b2f6b', '#1f6b6b'];
  let bx = -0.38;
  for (let i = 0; i < 11; i++) {
    const w = 0.025 + ((i * 37) % 10) / 400;
    const h = 0.16 + ((i * 53) % 7) / 100;
    const b = box(w, h, 0.14, mat(bookColors[i % bookColors.length], { roughness: 0.8 }));
    b.position.set(bx + w / 2, 1.833 + h / 2, -0.52);
    if (i === 9) {
      b.rotation.z = 0.35;
      b.position.x += 0.03;
    }
    bx += w + 0.004;
    g.add(shadow(b));
  }
  const trophy = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.018, 0.07, 16), mat('#d9a521', { metalness: 0.9, roughness: 0.25 }));
  trophy.position.set(0.25, 1.92, -0.52);
  const tBase = box(0.06, 0.03, 0.05, mat('#222'));
  tBase.position.set(0.25, 1.85, -0.52);
  const tStem = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.04), trophy.material);
  tStem.position.set(0.25, 1.875, -0.52);
  g.add(shadow(trophy), shadow(tBase), shadow(tStem));
}

// ---------------- desk ----------------
function buildDesk(g: THREE.Group) {
  const top = box(1.9, 0.045, 0.95, mat('#fff', { map: woodTexture('#7a4b2a', '#4d2c15', 13), roughness: 0.55 }), 0.008);
  top.position.set(0, DESK_Y - 0.0225, -0.1);
  g.add(shadow(top));
  const legM = mat('#1b1b1f', { metalness: 0.6, roughness: 0.4 });
  for (const x of [-0.88, 0.88])
    for (const z of [-0.52, 0.3]) {
      const leg = box(0.05, DESK_Y - 0.045, 0.05, legM);
      leg.position.set(x, (DESK_Y - 0.045) / 2, z);
      g.add(shadow(leg));
    }
  // drawer unit
  const drawer = box(0.42, 0.5, 0.8, mat('#1e1e23', { roughness: 0.5 }));
  drawer.position.set(0.6, 0.45, -0.12);
  g.add(shadow(drawer));
  for (let i = 0; i < 2; i++) {
    const handle = box(0.12, 0.015, 0.015, mat('#aaa', { metalness: 0.9, roughness: 0.3 }));
    handle.position.set(0.6, 0.6 - i * 0.22, 0.29);
    g.add(handle);
  }
  // mouse pad
  const pad = box(0.26, 0.004, 0.22, mat('#191c22', { roughness: 1 }), 0.002);
  pad.position.set(0.37, DESK_Y + 0.002, 0.16);
  g.add(shadow(pad, false, true));
}

// ---------------- CRT monitor ----------------
function buildMonitor(g: THREE.Group, clickables: THREE.Object3D[]) {
  const monitor = new THREE.Group();
  const beige = mat('#d8d1bf', { roughness: 0.55 });
  const beigeDark = mat('#bdb4a0', { roughness: 0.6 });

  const bezel = box(0.5, 0.44, 0.06, beige, 0.02);
  bezel.position.set(0, 1.105, -0.11);
  monitor.add(bezel);

  // tapered tube housing: scale the rear face of a box
  const bodyGeo = new THREE.BoxGeometry(0.46, 0.4, 0.36, 1, 1, 1);
  const pos = bodyGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    if (pos.getZ(i) < 0) {
      pos.setX(i, pos.getX(i) * 0.62);
      pos.setY(i, pos.getY(i) * 0.7 + 0.02);
    }
  }
  bodyGeo.computeVertexNormals();
  const body = new THREE.Mesh(bodyGeo, beigeDark);
  body.position.set(0, 1.1, -0.32);
  monitor.add(body);
  // vents
  for (let i = 0; i < 7; i++) {
    const v = box(0.2, 0.006, 0.01, mat('#8f8776'));
    v.position.set(0, 1.25 - i * 0.012, -0.46);
    v.rotation.x = -0.35;
    monitor.add(v);
  }

  // inner dark frame around the glass
  const frameShape = new THREE.Shape();
  frameShape.moveTo(-0.215, -0.17);
  frameShape.lineTo(0.215, -0.17);
  frameShape.lineTo(0.215, 0.17);
  frameShape.lineTo(-0.215, 0.17);
  const hole = new THREE.Path();
  // the hole is grown by the bevel size so the bevel stops exactly at the glass edge
  const BEVEL = 0.004;
  const hw = SCREEN.width / 2 + BEVEL;
  const hh = SCREEN.height / 2 + BEVEL;
  hole.moveTo(-hw, -hh);
  hole.lineTo(-hw, hh);
  hole.lineTo(hw, hh);
  hole.lineTo(hw, -hh);
  frameShape.holes.push(hole);
  const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(frameShape, { depth: 0.012, bevelEnabled: true, bevelSize: BEVEL, bevelThickness: 0.005, bevelSegments: 2 }), mat('#2a2925', { roughness: 0.4 }));
  frame.position.set(0, SCREEN.center.y, -0.092);
  monitor.add(frame);

  // the "hole": writes transparent pixels so the CSS3D iframe behind the canvas shows through
  const screenHole = new THREE.Mesh(
    new THREE.PlaneGeometry(SCREEN.width, SCREEN.height),
    new THREE.MeshBasicMaterial({ color: 0x000000, opacity: 0, transparent: false, blending: THREE.NoBlending, side: THREE.DoubleSide }),
  );
  screenHole.position.copy(SCREEN.center);
  screenHole.name = 'screen';
  monitor.add(screenHole);
  clickables.push(screenHole);

  // faint glass sheen drawn over the page
  const sheenTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d')!;
    const grd = x.createLinearGradient(0, 0, 256, 256);
    grd.addColorStop(0, 'rgba(255,255,255,0.10)');
    grd.addColorStop(0.35, 'rgba(255,255,255,0.025)');
    grd.addColorStop(0.36, 'rgba(255,255,255,0)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = grd;
    x.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    return t;
  })();
  const sheen = new THREE.Mesh(new THREE.PlaneGeometry(SCREEN.width, SCREEN.height), new THREE.MeshBasicMaterial({ map: sheenTex, transparent: true, depthWrite: false }));
  sheen.position.copy(SCREEN.center).add(new THREE.Vector3(0, 0, 0.002));
  sheen.name = 'sheen';
  monitor.add(sheen);

  // brand label + power button + LED
  const label = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.03), new THREE.MeshBasicMaterial({ map: labelTexture('NDTRON', { fg: '#6d6656' }), transparent: true }));
  label.position.set(-0.13, 0.912, -0.079);
  monitor.add(label);
  const btn = box(0.03, 0.018, 0.01, beigeDark, 0.003);
  btn.position.set(0.17, 0.912, -0.078);
  monitor.add(btn);
  const led = new THREE.MeshStandardMaterial({ color: '#1a3d1a', emissive: '#2bff6a', emissiveIntensity: 0.2 });
  const ledMesh = new THREE.Mesh(new THREE.SphereGeometry(0.004, 12, 12), led);
  ledMesh.position.set(0.2, 0.912, -0.078);
  monitor.add(ledMesh);

  // stand
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.09, 24), beigeDark);
  neck.position.set(0, DESK_Y + 0.06, -0.25);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.18, 0.025, 32), beige);
  base.scale.z = 0.8;
  base.position.set(0, DESK_Y + 0.0125, -0.24);
  monitor.add(neck, base);

  // sticky notes on the bezel
  const notes: [string[], string, number, number, number][] = [
    [["hire me", ":)"], "#ffe86b", 0.232, 1.29, -0.06],
    [['git push', '--force?', 'NO.'], '#8ef0c4', -0.24, 1.0, 0.08],
  ];
  for (const [lines, col, x, y, rz] of notes) {
    const n = new THREE.Mesh(new THREE.PlaneGeometry(0.065, 0.065), mat('#fff', { map: stickyNoteTexture(lines, col), roughness: 0.9 }));
    n.position.set(x, y, -0.072);
    n.rotation.z = rz;
    monitor.add(n);
  }

  shadow(monitor);
  screenHole.castShadow = false;
  screenHole.receiveShadow = false;
  sheen.castShadow = sheen.receiveShadow = false;
  clickables.push(bezel, frame);
  g.add(monitor);
  return { monitor, screenHole, led };
}

// ---------------- keyboard ----------------
const ROWS: [string, number][][] = [
  [['Escape', 1], ['_', 0.5], ['F1', 1], ['F2', 1], ['F3', 1], ['F4', 1], ['_', 0.5], ['F5', 1], ['F6', 1], ['F7', 1], ['F8', 1], ['_', 0.5], ['F9', 1], ['F10', 1], ['F11', 1], ['F12', 1]],
  [['Backquote', 1], ['Digit1', 1], ['Digit2', 1], ['Digit3', 1], ['Digit4', 1], ['Digit5', 1], ['Digit6', 1], ['Digit7', 1], ['Digit8', 1], ['Digit9', 1], ['Digit0', 1], ['Minus', 1], ['Equal', 1], ['Backspace', 2]],
  [['Tab', 1.5], ['KeyQ', 1], ['KeyW', 1], ['KeyE', 1], ['KeyR', 1], ['KeyT', 1], ['KeyY', 1], ['KeyU', 1], ['KeyI', 1], ['KeyO', 1], ['KeyP', 1], ['BracketLeft', 1], ['BracketRight', 1], ['Backslash', 1.5]],
  [['CapsLock', 1.75], ['KeyA', 1], ['KeyS', 1], ['KeyD', 1], ['KeyF', 1], ['KeyG', 1], ['KeyH', 1], ['KeyJ', 1], ['KeyK', 1], ['KeyL', 1], ['Semicolon', 1], ['Quote', 1], ['Enter', 2.25]],
  [['ShiftLeft', 2.25], ['KeyZ', 1], ['KeyX', 1], ['KeyC', 1], ['KeyV', 1], ['KeyB', 1], ['KeyN', 1], ['KeyM', 1], ['Comma', 1], ['Period', 1], ['Slash', 1], ['ShiftRight', 2.75]],
  [['ControlLeft', 1.25], ['MetaLeft', 1.25], ['AltLeft', 1.25], ['Space', 6.25], ['AltRight', 1.25], ['MetaRight', 1.25], ['ContextMenu', 1.25], ['ControlRight', 1.25]],
];
const ARROWS: [string, number, number][] = [
  ['ArrowUp', 1, 4],
  ['ArrowLeft', 0, 5],
  ['ArrowDown', 1, 5],
  ['ArrowRight', 2, 5],
];

function buildKeyboard(g: THREE.Group) {
  const kb = new THREE.Group();
  const U = 0.0186;
  const width = 15 * U + 3.6 * U;
  const depth = 6 * U + 0.03;
  const base = box(width + 0.024, 0.022, depth, mat('#cfc7b4', { roughness: 0.6 }), 0.006);
  base.position.set(0, 0.011, 0);
  kb.add(base);
  const keyMat = mat('#e9e3d3', { roughness: 0.5 });
  const modMat = mat('#a9a18d', { roughness: 0.5 });
  const accentMat = mat('#f5a524', { roughness: 0.5 });
  const keys = new Map<string, THREE.Mesh>();
  const x0 = -width / 2 + 0.006;
  const z0 = -depth / 2 + 0.017;
  ROWS.forEach((row, r) => {
    let x = x0;
    for (const [code, w] of row) {
      if (code !== '_') {
        const isMod = w > 1 || code.startsWith('F') || code === 'Escape';
        const m = code === 'Escape' || code === 'Enter' ? accentMat : isMod ? modMat : keyMat;
        const k = box(w * U - 0.0025, 0.009, U - 0.0025, m, 0.0018);
        k.position.set(x + (w * U) / 2, 0.026, z0 + r * U + (r > 0 ? 0.004 : 0));
        k.userData.baseY = k.position.y;
        keys.set(code, k);
        kb.add(k);
      }
      x += w * U;
    }
  });
  for (const [code, cx, r] of ARROWS) {
    const k = box(U - 0.0025, 0.009, U - 0.0025, modMat, 0.0018);
    k.position.set(x0 + 15.4 * U + cx * U + U / 2, 0.026, z0 + r * U + 0.004);
    k.userData.baseY = k.position.y;
    keys.set(code, k);
    kb.add(k);
  }
  kb.position.set(-0.02, DESK_Y, 0.17);
  kb.rotation.x = 0.04;
  g.add(shadow(kb));
  return keys;
}

// ---------------- mouse ----------------
function buildMouse(g: THREE.Group) {
  const mouse = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.03, 24, 16), mat('#d8d1bf', { roughness: 0.5 }));
  shell.scale.set(1, 0.55, 1.6);
  shell.position.y = 0.012;
  mouse.add(shell);
  const button = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.004, 0.03), mat('#c8c0ac'));
  button.position.set(-0.007, 0.026, -0.025);
  button.userData.baseY = button.position.y;
  mouse.add(button);
  // cable to the back of the desk
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.01, -0.048),
    new THREE.Vector3(0, 0.004, -0.12),
    new THREE.Vector3(-0.05, 0.004, -0.22),
    new THREE.Vector3(-0.2, 0.004, -0.33),
    new THREE.Vector3(-0.3, 0.004, -0.42),
  ]);
  const cable = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.0025, 6), mat('#cfc7b4'));
  mouse.add(cable);
  mouse.position.set(0.37, DESK_Y + 0.004, 0.17);
  g.add(shadow(mouse));
  return { mouse, button };
}

// ---------------- props ----------------
function piece(kind: 'P' | 'K' | 'Q' | 'R' | 'B' | 'N', white: boolean) {
  const m = mat(white ? '#efe6d2' : '#262220', { roughness: 0.35 });
  const s = 0.6;
  const profiles: Record<string, [number, number][]> = {
    P: [[0, 0], [0.012, 0], [0.012, 0.004], [0.008, 0.008], [0.005, 0.018], [0.008, 0.02], [0.004, 0.022], [0.007, 0.028], [0.0, 0.034]],
    R: [[0, 0], [0.013, 0], [0.013, 0.005], [0.009, 0.009], [0.008, 0.03], [0.011, 0.032], [0.011, 0.04], [0, 0.04]],
    B: [[0, 0], [0.013, 0], [0.013, 0.005], [0.008, 0.01], [0.005, 0.028], [0.009, 0.034], [0.007, 0.044], [0.002, 0.05], [0, 0.052]],
    Q: [[0, 0], [0.014, 0], [0.014, 0.005], [0.009, 0.01], [0.006, 0.036], [0.011, 0.046], [0.009, 0.05], [0.004, 0.054], [0, 0.058]],
    K: [[0, 0], [0.014, 0], [0.014, 0.005], [0.009, 0.01], [0.006, 0.04], [0.011, 0.05], [0.008, 0.054], [0.002, 0.056], [0.002, 0.064], [0, 0.064]],
    N: [[0, 0], [0.013, 0], [0.013, 0.005], [0.009, 0.01], [0.007, 0.02], [0, 0.02]],
  };
  const pts = profiles[kind].map(([r, y]) => new THREE.Vector2(r * s * 1.6, y * s * 1.6));
  const grp = new THREE.Group();
  grp.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 20), m));
  if (kind === 'N') {
    const head = box(0.01, 0.03, 0.018, m, 0.003);
    head.position.set(0, 0.028, 0.002);
    head.rotation.x = -0.35;
    grp.add(head);
    const snout = box(0.009, 0.01, 0.018, m, 0.003);
    snout.position.set(0, 0.04, 0.011);
    grp.add(snout);
  }
  return shadow(grp);
}

function buildChess(g: THREE.Group) {
  const board = new THREE.Group();
  const sq = 0.026;
  const rim = box(sq * 8 + 0.02, 0.014, sq * 8 + 0.02, mat('#3d2412', { roughness: 0.5 }), 0.003);
  rim.position.y = 0.007;
  board.add(rim);
  const light = mat('#e6cfa3', { roughness: 0.45 });
  const dark = mat('#6e4224', { roughness: 0.45 });
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const t = new THREE.Mesh(new THREE.BoxGeometry(sq, 0.002, sq), (r + c) % 2 ? dark : light);
      t.position.set((c - 3.5) * sq, 0.015, (r - 3.5) * sq);
      board.add(t);
    }
  // an Italian-game-ish middlegame
  const layout: [string, number, number][] = [
    ['wK', 7, 6], ['wR', 7, 5], ['wQ', 6, 4], ['wB', 4, 2], ['wN', 5, 5], ['wP', 6, 0], ['wP', 6, 1], ['wP', 5, 3], ['wP', 4, 4], ['wP', 6, 5], ['wP', 6, 6], ['wP', 6, 7], ['wR', 7, 0],
    ['bK', 0, 6], ['bR', 0, 5], ['bQ', 1, 4], ['bB', 3, 2], ['bN', 2, 5], ['bP', 1, 0], ['bP', 1, 1], ['bP', 2, 3], ['bP', 3, 4], ['bP', 1, 5], ['bP', 1, 6], ['bP', 1, 7], ['bR', 0, 0], ['bN', 2, 2],
  ];
  for (const [p, r, c] of layout) {
    const pc = piece(p[1] as 'P', p[0] === 'w');
    pc.position.set((c - 3.5) * sq, 0.016, (r - 3.5) * sq);
    if (p[1] === 'N') pc.rotation.y = p[0] === 'w' ? Math.PI : 0;
    board.add(pc);
  }
  // a captured piece lying on the desk
  const fallen = piece('B', false);
  fallen.rotation.z = Math.PI / 2;
  fallen.position.set(0.14, 0.008, 0.05);
  board.add(fallen);
  board.position.set(-0.6, DESK_Y, 0.07);
  board.rotation.y = 0.35;
  g.add(shadow(board));
}

function buildMug(g: THREE.Group) {
  const mug = new THREE.Group();
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.033, 0.095, 32, 1, true), mat('#1b1b1f', { roughness: 0.35, side: THREE.DoubleSide }));
  cup.position.y = 0.0475;
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(0.033, 32), cup.material);
  bottom.rotation.x = -Math.PI / 2;
  bottom.position.y = 0.002;
  const coffee = new THREE.Mesh(new THREE.CircleGeometry(0.035, 32), mat('#2b160a', { roughness: 0.15 }));
  coffee.rotation.x = -Math.PI / 2;
  coffee.position.y = 0.08;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 10, 24, Math.PI * 1.2), cup.material);
  handle.position.set(0.038, 0.05, 0);
  handle.rotation.z = -Math.PI * 0.6;
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.04, 0.02), new THREE.MeshBasicMaterial({ map: labelTexture('</>', { fg: '#f5a524', font: 'bold 90px monospace' }), transparent: true }));
  logo.position.set(0, 0.055, 0.0362);
  mug.add(cup, bottom, coffee, handle, logo);
  mug.position.set(0.62, DESK_Y, 0.02);
  mug.rotation.y = -0.6;
  g.add(shadow(mug));

  const steamTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d')!;
    const grd = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,0.5)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = grd;
    x.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  const steam: THREE.Sprite[] = [];
  for (let i = 0; i < 9; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, transparent: true, depthWrite: false, opacity: 0 }));
    s.userData.t = i / 9;
    s.userData.origin = new THREE.Vector3(0.62, DESK_Y + 0.09, 0.02);
    g.add(s);
    steam.push(s);
  }
  return steam;
}

function buildLamp(g: THREE.Group) {
  const lampG = new THREE.Group();
  const metal = mat('#20232a', { metalness: 0.7, roughness: 0.35 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.02, 32), metal);
  base.position.y = 0.01;
  const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.42), metal);
  arm1.position.set(0.04, 0.21, 0.0);
  arm1.rotation.z = -0.2;
  const joint = new THREE.Mesh(new THREE.SphereGeometry(0.014), metal);
  joint.position.set(0.082, 0.415, 0);
  const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.3), metal);
  arm2.position.set(0.21, 0.45, 0.04);
  arm2.rotation.z = -1.3;
  arm2.rotation.y = -0.3;
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.11, 32, 1, true), mat('#f5a524', { roughness: 0.4, side: THREE.DoubleSide, metalness: 0.2 }));
  shade.position.set(0.35, 0.43, 0.09);
  shade.rotation.z = 0.5;
  const bulbMat = new THREE.MeshStandardMaterial({ color: '#fff5d8', emissive: '#ffd58a', emissiveIntensity: 2.5 });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.025, 16, 16), bulbMat);
  bulb.position.set(0.34, 0.4, 0.09);
  lampG.add(base, arm1, joint, arm2, shade, bulb);
  lampG.position.set(-0.82, DESK_Y, -0.36);
  g.add(shadow(lampG));
  bulb.castShadow = false;

  const spot = new THREE.SpotLight('#ffcf8a', 9, 3.2, 0.85, 0.55, 1.6);
  spot.position.set(-0.48, DESK_Y + 0.4, -0.27);
  spot.target.position.set(-0.3, DESK_Y, 0.15);
  spot.castShadow = true;
  spot.shadow.mapSize.set(2048, 2048);
  spot.shadow.bias = -0.0004;
  spot.shadow.radius = 4;
  g.add(spot, spot.target);
  return { spot, bulbMat };
}

function buildExtras(g: THREE.Group) {
  // photo frame
  const frame = new THREE.Group();
  const border = box(0.11, 0.14, 0.012, mat('#111', { roughness: 0.3 }), 0.003);
  const photo = new THREE.Mesh(new THREE.PlaneGeometry(0.094, 0.122), mat('#fff', { roughness: 0.6 }));
  photo.position.z = 0.0065;
  const leg = box(0.03, 0.12, 0.006, mat('#111'));
  leg.position.set(0, -0.005, -0.03);
  leg.rotation.x = 0.4;
  frame.add(border, photo, leg);
  frame.position.set(0.42, DESK_Y + 0.07, -0.32);
  frame.rotation.set(-0.12, -0.35, 0);
  g.add(shadow(frame));
  loadImage('/assets/profile.jpg').then((img) => {
    (photo.material as THREE.MeshStandardMaterial).map = photoFrameTexture(img);
    (photo.material as THREE.MeshStandardMaterial).needsUpdate = true;
  });

  // books stack on desk
  const colors = ['#24356b', '#7a2121', '#1f5a44'];
  colors.forEach((c, i) => {
    const b = box(0.2 - i * 0.012, 0.03, 0.15, mat(c, { roughness: 0.8 }), 0.003);
    b.position.set(0.72, DESK_Y + 0.015 + i * 0.03, -0.28);
    b.rotation.y = 0.2 + i * 0.18;
    g.add(shadow(b));
  });
  const spine = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.022), new THREE.MeshBasicMaterial({ map: labelTexture('CLEAN CODE', { fg: '#e9e3d3', font: 'bold 52px serif' }), transparent: true }));
  spine.position.set(0.72, DESK_Y + 0.075, -0.2);
  spine.rotation.y = 0.56;
  g.add(spine);

  // potted plant
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.09, 24), mat('#b05a3a', { roughness: 0.9 }));
  pot.position.set(-0.78, DESK_Y + 0.045, 0.22);
  g.add(shadow(pot));
  const leafM = mat('#2f7a3d', { roughness: 0.6, side: THREE.DoubleSide });
  for (let i = 0; i < 9; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), leafM);
    leaf.scale.set(0.35, 1.4, 0.12);
    const a = (i / 9) * Math.PI * 2;
    leaf.position.set(-0.78 + Math.cos(a) * 0.02, DESK_Y + 0.13 + (i % 3) * 0.012, 0.22 + Math.sin(a) * 0.02);
    leaf.rotation.set(Math.sin(a) * 0.5, -a, Math.cos(a) * 0.5);
    g.add(shadow(leaf));
  }

  // headphones lying flat
  const hp = new THREE.Group();
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.008, 10, 32, Math.PI), mat('#1d1d22', { roughness: 0.4 }));
  band.rotation.x = -Math.PI / 2;
  hp.add(band);
  for (const s of [-1, 1]) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.025, 24), mat('#2b2b31', { roughness: 0.5 }));
    cup.position.set(s * 0.07, 0.012, 0);
    hp.add(cup);
  }
  hp.position.set(-0.36, DESK_Y + 0.008, -0.33);
  hp.rotation.y = 0.5;
  g.add(shadow(hp));
}

function buildDust() {
  const n = 260;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = -1.0 + Math.random() * 1.4;
    pos[i * 3 + 1] = 0.8 + Math.random() * 1.1;
    pos[i * 3 + 2] = -0.5 + Math.random() * 1.2;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#ffe2b0', size: 0.004, transparent: true, opacity: 0.55, depthWrite: false }));
  return points;
}

export function buildRoom(): Room {
  const group = new THREE.Group();
  const clickables: THREE.Object3D[] = [];
  buildShell(group);
  buildDesk(group);
  const { monitor, screenHole, led } = buildMonitor(group, clickables);
  const keys = buildKeyboard(group);
  const { mouse, button } = buildMouse(group);
  buildChess(group);
  const steam = buildMug(group);
  const { spot, bulbMat } = buildLamp(group);
  buildExtras(group);
  const dust = buildDust();
  group.add(dust);

  // light from the CRT itself
  const screenGlow = new THREE.PointLight('#8fd6ff', 0.0, 1.4, 2);
  screenGlow.position.set(0, 1.12, 0.12);
  group.add(screenGlow);

  return { group, screenHole, monitor, keys, mouse, mouseButton: button, led, screenGlow, lamp: spot, lampBulb: bulbMat, steam, dust, clickables };
}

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
// 24-inch all-in-one style display: 16:9 glass, the OS iframe is drawn exactly here
export const SCREEN = { center: new THREE.Vector3(0, 1.08625, -0.1437), width: 0.52, height: 0.2925 };
export const SCREEN_PX = { w: 1600, h: 900 };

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

// ---------------- shapes ----------------
function roundRect(w: number, h: number, rTop: number, rBottom: number) {
  const x = -w / 2;
  const y = -h / 2;
  const sh = new THREE.Shape();
  sh.moveTo(x + rBottom, y);
  sh.lineTo(x + w - rBottom, y);
  if (rBottom) sh.quadraticCurveTo(x + w, y, x + w, y + rBottom);
  sh.lineTo(x + w, y + h - rTop);
  if (rTop) sh.quadraticCurveTo(x + w, y + h, x + w - rTop, y + h);
  sh.lineTo(x + rTop, y + h);
  if (rTop) sh.quadraticCurveTo(x, y + h, x, y + h - rTop);
  sh.lineTo(x, y + rBottom);
  if (rBottom) sh.quadraticCurveTo(x, y, x + rBottom, y);
  return sh;
}

// colour scheme for the all-in-one, keyboard accents and headphones
const PALETTE = { back: '#4c79b5', chin: '#a8c4e6', bezel: '#f4f4f6', alu: '#d9dadd', spaceGray: '#77787d' };

// ---------------- all-in-one desktop (24" style) ----------------
function buildMonitor(g: THREE.Group, clickables: THREE.Object3D[]) {
  const monitor = new THREE.Group();
  const backMat = mat(PALETTE.back, { roughness: 0.32, metalness: 0.55 });
  const W = 0.56;
  const bottom = DESK_Y + 0.105; // panel bottom edge
  const chinH = 0.065;
  const top = SCREEN.center.y + SCREEN.height / 2 + 0.02;
  const H = top - bottom;
  const Z = -0.15; // panel centre
  const D = 0.0115; // panel thickness

  const body = box(W, H, D, backMat, 0.0055);
  body.position.set(0, bottom + H / 2, Z);
  monitor.add(body);

  const front = Z + D / 2 + 0.0003;
  // white bezel around the glass
  const bezelH = top - (bottom + chinH);
  const bezel = new THREE.Mesh(new THREE.ShapeGeometry(roundRect(W, bezelH, 0.0055, 0), 6), mat(PALETTE.bezel, { roughness: 0.25 }));
  bezel.position.set(0, bottom + chinH + bezelH / 2, front);
  monitor.add(bezel);
  // coloured chin
  const chin = new THREE.Mesh(new THREE.ShapeGeometry(roundRect(W, chinH, 0, 0.0055), 6), mat(PALETTE.chin, { roughness: 0.3, metalness: 0.4 }));
  chin.position.set(0, bottom + chinH / 2, front);
  monitor.add(chin);
  // camera dot
  const cam = new THREE.Mesh(new THREE.CircleGeometry(0.0022, 16), mat('#1a1a1e', { roughness: 0.2 }));
  cam.position.set(0, top - 0.01, front + 0.0002);
  monitor.add(cam);

  // the "hole": writes transparent pixels so the CSS3D iframe behind the canvas shows through
  const screenHole = new THREE.Mesh(
    new THREE.PlaneGeometry(SCREEN.width, SCREEN.height),
    new THREE.MeshBasicMaterial({ color: 0x000000, opacity: 0, transparent: false, blending: THREE.NoBlending, side: THREE.DoubleSide }),
  );
  screenHole.position.copy(SCREEN.center);
  screenHole.name = 'screen';
  monitor.add(screenHole);
  clickables.push(screenHole);

  // faint glass reflection drawn over the page
  const sheenTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d')!;
    const grd = x.createLinearGradient(0, 0, 256, 256);
    grd.addColorStop(0, 'rgba(255,255,255,0.07)');
    grd.addColorStop(0.4, 'rgba(255,255,255,0.015)');
    grd.addColorStop(0.41, 'rgba(255,255,255,0)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = grd;
    x.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  })();
  const sheen = new THREE.Mesh(new THREE.PlaneGeometry(SCREEN.width, SCREEN.height), new THREE.MeshBasicMaterial({ map: sheenTex, transparent: true, depthWrite: false }));
  sheen.position.copy(SCREEN.center).add(new THREE.Vector3(0, 0, 0.0015));
  sheen.name = 'sheen';
  monitor.add(sheen);

  // thin bent-aluminium stand in the same colour as the back
  const foot = box(0.15, 0.006, 0.15, backMat, 0.004);
  foot.position.set(0, DESK_Y + 0.003, -0.235);
  const riserLen = Math.hypot(0.13, 0.227);
  const riser = box(0.15, riserLen, 0.008, backMat, 0.003);
  riser.position.set(0, DESK_Y + 0.006 + 0.227 / 2, -0.31 + 0.13 / 2 + 0.005);
  riser.rotation.x = Math.atan2(0.13, 0.227);
  monitor.add(foot, riser);

  shadow(monitor);
  for (const m of [screenHole, sheen, bezel, chin, cam]) m.castShadow = false;
  screenHole.receiveShadow = false;
  sheen.receiveShadow = false;
  clickables.push(body, bezel, chin);
  g.add(monitor);
  return { monitor, screenHole };
}

// ---------------- compact desktop tower (studio style) ----------------
function buildStudio(g: THREE.Group) {
  const studio = new THREE.Group();
  const alu = mat(PALETTE.alu, { metalness: 0.9, roughness: 0.32 });
  const S = 0.197;
  const Hh = 0.095;
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.004, 48), mat('#2a2a2d', { roughness: 0.9 }));
  foot.position.y = 0.002;
  const body = box(S, Hh, S, alu, 0.022);
  body.position.y = 0.004 + Hh / 2;
  studio.add(foot, body);
  const slot = mat('#151517', { roughness: 0.6 });
  const fz = S / 2 + 0.0002;
  for (const x of [-0.068, -0.052]) {
    const port = box(0.009, 0.0032, 0.002, slot, 0.0012);
    port.position.set(x, 0.035, fz);
    studio.add(port);
  }
  const sd = box(0.024, 0.0018, 0.002, slot, 0.0008);
  sd.position.set(0.045, 0.035, fz);
  studio.add(sd);
  const led = new THREE.MeshStandardMaterial({ color: '#dfe9ff', emissive: '#ffffff', emissiveIntensity: 0.2 });
  const ledMesh = new THREE.Mesh(new THREE.CircleGeometry(0.0013, 12), led);
  ledMesh.position.set(0.082, 0.035, fz + 0.0005);
  studio.add(ledMesh);
  // rear vent band
  const vent = box(0.16, 0.012, 0.002, mat('#3b3c40', { roughness: 0.8 }), 0.001);
  vent.position.set(0, 0.018, -fz);
  studio.add(vent);

  // a sticky note on top
  const note = new THREE.Mesh(new THREE.PlaneGeometry(0.065, 0.065), mat('#fff', { map: stickyNoteTexture(['hire me', ':)'], '#ffe86b'), roughness: 0.9 }));
  note.rotation.set(-Math.PI / 2, 0, 0.25);
  note.position.set(0.02, 0.004 + Hh + 0.0006, 0.02);
  studio.add(note);

  studio.position.set(0.44, DESK_Y, -0.25);
  studio.rotation.y = -0.18;
  g.add(shadow(studio));
  return led;
}

// ---------------- closed laptop ----------------
function buildLaptop(g: THREE.Group) {
  const lap = new THREE.Group();
  const shell = mat(PALETTE.spaceGray, { metalness: 0.85, roughness: 0.35 });
  const W = 0.304;
  const D = 0.215;
  const base = box(W, 0.0072, D, shell, 0.007);
  base.position.y = 0.0006 + 0.0036;
  const seam = box(W - 0.006, 0.0006, D - 0.004, mat('#151517'), 0.006);
  seam.position.y = 0.0075;
  const lid = box(W, 0.0062, D, shell, 0.007);
  lid.position.y = 0.0078 + 0.0031;
  lap.add(base, seam, lid);
  // hinge line at the back
  const hinge = box(W - 0.08, 0.004, 0.006, mat('#2b2c30', { roughness: 0.5 }), 0.002);
  hinge.position.set(0, 0.006, -D / 2 + 0.002);
  lap.add(hinge);
  lap.position.set(0.69, DESK_Y, 0.13);
  lap.rotation.y = -0.22;
  g.add(shadow(lap));
}

// ---------------- over-ear headphones hanging on a stand ----------------
function buildHeadphoneStand(g: THREE.Group) {
  const grp = new THREE.Group();
  const standM = mat('#2b2c30', { metalness: 0.7, roughness: 0.35 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.062, 0.012, 40), standM);
  base.position.y = 0.006;
  const poleH = 0.27;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.0075, 0.0075, poleH, 16), standM);
  pole.position.y = 0.012 + poleH / 2;
  const poleTop = 0.012 + poleH;
  const saddle = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 10, 32, Math.PI), standM);
  saddle.position.y = poleTop;
  grp.add(base, pole, saddle);

  const steel = mat('#cfd2d6', { metalness: 1, roughness: 0.25 });
  const canopyM = mat('#8f969e', { roughness: 0.9 });
  const cupM = mat('#9fc0d8', { metalness: 0.75, roughness: 0.3 });
  const cushionM = mat('#c9d6df', { roughness: 1 });

  const R = 0.088;
  const bandY = poleTop + 0.045 + 0.016 - R; // band apex rests on the saddle
  const frame = new THREE.Mesh(new THREE.TorusGeometry(R + 0.006, 0.0032, 8, 48, Math.PI), steel);
  frame.position.y = bandY;
  const canopy = new THREE.Mesh(new THREE.TorusGeometry(R - 0.004, 0.01, 10, 48, Math.PI), canopyM);
  canopy.scale.z = 2.2;
  canopy.position.y = bandY;
  grp.add(frame, canopy);

  for (const side of [-1, 1]) {
    const x = side * (R + 0.01);
    // telescoping arm
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.0028, 0.0028, 0.03, 10), steel);
    arm.position.set(side * (R + 0.006), bandY - 0.015, 0);
    grp.add(arm);
    const cup = box(0.03, 0.088, 0.072, cupM, 0.014);
    cup.position.set(x + side * 0.006, bandY - 0.07, 0);
    grp.add(cup);
    const cushion = box(0.02, 0.08, 0.064, cushionM, 0.01);
    cushion.position.set(x - side * 0.016, bandY - 0.07, 0);
    grp.add(cushion);
    if (side === 1) {
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.006, 20), steel);
      crown.position.set(x + side * 0.016, bandY - 0.045, 0.024);
      crown.rotation.z = Math.PI / 2;
      grp.add(crown);
    }
  }
  grp.position.set(0.73, DESK_Y, -0.4);
  grp.rotation.y = -0.45;
  g.add(shadow(grp));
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
  const base = box(width + 0.016, 0.007, depth, mat(PALETTE.alu, { metalness: 0.85, roughness: 0.3 }), 0.005);
  base.position.set(0, 0.0035, 0);
  kb.add(base);
  const keyMat = mat('#f7f7f9', { roughness: 0.45 });
  const modMat = keyMat;
  const accentMat = keyMat;
  const keys = new Map<string, THREE.Mesh>();
  const x0 = -width / 2 + 0.006;
  const z0 = -depth / 2 + 0.017;
  ROWS.forEach((row, r) => {
    let x = x0;
    for (const [code, w] of row) {
      if (code !== '_') {
        const isMod = w > 1 || code.startsWith('F') || code === 'Escape';
        const m = code === 'Escape' || code === 'Enter' ? accentMat : isMod ? modMat : keyMat;
        const k = box(w * U - 0.0032, 0.0035, (r === 0 ? 0.6 : 1) * U - 0.0032, m, 0.0012);
        k.position.set(x + (w * U) / 2, 0.0085, z0 + r * U + (r > 0 ? 0.004 : 0.004));
        k.userData.baseY = k.position.y;
        k.userData.press = 0.0016;
        keys.set(code, k);
        kb.add(k);
      }
      x += w * U;
    }
  });
  for (const [code, cx, r] of ARROWS) {
    // half-height arrows: up sits above down in the bottom row
    const k = box(U - 0.0032, 0.0035, U / 2 - 0.0022, modMat, 0.001);
    k.position.set(x0 + 15.4 * U + cx * U + U / 2, 0.0085, z0 + 5 * U + 0.004 + (r === 4 ? -U / 4 : U / 4));
    k.userData.baseY = k.position.y;
    k.userData.press = 0.0016;
    keys.set(code, k);
    kb.add(k);
  }
  kb.position.set(-0.02, DESK_Y, 0.17);
  kb.rotation.x = 0.03;
  g.add(shadow(kb));
  return keys;
}

// ---------------- mouse ----------------
function buildMouse(g: THREE.Group) {
  const mouse = new THREE.Group();
  const baseM = mat(PALETTE.alu, { metalness: 0.85, roughness: 0.3 });
  const plate = new THREE.Mesh(new THREE.SphereGeometry(0.03, 32, 12, 0, Math.PI * 2, Math.PI / 2 - 0.15, 0.15), baseM);
  plate.scale.set(0.95, 0.4, 1.85);
  plate.position.y = 0.0035;
  mouse.add(plate);
  // the whole top surface is the button
  const top = new THREE.Mesh(new THREE.SphereGeometry(0.03, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f7f7f9', { roughness: 0.18 }));
  top.scale.set(0.95, 0.42, 1.85);
  top.position.y = 0.0035;
  top.userData.baseY = top.position.y;
  mouse.add(top);
  mouse.position.set(0.37, DESK_Y + 0.004, 0.17);
  g.add(shadow(mouse));
  return { mouse, button: top };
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
  mug.position.set(0.62, DESK_Y, -0.07);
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
    s.userData.origin = new THREE.Vector3(0.62, DESK_Y + 0.09, -0.07);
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
  frame.position.set(-0.45, DESK_Y + 0.07, -0.26);
  frame.rotation.set(-0.12, 0.35, 0);
  g.add(shadow(frame));
  loadImage('/assets/profile.jpg').then((img) => {
    (photo.material as THREE.MeshStandardMaterial).map = photoFrameTexture(img);
    (photo.material as THREE.MeshStandardMaterial).needsUpdate = true;
  });

  // books stack on desk
  const colors = ['#24356b', '#7a2121', '#1f5a44'];
  colors.forEach((c, i) => {
    const b = box(0.2 - i * 0.012, 0.03, 0.15, mat(c, { roughness: 0.8 }), 0.003);
    b.position.set(-0.56, DESK_Y + 0.015 + i * 0.03, -0.45);
    b.rotation.y = -0.2 + i * 0.18;
    g.add(shadow(b));
  });
  const spine = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.022), new THREE.MeshBasicMaterial({ map: labelTexture('CLEAN CODE', { fg: '#e9e3d3', font: 'bold 52px serif' }), transparent: true }));
  spine.position.set(-0.53, DESK_Y + 0.075, -0.375);
  spine.rotation.y = 0.16;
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


  // a sticky note left on the desk
  const note = new THREE.Mesh(new THREE.PlaneGeometry(0.065, 0.065), mat('#fff', { map: stickyNoteTexture(['git push', '--force?', 'NO.'], '#8ef0c4'), roughness: 0.9 }));
  note.rotation.set(-Math.PI / 2, 0, 0.3);
  note.position.set(-0.33, DESK_Y + 0.0008, 0.27);
  note.receiveShadow = true;
  g.add(note);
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
  const { monitor, screenHole } = buildMonitor(group, clickables);
  const led = buildStudio(group);
  buildLaptop(group);
  buildHeadphoneStand(group);
  const keys = buildKeyboard(group);
  const { mouse, button } = buildMouse(group);
  buildChess(group);
  const steam = buildMug(group);
  const { spot, bulbMat } = buildLamp(group);
  buildExtras(group);
  const dust = buildDust();
  group.add(dust);

  // light spilling from the display
  const screenGlow = new THREE.PointLight('#dce8ff', 0.0, 1.5, 2);
  screenGlow.position.set(0, 1.08, 0.05);
  group.add(screenGlow);

  return { group, screenHole, monitor, keys, mouse, mouseButton: button, led, screenGlow, lamp: spot, lampBulb: bulbMat, steam, dust, clickables };
}

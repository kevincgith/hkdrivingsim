/** Small textures drawn in the browser, so nothing extra is downloaded. All are generic: they do not copy real shops or signs. */
import * as THREE from 'three';
const make = (w: number, h: number, aniso: number, draw: (g: CanvasRenderingContext2D, r: () => number) => void) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; let s = 7; draw(c.getContext('2d')!, () => (s = (s * 16807) % 2147483647) / 2147483647);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
};
const pick = <T,>(r: () => number, l: T[]) => l[Math.floor(r() * l.length)];
/** Four bays by four floors, 64 pixels each. */
const cells = (aniso: number, base: string, each: (g: CanvasRenderingContext2D, x: number, y: number, r: () => number) => void) => make(256, 256, aniso, (g, r) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) each(g, i * 64, j * 64, r); });
const GLASS = ['#3f505c', '#4c5f6b', '#5b707d', '#36444f', '#6d7f88'];
export const homes = (a: number) => cells(a, '#f4f2ee', (g, x, y, r) => {
  g.fillStyle = '#d9d6d0'; g.fillRect(x, y + 61, 64, 3); g.fillStyle = '#c9c6c0'; g.fillRect(x, y, 2, 64);
  g.fillStyle = '#b9b6b0'; g.fillRect(x + 11, y + 11, 42, 34); g.fillStyle = pick(r, GLASS); g.fillRect(x + 13, y + 13, 38, 30);
  if (r() < .45) { g.fillStyle = pick(r, ['#cfc6b4', '#b9c3c9', '#d8d2c8']); g.fillRect(x + 13, y + 13, 10 + r() * 14, 30); }
  g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(x + 13, y + 13, 38, 9); g.fillStyle = '#e9e7e2'; g.fillRect(x + 31, y + 13, 2, 30); g.fillStyle = '#a29f99'; g.fillRect(x + 9, y + 45, 46, 3);
  if (r() < .5) { g.fillStyle = '#dedcd6'; g.fillRect(x + 36, y + 49, 17, 10); g.fillStyle = '#8d8b86'; g.fillRect(x + 38, y + 51, 10, 6); }
});
export const glass = (a: number) => cells(a, '#8fa3af', (g, x, y, r) => {
  for (const o of [0, 32]) { const k = 120 + r() * 50; g.fillStyle = `rgb(${k * .78},${k * .98},${k * 1.12})`; g.fillRect(x + o + 1, y, 30, 50); g.fillStyle = 'rgba(255,255,255,.13)'; g.fillRect(x + o + 1, y, 30, 16); }
  g.fillStyle = '#7b909c'; g.fillRect(x, y + 50, 64, 14); g.fillStyle = '#c8d2d8'; g.fillRect(x, y + 49, 64, 2); g.fillRect(x, y, 2, 64); g.fillRect(x + 32, y, 1, 64);
});
export const offices = (a: number) => cells(a, '#efede8', (g, x, y, r) => {
  g.fillStyle = pick(r, GLASS); g.fillRect(x, y + 14, 64, 30); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x, y + 14, 64, 9); g.fillStyle = '#c6c3bd'; g.fillRect(x, y + 14, 3, 30); g.fillRect(x + 31, y + 14, 2, 30); g.fillStyle = '#cfccc6'; g.fillRect(x, y + 44, 64, 3);
});
/** One tall ground floor, four shops wide. Signboards are left blank on purpose. */
export const shops = (a: number) => make(512, 128, a, (g, r) => {
  g.fillStyle = '#8b8984'; g.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 4; i++) { const x = i * 128; g.fillStyle = pick(r, ['#9c3b33', '#2f6a55', '#355d8c', '#c9a13c', '#d9d5cc', '#7a4a6b']); g.fillRect(x + 6, 14, 116, 24); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x + 6, 14, 116, 3);
    if (i === 2) { for (let y = 42; y < 124; y += 5) { g.fillStyle = y % 2 ? '#a9acad' : '#969a9b'; g.fillRect(x + 8, y, 112, 5); } } else { g.fillStyle = '#4a4a44'; g.fillRect(x + 8, 42, 112, 82); for (let k = 0; k < 3; k++) { g.fillStyle = pick(r, ['#c9b887', '#a99a78', '#8a9298', '#d6cba6']); g.fillRect(x + 11 + k * 37, 45, 33, 60 + r() * 14); } g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(x + 8, 42, 112, 20); }
    g.fillStyle = '#b5b2ab'; g.fillRect(x, 0, 6, 128); g.fillRect(x + 122, 0, 6, 128); }
});
const speckle = (a: number, n: number, lo: number, hi: number, patches: number) => make(256, 256, a, (g, r) => {
  g.fillStyle = '#e6e6e6'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < patches; i++) { const x = r() * 256, y = r() * 256, R = 20 + r() * 50, k = r() < .5 ? 0 : 255; for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, R); q.addColorStop(0, `rgba(${k},${k},${k},.07)`); q.addColorStop(1, `rgba(${k},${k},${k},0)`); g.fillStyle = q; g.fillRect(0, 0, 256, 256); } }
  for (let i = 0; i < n; i++) { const k = lo + r() * (hi - lo); g.fillStyle = `rgba(${k},${k},${k},.55)`; g.fillRect(r() * 256, r() * 256, 1 + r() * 1.4, 1 + r() * 1.4); }
});
export const asphalt = (a: number) => speckle(a, 16000, 188, 250, 10);
export const soil = (a: number) => speckle(a, 2600, 185, 250, 26);
/** Small concrete pavers, 25 by 12.5 cm, laid in half-bond. The four corner pixels are plain, for kerbs and other parts without a pattern. */
export const paving = (a: number) => make(256, 256, a, (g, r) => { g.fillStyle = '#7d7973'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { const k = 158 + r() * 46, w = r() * 8; g.fillStyle = `rgb(${k + w},${k + w * .3},${k - 5})`; g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 16 + 1, 30.5, 14.5); if (i < 0) g.fillRect(i * 32 + 256 + (j % 2) * 16 + 1, j * 16 + 1, 30.5, 14.5); } g.fillStyle = '#f2f1ee'; for (const x of [0, 254]) for (const y of [0, 254]) g.fillRect(x, y, 2, 2); });
/** Soft daylight sky, hazy at the horizon so that it meets the fog. */
export function sky(haze: string) {
  const t = make(1024, 512, 1, (g, r) => { const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, '#2f6fb5'); q.addColorStop(.25, '#5b97cf'); q.addColorStop(.4, '#a3c8e4'); q.addColorStop(.49, haze); q.addColorStop(1, haze); g.fillStyle = q; g.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 40; i++) { const x = r() * 1024, y = 120 + r() * 112, W = 40 + r() * 90; for (let k = 0; k < 26; k++) { const q = r() - .5, X = x + q * W * 1.6, Y = y - (1 - Math.abs(q) * 2) * r() * 14 + r() * 4, R = 4 + r() * 13; for (const o of [-1024, 0, 1024]) { const c = g.createRadialGradient(X + o, Y, 0, X + o, Y, R); c.addColorStop(0, 'rgba(255,255,255,.3)'); c.addColorStop(.6, 'rgba(250,252,255,.13)'); c.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = c; g.fillRect(X + o - R, Y - R, R * 2, R * 2); } } } });
  t.mapping = THREE.EquirectangularReflectionMapping; return t;
}

/** Pavement railing: a 2 m panel of upright bars on a clear background. */
export function railing(aniso: number) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d')!; g.fillStyle = 'rgba(150,155,158,.05)'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#a4a9ac'; g.fillRect(0, 2, 256, 13); g.fillRect(0, 98, 256, 10); for (let i = 0; i < 12; i++) g.fillRect(i * 21.333 + 7, 8, 7, 94); g.fillRect(0, 0, 14, 128);
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
}
/** Traffic light faces: vehicle signal on the left half, pedestrian signal on the right. Pedestrians cross while vehicles wait. */
export function lamps(go: boolean) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 192; const g = c.getContext('2d')!; g.fillStyle = '#121314'; g.fillRect(0, 0, 128, 192); const dot = (x: number, y: number, r: number, on: boolean, a: string, b: string) => { g.fillStyle = on ? a : b; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  dot(32, 34, 23, !go, '#ff2a1c', '#3a100c'); dot(32, 96, 23, false, '#ffb020', '#3d2a08'); dot(32, 158, 23, go, '#20f08a', '#0a3320'); dot(96, 50, 30, go, '#ff2a1c', '#3a100c'); dot(96, 142, 30, !go, '#20f08a', '#0a3320');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** Tunnel lining, in rows from the bottom: wall panels with fine joints, rough concrete, road, and a plain row for lamps and fittings. */
export function lining(aniso: number) {
  return make(512, 1024, aniso, (g, r) => { const Y = (v: number) => 1024 * (1 - v); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 1024);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const k = 244 + r() * 11; g.fillStyle = `rgb(${k},${k},${k})`; g.fillRect(i * 128, Y((j + 1) * .25), 128, 256); } g.fillStyle = '#a9aca8'; for (let i = 0; i < 4; i++) g.fillRect(i * 128, Y(.5), 3, 512); g.fillRect(0, Y(.25), 512, 4); const q = g.createLinearGradient(0, Y(.14), 0, Y(0)); q.addColorStop(0, 'rgba(70,66,58,0)'); q.addColorStop(1, 'rgba(70,66,58,.34)'); g.fillStyle = q; g.fillRect(0, Y(.14), 512, 144);
    const grain = (v0: number, v1: number, n: number, lo: number) => { g.fillStyle = '#eee'; g.fillRect(0, Y(v1), 512, (v1 - v0) * 1024); for (let i = 0; i < n; i++) { const k = lo + r() * (255 - lo); g.fillStyle = `rgba(${k},${k},${k},.5)`; g.fillRect(r() * 512, Y(v1) + r() * ((v1 - v0) * 1024 - 2), 2, 2); } }; grain(.5, .75, 9000, 190); g.fillStyle = 'rgba(120,120,120,.5)'; g.fillRect(0, Y(.75), 2, 256); grain(.75, .955, 16000, 175); });
}

/** A clump of leaves on a clear background, and the crossed cards that carry it. */
export function leaves() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')!; let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 1500; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * (92 + 22 * Math.sin(a * 5 + 1) + 10 * Math.sin(a * 11)), x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d * .86, l = 22 + r() * 20 + (128 - y) * .09 + i / 1500 * 9; g.fillStyle = `hsl(${84 + r() * 26},${32 + r() * 16}%,${l}%)`; g.beginPath(); g.ellipse(x, y, 3 + r() * 5, 2 + r() * 3, r() * 3.14, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** Leaf clumps set around a crown, lit as if it were a ball, so trees look round and full. `far` is a cheap version for a distance. */
export function foliage(far = false) {
  const p: number[] = [], u: number[] = [], n: number[] = [], i: number[] = [], mid = [0, 4.7, 0]; const card = (c: number[], a: number[], b: number[]) => { const k = p.length / 3; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const q = [0, 1, 2].map(d => c[d] + a[d] * x + b[d] * y), m = q.map((v, d) => v - mid[d]), l = Math.hypot(...m) || 1; p.push(...q); u.push((x + 1) / 2, (y + 1) / 2); const N = [m[0] / l, m[1] / l + .45, m[2] / l], L = Math.hypot(...N); n.push(N[0] / L, N[1] / L, N[2] / L); } i.push(k, k + 1, k + 2, k, k + 2, k + 3); };
  if (far) { for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; card([0, 4.7, 0], [Math.cos(a) * 2.9, 0, -Math.sin(a) * 2.9], [0, 2.5, 0]); } card([0, 4.9, 0], [2.6, 0, 0], [0, 0, 2.6]); }
  else { for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3 + .3; card([0, 4.7, 0], [Math.cos(a) * 2.5, 0, -Math.sin(a) * 2.5], [0, 2.3, 0]); } for (let k = 0; k < 9; k++) { const a = k * 2.4, h = 3.5 + (k % 3) * 1.25, R = k % 3 === 2 ? .9 : 1.6, S = 1.35 + (k % 2) * .25, t = .35 * (k % 2 ? 1 : -1); card([Math.cos(a) * R, h, Math.sin(a) * R], [-Math.sin(a) * S, t, Math.cos(a) * S], [Math.cos(a) * -.5, S, Math.sin(a) * -.5]); } card([0, 5.6, 0], [2, .2, 0], [0, 0, 2]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(i); return g;
}

/** One feathered palm leaf, stalk at the bottom. */
export function fronds() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d')!; g.lineCap = 'round';
  for (let i = 0; i < 46; i++) { const y = 236 - i * 4.8, w = 50 * Math.sin(Math.PI * Math.min(1, .18 + i / 50)) + 5; for (const s of [-1, 1]) { g.strokeStyle = `hsl(${88 + (i * 7) % 14},38%,${26 + (i * 5) % 13}%)`; g.lineWidth = 5; g.beginPath(); g.moveTo(64, y); g.quadraticCurveTo(64 + s * w * .6, y - 12, 64 + s * w, y + 4); g.stroke(); } }
  g.strokeStyle = 'hsl(78,34%,40%)'; g.lineWidth = 4; g.beginPath(); g.moveTo(64, 254); g.lineTo(64, 14); g.stroke(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** A palm: arching leaves around the top of a slim stem, 8 m high and 4.6 m wide before scaling. */
export function palms() {
  const p: number[] = [], u: number[] = [], n: number[] = [], i: number[] = []; for (let k = 0; k < 13; k++) { const a = k * 2.4, up = k % 3, R = 2.3 * (up === 2 ? .75 : 1), rise = [.1, .7, 1.2][up], fall = [1.5, .8, .1][up], c = Math.cos(a), s = Math.sin(a), b = p.length / 3; for (let j = 0; j <= 3; j++) { const t = j / 3, r = R * t, y = 6.8 + rise * Math.sin(t * 2.2) - fall * t * t; for (const w of [-.48, .48]) { p.push(c * r - s * w, y, s * r + c * w); u.push(w > 0 ? 1 : 0, t); n.push(c * .35, .94, s * .35); } if (j) { const q = b + j * 2; i.push(q - 2, q - 1, q + 1, q - 2, q + 1, q); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(i); return [g, new THREE.CylinderGeometry(.11, .19, 7.1, 6, 1, true).translate(0, 3.3, 0)];
}

/** The blurred dark patch under a vehicle. */
export function softShadow() { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d')!, d = g.createImageData(64, 128); for (let y = 0; y < 128; y++) for (let x = 0; x < 64; x++) { const e = (v: number, n: number) => Math.min(1, Math.min(v, n - 1 - v) / 13), a = e(x, 64) * e(y, 128); d.data[(y * 64 + x) * 4 + 3] = 150 * a * a * (3 - 2 * a); } g.putImageData(d, 0, 0); return new THREE.CanvasTexture(c); }

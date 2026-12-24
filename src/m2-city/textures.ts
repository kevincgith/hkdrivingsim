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
export const asphalt = (a: number) => speckle(a, 9000, 120, 255, 14);
export const soil = (a: number) => speckle(a, 2600, 185, 250, 26);
export const paving = (a: number) => make(128, 128, a, (g, r) => { g.fillStyle = '#b3b0a9'; g.fillRect(0, 0, 128, 128); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const k = 218 + r() * 30; g.fillStyle = `rgb(${k},${k - 3},${k - 8})`; g.fillRect(((i * 32 + (j % 2) * 16) % 128) + 1, j * 32 + 1, 30, 30); if (j % 2 && i === 3) g.fillRect(0, j * 32 + 1, 15, 30); } });
/** Soft daylight sky, hazy at the horizon so that it meets the fog. */
export function sky(haze: string) {
  const t = make(1024, 512, 1, (g, r) => { const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, '#76a5d2'); q.addColorStop(.32, '#9cc1e0'); q.addColorStop(.49, haze); q.addColorStop(1, haze); g.fillStyle = q; g.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 26; i++) { const x = r() * 1024, y = 90 + r() * 120, W = 50 + r() * 110; for (let k = 0; k < 9; k++) { const X = x + (r() - .5) * W * 1.5, Y = y + (r() - .5) * 14, R = 12 + r() * 26; for (const o of [-1024, 0, 1024]) { const c = g.createRadialGradient(X + o, Y, 0, X + o, Y, R); c.addColorStop(0, 'rgba(255,255,255,.2)'); c.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = c; g.fillRect(X + o - R, Y - R, R * 2, R * 2); } } } });
  t.mapping = THREE.EquirectangularReflectionMapping; return t;
}

/** Pavement railing: a 2 m panel of upright bars on a clear background. */
export function railing(aniso: number) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d')!; g.fillStyle = '#8f9496'; g.fillRect(0, 4, 256, 9); g.fillRect(0, 104, 256, 7); for (let i = 0; i < 16; i++) g.fillRect(i * 16 + 5, 8, 5, 98); g.fillRect(0, 0, 9, 128);
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
}
/** Traffic light faces: vehicle signal on the left half, pedestrian signal on the right. Pedestrians cross while vehicles wait. */
export function lamps(go: boolean) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 192; const g = c.getContext('2d')!; g.fillStyle = '#121314'; g.fillRect(0, 0, 128, 192); const dot = (x: number, y: number, r: number, on: boolean, a: string, b: string) => { g.fillStyle = on ? a : b; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  dot(32, 34, 23, !go, '#ff2a1c', '#3a100c'); dot(32, 96, 23, false, '#ffb020', '#3d2a08'); dot(32, 158, 23, go, '#20f08a', '#0a3320'); dot(96, 50, 30, go, '#ff2a1c', '#3a100c'); dot(96, 142, 30, !go, '#20f08a', '#0a3320');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** A clump of leaves on a clear background, and the crossed cards that carry it. */
export function leaves() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')!; let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 1500; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * (92 + 22 * Math.sin(a * 5 + 1) + 10 * Math.sin(a * 11)), x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d * .86, l = 22 + r() * 20 + (128 - y) * .09 + i / 1500 * 9; g.fillStyle = `hsl(${84 + r() * 26},${32 + r() * 16}%,${l}%)`; g.beginPath(); g.ellipse(x, y, 3 + r() * 5, 2 + r() * 3, r() * 3.14, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function foliage() {
  const p: number[] = [], u: number[] = [], n: number[] = [], i: number[] = []; const card = (c: number[], a: number[], b: number[]) => { const k = p.length / 3; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.push(c[0] + a[0] * x + b[0] * y, c[1] + a[1] * x + b[1] * y, c[2] + a[2] * x + b[2] * y); u.push((x + 1) / 2, (y + 1) / 2); n.push(0, 1, 0); } i.push(k, k + 1, k + 2, k, k + 2, k + 3); };
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4 + .2, d = (k % 2 ? 1 : -1) * .35; card([Math.sin(a) * d, 4.6 + (k % 2) * .3, Math.cos(a) * d], [Math.cos(a) * 2.7, 0, -Math.sin(a) * 2.7], [0, 2.4, 0]); } card([0, 4.9, 0], [2.4, .3, 0], [0, 0, 2.4]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(i); return g;
}

/** The blurred dark patch under a vehicle. */
export function softShadow() { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d')!, d = g.createImageData(64, 128); for (let y = 0; y < 128; y++) for (let x = 0; x < 64; x++) { const e = (v: number, n: number) => Math.min(1, Math.min(v, n - 1 - v) / 13), a = e(x, 64) * e(y, 128); d.data[(y * 64 + x) * 4 + 3] = 150 * a * a * (3 - 2 * a); } g.putImageData(d, 0, 0); return new THREE.CanvasTexture(c); }

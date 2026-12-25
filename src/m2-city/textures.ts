/** Small textures drawn in the browser, so nothing extra is downloaded. All are generic: they do not copy real shops or signs. */
import * as THREE from 'three';
const make = (w: number, h: number, aniso: number, draw: (g: CanvasRenderingContext2D, r: () => number) => void) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; let s = 7; draw(c.getContext('2d')!, () => (s = (s * 16807) % 2147483647) / 2147483647);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
};
const pick = <T,>(r: () => number, l: T[]) => l[Math.floor(r() * l.length)];
/** Eight bays by eight floors, 64 pixels each, so a wall repeats only after some 25 m. The corner pixel stays plain, for parts without windows. */
const cells = (aniso: number, base: string, each: (g: CanvasRenderingContext2D, x: number, y: number, r: () => number, i: number, j: number) => void, after?: (g: CanvasRenderingContext2D, r: () => number) => void) => make(512, 512, aniso, (g, r) => { g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { g.save(); g.beginPath(); g.rect(i * 64, j * 64, 64, 64); g.clip(); each(g, i * 64, j * 64, r, i, j); g.restore(); } after?.(g, r); g.fillStyle = base; g.fillRect(0, 508, 4, 4); });
const GLASS = ['#33434e', '#40525e', '#4d616d', '#2b3841', '#5b6f7a', '#3a4a4c'], LIT = ['#cdb68c', '#bfa67c', '#d6c6a2'];
/** A pane: dark glass with a paler reflection from the sky, now and then a curtain or a light left on. */
const pane = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: () => number, on = .04) => {
  const lit = r() < on; g.fillStyle = lit ? pick(r, LIT) : pick(r, GLASS); g.fillRect(x, y, w, h); if (!lit) { const q = g.createLinearGradient(x, y, x + w * .4, y + h); q.addColorStop(0, `rgba(190,214,232,${.16 + r() * .3})`); q.addColorStop(1, 'rgba(190,214,232,0)'); g.fillStyle = q; g.fillRect(x, y, w, h); }
  if (r() < .4) { g.fillStyle = pick(r, ['rgba(214,204,184,.75)', 'rgba(188,198,204,.7)', 'rgba(222,216,206,.7)', 'rgba(160,140,120,.6)']); const c = w * (.2 + r() * .35); g.fillRect(r() < .5 ? x : x + w - c, y, c, h); } g.fillStyle = 'rgba(0,0,0,.34)'; g.fillRect(x, y, w, 3); g.fillRect(x, y, 2, h); };
const cooler = (g: CanvasRenderingContext2D, x: number, y: number) => { g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x + 1, y + 9, 16, 4); g.fillStyle = '#d8d6cf'; g.fillRect(x, y, 16, 10); g.fillStyle = '#77756f'; g.fillRect(x + 2, y + 2, 9, 6); };
const drips = (g: CanvasRenderingContext2D, r: () => number, n: number, k: number) => { for (let i = 0; i < n; i++) { const x = r() * 512, y = r() * 512, h = 30 + r() * 110, w = 2 + r() * 7, q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, `rgba(52,46,38,${k})`); q.addColorStop(1, 'rgba(52,46,38,0)'); g.fillStyle = q; for (const o of [0, -512]) g.fillRect(x, y + o, w, h); } };
/** Tower flats: bay windows between recesses, with ledges and air conditioners. */
export const homes = (a: number) => cells(a, '#f1eee8', (g, x, y, r, i) => {
  if (i % 4 === 3) { g.fillStyle = 'rgba(40,38,36,.36)'; g.fillRect(x, y, 64, 64); g.fillStyle = 'rgba(40,38,36,.25)'; g.fillRect(x, y, 7, 64); pane(g, x + 22, y + 18, 18, 24, r, .04); g.fillStyle = '#c9c6bf'; g.fillRect(x + 48, y, 3, 64); if (r() < .6) cooler(g, x + 22, y + 47); return; }
  g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(x, y + 60, 64, 4); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x, y + 57, 64, 3); g.fillStyle = '#c4c0b8'; g.fillRect(x + 6, y + 12, 52, 36); pane(g, x + 8, y + 14, 48, 32, r); g.fillStyle = '#e4e1da'; for (const k of [15, 31]) g.fillRect(x + 8 + k, y + 14, 2, 32); g.fillStyle = 'rgba(0,0,0,.24)'; g.fillRect(x + 6, y + 48, 52, 3); if (r() < .4) cooler(g, x + 40, y + 50);
}, (g, r) => drips(g, r, 26, .1));
export const glass = (a: number) => cells(a, '#8fa3af', (g, x, y, r) => {
  for (const o of [0, 32]) { const k = 78 + r() * 62, l = r() < .025; g.fillStyle = l ? pick(r, LIT) : `rgb(${k * .72},${k * .98},${k * 1.16})`; g.fillRect(x + o + 1, y, 30, 50); const q = g.createLinearGradient(x + o, y, x + o + 30, y + 50); q.addColorStop(0, `rgba(205,226,242,${.1 + r() * .3})`); q.addColorStop(1, 'rgba(205,226,242,0)'); g.fillStyle = q; g.fillRect(x + o + 1, y, 30, 50); }
  g.fillStyle = '#566974'; g.fillRect(x, y + 50, 64, 14); g.fillStyle = '#aebcc4'; g.fillRect(x, y + 49, 64, 2); g.fillRect(x, y, 2, 64); g.fillRect(x + 32, y, 1, 64);
});
export const offices = (a: number) => cells(a, '#ebe8e1', (g, x, y, r, i) => {
  for (const o of [2, 33]) pane(g, x + o, y + 13, 29, 32, r, .05); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x, y + 45, 64, 3); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(x, y + 8, 64, 3); if (i % 4 === 0) { g.fillStyle = '#cfcbc2'; g.fillRect(x, y, 9, 64); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x + 9, y, 2, 64); } if (r() < .18) cooler(g, x + 24, y + 50);
}, (g, r) => drips(g, r, 14, .09));
/** Old walk-up blocks: closed-in balconies, mismatched window frames, pipes, stains and an air conditioner at nearly every window. */
export const tenement = (a: number) => cells(a, '#e2dccf', (g, x, y, r, i) => {
  if (r() < .4) { g.fillStyle = pick(r, ['rgba(120,150,140,.3)', 'rgba(190,160,130,.3)', 'rgba(230,226,214,.5)', 'rgba(150,140,126,.3)']); g.fillRect(x, y, 64, 64); } g.fillStyle = 'rgba(40,34,28,.4)'; g.fillRect(x, y + 59, 64, 5); g.fillStyle = '#cbc4b6'; g.fillRect(x, y + 54, 64, 5);
  const F = pick(r, ['#5f7a6c', '#8b8f90', '#e6e3dc', '#6e5a48', '#a9adae']), w = 40 + r() * 16, X = x + (64 - w) / 2; g.fillStyle = F; g.fillRect(X - 2, y + 9, w + 4, 34); pane(g, X, y + 11, w, 30, r, .05); g.fillStyle = F; const n = 2 + Math.floor(r() * 3); for (let k = 1; k < n; k++) g.fillRect(X + w * k / n - 1, y + 11, 2, 30); if (r() < .5) g.fillRect(X, y + 20, w, 2);
  if (r() < .3) { g.fillStyle = 'rgba(60,60,58,.75)'; for (let k = 0; k < w; k += 5) g.fillRect(X + k, y + 27, 1.5, 18); g.fillRect(X, y + 27, w, 1.5); g.fillRect(X, y + 44, w, 1.5); } if (r() < .75) cooler(g, X + r() * (w - 16), y + 44); if (r() < .3) { g.fillStyle = pick(r, ['#7f98a6', '#a8745f', '#7d8f77']); g.fillRect(X - 3, y + 4, w + 6, 5); }
  if (i % 3 === 0) { g.fillStyle = '#a39c8f'; g.fillRect(x + 1, y, 3, 64); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 4, y, 1.5, 64); } if (r() < .16) { g.fillStyle = 'rgba(70,70,68,.8)'; g.fillRect(x + 8, y + 40, 46, 1); for (let k = 0; k < 5; k++) { g.fillStyle = pick(r, ['#c9d3da', '#a25450', '#4f6d92', '#d8cda8', '#6c7f63']); g.fillRect(x + 10 + k * 9, y + 41, 6, 9 + r() * 5); } }
}, (g, r) => drips(g, r, 80, .22));
/** Public housing: a strict grid of small windows, with a wide coloured band every eight floors. */
export const estate = (a: number) => cells(a, '#efece4', (g, x, y, r, i, j) => {
  if (j === 0) { g.fillStyle = 'rgba(96,132,150,.38)'; g.fillRect(x, y, 64, 64); } if (i % 4 === 0) { g.fillStyle = 'rgba(150,120,96,.22)'; g.fillRect(x, y, 64, 64); } for (const [o, w] of [[6, 24], [38, 18]]) { g.fillStyle = '#b5b1a8'; g.fillRect(x + o - 2, y + 14, w + 4, 27); pane(g, x + o, y + 16, w, 23, r, .04); g.fillStyle = '#d9d6ce'; g.fillRect(x + o + w / 2 - 1, y + 16, 2, 23); } g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(x, y + 61, 64, 3); if (r() < .5) cooler(g, x + 8 + r() * 10, y + 44); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(x + 62, y, 2, 64);
}, (g, r) => drips(g, r, 30, .12));
/** A tall ground floor, eight shops wide: glass fronts, open stalls, shutters and stairways. Signboards are left blank on purpose. */
export const shops = (a: number) => make(1024, 256, a, (g, r) => {
  const W = 128; g.fillStyle = '#8b8984'; g.fillRect(0, 0, 1024, 256); const BOARD = ['#9c3b33', '#22594a', '#2f5684', '#c79a35', '#d9d5cc', '#6f4461', '#25282b', '#c9632f'];
  for (let i = 0; i < 8; i++) { const x = i * W, kind = [0, 1, 2, 0, 3, 1, 0, 2][i]; const C = BOARD[(i * 3 + 1) % 8]; g.fillStyle = '#5d5b57'; g.fillRect(x, 0, W, 256); g.fillStyle = C; g.fillRect(x + 5, 22, W - 10, 46); const q = g.createLinearGradient(0, 22, 0, 68); q.addColorStop(0, 'rgba(255,255,255,.22)'); q.addColorStop(1, 'rgba(0,0,0,.2)'); g.fillStyle = q; g.fillRect(x + 5, 22, W - 10, 46); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(x + 5, 68, W - 10, 7);
    const X = x + 9, B = W - 18, Y = 78, H = 172; if (kind === 2) { for (let y = Y; y < Y + H; y += 7) { g.fillStyle = '#9ea2a3'; g.fillRect(X, y, B, 5); g.fillStyle = '#6f7374'; g.fillRect(X, y + 5, B, 2); } g.fillStyle = 'rgba(60,50,40,.18)'; g.fillRect(X, Y + H * .7, B, H * .3); }
    else if (kind === 3) { g.fillStyle = '#c4bba8'; g.fillRect(X, Y, B, H); g.fillStyle = '#23211f'; g.fillRect(X + 34, Y + 22, 44, H - 22); g.fillStyle = '#6c6860'; for (let k = 0; k < 6; k++) g.fillRect(X + 34, Y + H - 12 - k * 13, 44, 5); g.fillStyle = '#8d9294'; g.fillRect(X + 34, Y + 22, 2, H - 22); g.fillStyle = '#a9adae'; g.fillRect(X + 6, Y + 60, 20, 42); }
    else { const d = g.createLinearGradient(0, Y, 0, Y + H); d.addColorStop(0, kind ? '#e6cf9c' : '#c9c1a8'); d.addColorStop(.35, kind ? '#8f7850' : '#7c7a70'); d.addColorStop(1, '#3a3733'); g.fillStyle = d; g.fillRect(X, Y, B, H); g.fillStyle = 'rgba(255,248,226,.85)'; for (let k = 0; k < 3; k++) g.fillRect(X + 10 + k * 34, Y + 7, 22, 4); // lights, then shelves with goods
      for (let k = 0; k < 4; k++) { const y = Y + 40 + k * 28; g.fillStyle = 'rgba(40,34,30,.8)'; g.fillRect(X + 3, y + 17, B - 6, 3); for (let m = 0; m < 15; m++) { g.fillStyle = pick(r, ['#b5493c', '#d8b04a', '#4d7f63', '#d9d3c4', '#4a6a95', '#8a5d3b', '#c57d4a']); g.fillRect(X + 4 + m * 7, y + 3 + r() * 6, 6, 14 - r() * 5); } } if (kind) { g.fillStyle = '#6f5a45'; g.fillRect(X, Y + H - 40, B, 40); for (let m = 0; m < 9; m++) { g.fillStyle = pick(r, ['#c98a3a', '#7da05a', '#b8503c', '#d6c27a']); g.fillRect(X + 3 + m * 12, Y + H - 49, 10, 12); } }
      else { g.fillStyle = 'rgba(178,206,222,.2)'; g.fillRect(X, Y, B, H); g.fillStyle = '#b9bdbf'; for (const k of [0, .33, .66, 1]) g.fillRect(X + (B - 3) * k, Y, 3, H); g.fillRect(X, Y + H - 9, B, 9); g.fillStyle = 'rgba(255,255,255,.13)'; g.beginPath(); g.moveTo(X + 16, Y); g.lineTo(X + 52, Y); g.lineTo(X + 14, Y + H); g.lineTo(X - 6 + 6, Y + H); g.fill(); } }
    if (i % 3 === 1) { for (let k = 0; k < 9; k++) { g.fillStyle = k % 2 ? '#e4e0d6' : C; g.beginPath(); g.moveTo(x + 5 + k * 13.1, 70); g.lineTo(x + 5 + (k + 1) * 13.1, 70); g.lineTo(x + 5 + (k + 1) * 13.1, 94); g.lineTo(x + 5 + k * 13.1, 94); g.fill(); } g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + 5, 94, W - 10, 8); }
    g.fillStyle = '#b1ada4'; g.fillRect(x, 0, 6, 256); g.fillRect(x + W - 6, 0, 6, 256); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x + 6, 74, 4, 182); }
  g.fillStyle = '#b9b5ac'; g.fillRect(0, 0, 1024, 20); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 20, 1024, 3);
});
const speckle = (a: number, n: number, lo: number, hi: number, patches: number) => make(256, 256, a, (g, r) => {
  g.fillStyle = '#e6e6e6'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < patches; i++) { const x = r() * 256, y = r() * 256, R = 20 + r() * 50, k = r() < .5 ? 0 : 255; for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, R); q.addColorStop(0, `rgba(${k},${k},${k},.07)`); q.addColorStop(1, `rgba(${k},${k},${k},0)`); g.fillStyle = q; g.fillRect(0, 0, 256, 256); } }
  for (let i = 0; i < n; i++) { const k = lo + r() * (hi - lo); g.fillStyle = `rgba(${k},${k},${k},.55)`; g.fillRect(r() * 256, r() * 256, 1 + r() * 1.4, 1 + r() * 1.4); }
});
/** Weathered concrete, 8 m along by 4 m up: casting joints, tie holes, and dirt washed down from the top. */
export const concrete = (a: number) => make(512, 256, a, (g, r) => {
  g.fillStyle = '#e4e2dc'; g.fillRect(0, 0, 512, 256); for (let i = 0; i < 26; i++) { const x = r() * 512, y = r() * 256, R = 20 + r() * 60, k = r() < .6 ? '70,64,54' : '255,255,255'; for (const o of [-512, 0, 512]) for (const e of [-256, 0, 256]) { const q = g.createRadialGradient(x + o, y + e, 0, x + o, y + e, R); q.addColorStop(0, `rgba(${k},.13)`); q.addColorStop(1, `rgba(${k},0)`); g.fillStyle = q; g.fillRect(0, 0, 512, 256); } }
  for (let i = 0; i < 90; i++) { const x = r() * 512, w = 1 + r() * 7, k = .03 + r() * .09; g.fillStyle = `rgba(58,52,42,${k})`; const y = r() * 256, h = 60 + r() * 190; for (const e of [-256, 0]) g.fillRect(x, y + e, w, h); }
  for (let i = 0; i < 5000; i++) { const k = r() < .5 ? 90 : 255; g.fillStyle = `rgba(${k},${k},${k},.12)`; g.fillRect(r() * 512, r() * 256, 1.5, 1.5); }
  g.fillStyle = 'rgba(50,46,40,.5)'; g.fillRect(0, 0, 2, 256); g.fillStyle = 'rgba(50,46,40,.22)'; g.fillRect(256, 0, 1.5, 256);
});
export const asphalt = (a: number) => speckle(a, 16000, 188, 250, 10);
export const soil = (a: number) => speckle(a, 2600, 185, 250, 26);
/** Small concrete pavers, 25 by 12.5 cm, laid in half-bond. The four corner pixels are plain, for kerbs and other parts without a pattern. */
export const paving = (a: number) => make(256, 256, a, (g, r) => { g.fillStyle = '#7d7973'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { const k = 158 + r() * 46, w = r() * 8; g.fillStyle = `rgb(${k + w},${k + w * .3},${k - 5})`; g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 16 + 1, 30.5, 14.5); if (i < 0) g.fillRect(i * 32 + 256 + (j % 2) * 16 + 1, j * 16 + 1, 30.5, 14.5); } g.fillStyle = '#f2f1ee'; for (const x of [0, 254]) for (const y of [0, 254]) g.fillRect(x, y, 2, 2); });
/** Daylight sky: deep blue overhead, thin streaks high up and broken heaps lower down, hazy at the horizon so that it meets the fog. */
export function sky(haze: string) {
  const W = 1536, H = 768, t = make(W, H, 1, (g, r) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#1f5ca6'); q.addColorStop(.2, '#3f83c6'); q.addColorStop(.37, '#86b6dd'); q.addColorStop(.46, '#bcd4e6'); q.addColorStop(.495, haze); q.addColorStop(1, haze); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const P = Array.from({ length: 4096 }, r), at = (x: number, y: number, w: number) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, h = y - j, u = f * f * (3 - 2 * f), v = h * h * (3 - 2 * h), k = (a: number, b: number) => P[((((a % w) + w) % w) * 37 + b * 113) & 4095]; return (k(i, j) * (1 - u) + k(i + 1, j) * u) * (1 - v) + (k(i, j + 1) * (1 - u) + k(i + 1, j + 1) * u) * v; };
    const fbm = (x: number, y: number, w: number, n: number) => { let s = 0, a = .5; for (let i = 0; i < n; i++) { s += a * at(x, y, w); x *= 2; y = y * 2 + 17; w *= 2; a *= .5; } return s; }, up = (v: number, a: number, b: number) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
    const d = g.getImageData(0, 0, W, H >> 1), D = d.data; for (let y = 0; y < H / 2; y++) { const e = y / (H / 2), hgt = 1 - e, near = 1 / (hgt * 1.6 + .09); for (let x = 0; x < W; x++) { // clouds flatten and crowd together towards the horizon
      const u = x / W, a = fbm(u * 34, near * 2.6, 34, 5), hi = up(fbm(u * 13 + 3, near * 4.5, 13, 4), .45, .85) * .22 * up(hgt, .22, .5), body = up(a, .5, .66) * up(e, .3, .62) * (1 - up(e, .95, .995)), lit = up(a - fbm(u * 34 + .2, near * 2.6 + .14, 34, 3) * .55, .16, .36), i = (y * W + x) * 4; for (let c = 0; c < 3; c++) { const sh = [205, 212, 224][c], wh = [255, 252, 246][c]; let v = D[i + c]; v += (250 - v) * hi; v += (sh + (wh - sh) * lit - v) * body * .92; D[i + c] = v; } } } g.putImageData(d, 0, 0); });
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
  for (let i = 0; i < 1500; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * (92 + 22 * Math.sin(a * 5 + 1) + 10 * Math.sin(a * 11)), x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d * .86, l = 13 + r() * 16 + (128 - y) * .11 + i / 1500 * 9; g.fillStyle = `hsl(${82 + r() * 30},${26 + r() * 16}%,${l}%)`; g.beginPath(); g.ellipse(x, y, 3 + r() * 5, 2 + r() * 3, r() * 3.14, 0, 7); g.fill(); }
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

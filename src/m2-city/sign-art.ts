import { chinese, trace } from './road-letters';
/** Direction signs and street name plates are kept as shapes, not pictures: far smaller, and sharp at any size. One file per square, written by scripts/build-boards.ts and drawn in boards.worker.ts. */
export type Style = [fill: string, stroke: string, width: number, evenodd: 0 | 1, round: 0 | 1];
export interface Name { at: [number, number, number, number]; en: string; zh: string }
export interface Sheet { W: number; H: number; styles: Style[]; names: Name[]; plates: { at: [number, number, number, number]; paths: { style: number; lines: { shut: boolean; p: number[] }[] }[]; /** Words in the road alphabet: start, foot line, unit across and up, style, and for spaced Chinese the step between characters. */ words: [x: number, y: number, across: number, up: number, style: number, text: string, step?: number][] }[] }
/** Points are kept to half a pixel of the plain drawing, about 5 mm on the real sign. */
const GRID = 2;
class Out { b: number[] = []; put(v: number) { let n = v < 0 ? -v * 2 - 1 : v * 2; while (n > 127) { this.b.push((n & 127) | 128); n = Math.floor(n / 128); } this.b.push(n); } }
/** Counts, starting points and steps go in three runs, since like next to like packs smaller. */
export function pack(s: Sheet): Uint8Array {
  const a = new Out(), b = new Out(), c = new Out(); a.put(s.plates.length);
  for (const q of s.plates) { for (const v of q.at) a.put(v); a.put(q.paths.length); for (const w of q.paths) { a.put(w.style); a.put(w.lines.length); for (const l of w.lines) { const o: number[] = []; for (let i = 0; i < l.p.length; i += 2) { const x = Math.round(l.p[i] * GRID), y = Math.round(l.p[i + 1] * GRID), n = o.length; if (!n || x !== o[n - 2] || y !== o[n - 1]) o.push(x, y); } a.put(o.length + (l.shut ? 1 : 0)); b.put(o[0]); b.put(o[1]); for (let i = 2; i < o.length; i++) c.put(o[i] - o[i - 2]); } } }
  const head = new TextEncoder().encode(JSON.stringify([s.W, s.H, s.styles, s.names.map(n => [n.at, n.en, n.zh]), s.plates.map(q => q.words)])), size = new Uint32Array([head.length, a.b.length, b.b.length, c.b.length]), out = new Uint8Array(16 + head.length + a.b.length + b.b.length + c.b.length); out.set(new Uint8Array(size.buffer)); let at = 16; for (const r of [head, a.b, b.b, c.b]) { out.set(r, at); at += r.length; } return out;
}
export function unpack(u: Uint8Array): Sheet {
  const n = new Uint32Array(u.slice(0, 16).buffer), run = (at: number) => () => { let v = 0, m = 1; for (;;) { const b = u[at++]; v += (b & 127) * m; if (b < 128) break; m *= 128; } return v % 2 ? -(v + 1) / 2 : v / 2; };
  const [W, H, styles, names, words] = JSON.parse(new TextDecoder().decode(u.subarray(16, 16 + n[0]))), a = run(16 + n[0]), b = run(16 + n[0] + n[1]), c = run(16 + n[0] + n[1] + n[2]), plates: Sheet['plates'] = [];
  for (let i = a(); i > 0; i--) { const at: [number, number, number, number] = [a(), a(), a(), a()], paths: Sheet['plates'][0]['paths'] = []; for (let j = a(); j > 0; j--) { const style = a(), lines: { shut: boolean; p: number[] }[] = []; for (let k = a(); k > 0; k--) { const m = a(), p = [b(), b()]; for (let q = 2; q < m - (m % 2); q++) p.push(p[q - 2] + c()); for (let q = 0; q < p.length; q++) p[q] /= GRID; lines.push({ shut: m % 2 === 1, p }); } paths.push({ style, lines }); } plates.push({ at, paths, words: words[plates.length] }); }
  return { W, H, styles, names: names.map((q: any) => ({ at: q[0], en: q[1], zh: q[2] })), plates };
}
type Pen = OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D;
/** Draws every plate at `k` times the plain size. Each plate's edge is carried on into the margin round it, so plates do not bleed into each other at a distance. */
export function paint(g: Pen, s: Sheet, k: number) {
  const M = 6, w = Math.round(s.W * k), h = Math.round(s.H * k), kx = w / s.W, ky = h / s.H; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#8a8f92'; g.fillRect(0, 0, w, h);
  const into = (at: number[], draw: () => void) => {
    const x0 = Math.round(at[0] * kx), y0 = Math.round(at[1] * ky), x1 = Math.round((at[0] + at[2]) * kx), y1 = Math.round((at[1] + at[3]) * ky), m = Math.max(1, Math.floor(M * Math.min(kx, ky)));
    g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); g.setTransform((x1 - x0) / at[2], 0, 0, (y1 - y0) / at[3], x0, y0); draw(); g.restore();
    const c = g.canvas; g.imageSmoothingEnabled = false; g.drawImage(c, x0, y0, 1, y1 - y0, x0 - m, y0, m, y1 - y0); g.drawImage(c, x1 - 1, y0, 1, y1 - y0, x1, y0, m, y1 - y0); g.drawImage(c, x0 - m, y0, x1 - x0 + m * 2, 1, x0 - m, y0 - m, x1 - x0 + m * 2, m); g.drawImage(c, x0 - m, y1 - 1, x1 - x0 + m * 2, 1, x0 - m, y1, x1 - x0 + m * 2, m); };
  for (const q of s.plates) into(q.at, () => { for (const { style, lines } of q.paths) { const [fill, stroke, width, odd, round] = s.styles[style]; g.beginPath(); for (const { shut, p } of lines) { g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); if (p.length === 2) g.lineTo(p[0], p[1]); if (shut) g.closePath(); } if (fill) { g.fillStyle = fill; g.fill(odd ? 'evenodd' : 'nonzero'); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = width; g.lineCap = round ? 'round' : 'butt'; g.lineJoin = round ? 'round' : 'miter'; g.miterLimit = 4; g.stroke(); } } for (const [x, y, ux, uy, style, t, step] of q.words) { g.beginPath(); trace(t, x, y, ux, uy, l => { g.moveTo(l[0], l[1]); for (let i = 2; i < l.length; i += 2) g.lineTo(l[i], l[i + 1]); g.closePath(); }, step); g.fillStyle = s.styles[style][0]; g.fill(chinese(t) ? 'nonzero' : 'evenodd'); } });
  for (const { at, en, zh } of s.names) into(at, () => { const [, , w, h] = at; g.fillStyle = '#f4f4f0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1a1a1a'; g.lineWidth = 1.6; g.strokeRect(2.5, 2.5, w - 5, h - 5); g.fillStyle = '#111';
    const line = (t: string, font: string, gap: number, y: number) => { g.font = font; const c = [...t], n = gap ? c.map(v => g.measureText(v).width) : [g.measureText(t).width], L = n.reduce((a, b) => a + b, 0) + gap * (n.length - 1), f = Math.min(1, (w - 22) / L); g.save(); g.translate(w / 2 - L * f / 2, y); g.scale(f, 1); let x = 0; (gap ? c : [t]).forEach((v, i) => { g.fillText(v, x, 0); x += n[i] + gap; }); g.restore(); };
    line(en, '700 25px "Helvetica Neue", Helvetica, Arial, sans-serif', 0, 33); line(zh, '900 34px "Songti TC", STSong, PMingLiU, "Noto Serif CJK TC", "PingFang HK", serif', [...zh].length < 5 ? 12 : 4, 72); });
}

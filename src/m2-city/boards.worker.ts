/** Draws the direction signs of one square away from the main thread, so the game does not stutter. */
import { paint, unpack } from './sign-art'; import { get } from './store';
self.onmessage = async (ev: MessageEvent<{ id: number; url: string; most: number; side: number }>) => {
  const { id, url, most, side } = ev.data;
  try {
    const r = await get(url); if (!r.ok || !r.body) throw new Error(String(r.status)); const s = unpack(new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())), k = Math.min(2, Math.sqrt(most / (s.W * s.H)), side / s.W, side / s.H);
    const c = new OffscreenCanvas(Math.round(s.W * k), Math.round(s.H * k)), g = c.getContext('2d', { alpha: false })!; paint(g, s, k); const v = c.transferToImageBitmap(); postMessage({ id, v }, { transfer: [v] });
  } catch (e) { postMessage({ id, error: String(e) }); }
};

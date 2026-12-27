/** The picture gets a little brighter on a shaded street and settles again in the sun, as a camera or an eye does. Every half second it reads a few rows of the finished picture without waiting for them, so no frame is held up. */
import type * as THREE from 'three';
const ROWS = [.22, .3, .38, .46], EVERY = .5, GOAL = .16, MOST = 1.45;
/** How far to open for a street of this brightness (0 to 1, as light rather than as screen values). */
export const opening = (seen: number) => Math.min(MOST, Math.max(1, Math.sqrt(GOAL / Math.max(.01, seen))));
export class Eye {
  private box: WebGLBuffer | null = null; private wait: WebGLSync | null = null; private t = 0; private w = 0; private shot = 1; private bytes = new Uint8Array(0); private goal = 1; seen = 0;
  constructor(private gl: THREE.WebGLRenderer) {}
  /** Call right after the picture is drawn. `on` is false at night, in tunnels and on the map view, which have light of their own. */
  look(dt: number, on: boolean) {
    const g = this.gl.getContext() as WebGL2RenderingContext; if (this.wait) { const s = g.clientWaitSync(this.wait, 0, 0); if (s !== g.TIMEOUT_EXPIRED) { g.deleteSync(this.wait); this.wait = null; if (s !== g.WAIT_FAILED) this.read(g); } }
    this.t += dt; if (on && !this.wait && this.t > EVERY) { this.t = 0; this.ask(g); } const now = this.gl.toneMappingExposure, to = on ? this.goal : 1; this.gl.toneMappingExposure = now + (to - now) * Math.min(1, dt * 1.1);
  }
  private ask(g: WebGL2RenderingContext) {
    const w = g.drawingBufferWidth, h = g.drawingBufferHeight, n = w * 4 * ROWS.length; this.box ??= g.createBuffer(); g.bindBuffer(g.PIXEL_PACK_BUFFER, this.box); if (this.w !== w) { this.w = w; this.bytes = new Uint8Array(n); g.bufferData(g.PIXEL_PACK_BUFFER, n, g.STREAM_READ); }
    ROWS.forEach((r, i) => g.readPixels(0, Math.floor(h * r), w, 1, g.RGBA, g.UNSIGNED_BYTE, i * w * 4)); g.bindBuffer(g.PIXEL_PACK_BUFFER, null); this.wait = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0); this.shot = this.gl.toneMappingExposure;
  }
  private read(g: WebGL2RenderingContext) {
    g.bindBuffer(g.PIXEL_PACK_BUFFER, this.box); g.getBufferSubData(g.PIXEL_PACK_BUFFER, 0, this.bytes); g.bindBuffer(g.PIXEL_PACK_BUFFER, null);
    // The middle value, so that one white van or a dark doorway does not change the picture.
    const count = new Uint32Array(256); let n = 0; for (let i = 0; i < this.bytes.length; i += 28) { count[(this.bytes[i] * 54 + this.bytes[i + 1] * 183 + this.bytes[i + 2] * 19) >> 8]++; n++; } let k = 0, sum = 0; while (k < 255 && (sum += count[k]) < n / 2) k++;
    this.seen = (k / 255) ** 2.2 / this.shot; this.goal = opening(this.seen);
  }
}

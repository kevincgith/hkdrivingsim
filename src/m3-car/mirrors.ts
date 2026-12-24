import * as THREE from 'three';
import type { Car } from './car';
export type MirrorId = 'rear' | 'left' | 'right';
interface Mirror { id: MirrorId; cam: THREE.PerspectiveCamera; rt: THREE.WebGLRenderTarget; quad: THREE.Mesh; yaw: number; off: number; up: number; el: HTMLElement | null }
const shown = (e: HTMLElement) => e.getClientRects().length > 0;
/** Three small cameras facing backwards. Each picture is flipped left to right, as real glass does, and they take turns to save time. */
export class Mirrors {
  list: Mirror[]; private scene = new THREE.Scene(); private ortho = new THREE.OrthographicCamera(0, 1, 1, 0, -1, 1); private turn = 0; enabled = true;
  constructor(find: (id: MirrorId) => HTMLElement | null) {
    const mk = (id: MirrorId, w: number, h: number, fov: number, yaw: number, off: number, up: number): Mirror => { const rt = new THREE.WebGLRenderTarget(w, h, { samples: 2 }); rt.texture.colorSpace = THREE.SRGBColorSpace; const g = new THREE.PlaneGeometry(1, 1), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i)); const quad = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: rt.texture, depthTest: false, toneMapped: false })); this.scene.add(quad); return { id, cam: new THREE.PerspectiveCamera(fov, w / h, .5, 420), rt, quad, yaw, off, up, el: find(id) }; };
    this.list = [mk('rear', 420, 120, 17, 0, 0, 1.45), mk('left', 240, 170, 30, -.17, -1, 1.05), mk('right', 240, 170, 30, .17, 1, 1.05)];
  }
  aim(m: Mirror, c: Car) { const rx = -c.fz, rz = c.fx, bx = -c.fx * Math.cos(m.yaw) + rx * Math.sin(m.yaw), bz = -c.fz * Math.cos(m.yaw) + rz * Math.sin(m.yaw); m.cam.position.set(c.x + rx * m.off - c.fx * .4, c.y + m.up, c.z + rz * m.off - c.fz * .4); m.cam.lookAt(m.cam.position.x + bx * 20, m.cam.position.y - Math.sin(c.pitch) * 20 - .5, m.cam.position.z + bz * 20); }
  shoot(gl: THREE.WebGLRenderer, world: THREE.Scene, car: Car, body: THREE.Object3D, all = false) { const vis = body.visible; body.visible = false; for (const m of all ? this.list : [this.list[this.turn++ % 3]]) { if (!all && m.el && !shown(m.el)) continue; this.aim(m, car); gl.setRenderTarget(m.rt); gl.render(world, m.cam); } gl.setRenderTarget(null); body.visible = vis; }
  draw(gl: THREE.WebGLRenderer) { const c = gl.domElement, W = c.clientWidth, H = c.clientHeight; this.ortho.right = W; this.ortho.top = H; this.ortho.updateProjectionMatrix(); let any = false; for (const m of this.list) { const r = m.el && shown(m.el) ? m.el.getBoundingClientRect() : null; m.quad.visible = !!r; if (r) { any = true; m.quad.scale.set(r.width, r.height, 1); m.quad.position.set(r.left + r.width / 2, H - r.top - r.height / 2, 0); } } if (!any) return; const a = gl.autoClear; gl.autoClear = false; gl.render(this.scene, this.ortho); gl.autoClear = a; }
  /** Average colour of the left and right halves as the driver sees them. For tests. */
  read(gl: THREE.WebGLRenderer, id: MirrorId) { const m = this.list.find(q => q.id === id)!, w = m.rt.width, h = m.rt.height, b = new Uint8Array(w * h * 4); gl.readRenderTargetPixels(m.rt, 0, 0, w, h, b); return { w, h, at: (x: number, y: number) => { const i = ((h - 1 - y) * w + (w - 1 - x)) * 4; return [b[i], b[i + 1], b[i + 2]]; } }; }
}

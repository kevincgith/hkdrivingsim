/** Destination displays on buses and minibuses: number and destination, in amber on black. One picture holds every route now on the road. */
import * as THREE from 'three';
export type Route = [number: string, company: number, mini: number, zh: string, en: string];
const W = 384, H = 80, COLS = 2, ROWS = 12, FONT = '"PingFang HK", "Noto Sans HK", "Microsoft JhengHei", "Helvetica Neue", Arial, sans-serif';
/** One flat piece: middle x, y and z, width, height, which way it faces, and the part of the picture it shows. */
type Piece = [y: number, z: number, w: number, h: number, front: boolean, u0: number, u1: number];
const sheet = (l: Piece[]) => { const p: number[] = [], u: number[] = [], i: number[] = []; for (const [y, z, w, h, front, u0, u1] of l) { const j = p.length / 3, s = front ? 1 : -1; p.push(s * w / 2, y - h / 2, z, -s * w / 2, y - h / 2, z, -s * w / 2, y + h / 2, z, s * w / 2, y + h / 2, z); for (const [a, b] of [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]) u.push(a / COLS, b / ROWS); i.push(j, j + 1, j + 2, j, j + 2, j + 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(i); return g; };
export class Blinds {
  group = new THREE.Group(); private c = document.createElement('canvas'); private x = (this.c.width = W * COLS, this.c.height = H * ROWS, this.c.getContext('2d')!); private map = new THREE.CanvasTexture(this.c); private slot: number[] = Array(COLS * ROWS).fill(-1); private mesh: THREE.InstancedMesh[]; private n = [0, 0];
  constructor(private routes: Route[], room: number) {
    this.map.colorSpace = THREE.SRGBColorSpace; this.map.anisotropy = 4; const m = new THREE.MeshBasicMaterial({ map: this.map }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 place;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv += place;'); };
    this.mesh = [sheet([[2.74, -5.67, 1.66, .34, true, 0, 1], [2.6, 5.735, .62, .3, false, .68, 1]]), sheet([[2.75, -2.875, 1, .2, true, 0, 1]])].map(g => { g.setAttribute('place', new THREE.InstancedBufferAttribute(new Float32Array(room * 2), 2)); const o = new THREE.InstancedMesh(g, m, room); o.frustumCulled = false; o.count = 0; this.group.add(o); return o; });
  }
  /** Writes a route into the picture, unless it is there already. `live` are the routes still on the road, whose places are kept. */
  show(r: number, live: Set<number>) {
    if (this.slot.includes(r)) return; const k = this.slot.findIndex(q => q < 0 || !live.has(q)); if (k < 0) return; this.slot[k] = r; const [ref, , , zh, en] = this.routes[r], x = this.x, X = k % COLS * W, Y = Math.floor(k / COLS) * H; x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip(); x.fillStyle = '#050607'; x.fillRect(X, Y, W, H); x.fillStyle = '#ffb52e'; x.textBaseline = 'middle';
    x.textAlign = 'center'; x.font = `700 60px ${FONT}`; x.fillText(ref, X + W * .84, Y + H * .53, W * .29); x.textAlign = 'left'; x.font = `600 40px ${FONT}`; if (zh) x.fillText(zh, X + 10, Y + (en ? 26 : 42), W * .64); x.font = `500 ${zh ? 20 : 34}px ${FONT}`; if (en) x.fillText(en, X + 10, Y + (zh ? 63 : 42), W * .64); x.restore(); this.map.needsUpdate = true;
  }
  begin() { this.n = [0, 0]; }
  put(r: number, mini: boolean, at: THREE.Matrix4) { const k = this.slot.indexOf(r), o = this.mesh[+mini]; if (k < 0 || this.n[+mini] >= o.instanceMatrix.count) return; const j = this.n[+mini]++; o.setMatrixAt(j, at); (o.geometry.attributes.place as THREE.InstancedBufferAttribute).setXY(j, k % COLS / COLS, 1 - (Math.floor(k / COLS) + 1) / ROWS); }
  end() { this.mesh.forEach((o, i) => { o.count = this.n[i]; if (o.count) { o.instanceMatrix.needsUpdate = true; o.geometry.attributes.place.needsUpdate = true; } }); }
}

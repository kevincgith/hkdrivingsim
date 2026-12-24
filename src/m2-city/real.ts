/** Lands Department buildings with photo textures, streamed one 500 m square at a time. Where none are loaded, the plain shapes stay. */
import * as THREE from 'three'; import { TILE } from '../config/areas';
export interface Index { unit: number; cover: number[][]; tiles: Record<string, number> }
/** The photos already hold real shade, so their dark parts are lifted; bright parts stay as they are. */
const LIFT = (m: THREE.MeshLambertMaterial) => { const up = (v: string) => `${v} = pow( ${v}, vec3( .74 ) );`; m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>\n${up('diffuseColor.rgb')}`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance = emissive * ${'pow( texture2D( emissiveMap, vEmissiveMapUv ).rgb, vec3( .74 ) )'};`); }; return m; };
export class Real {
  group = new THREE.Group(); index: Index | null = null; loaded = new Map<string, THREE.Group>(); private wait = new Set<string>(); private failed = new Set<string>(); private x = 1e9; private z = 1e9;
  private workers: Worker[] = []; private asks = new Map<number, [(t: THREE.Texture) => void, (e: Error) => void]>(); private n = 0;
  /** `bc` says whether the graphics card reads BC1 pictures. Without it, sheets are loaded at half size to save memory. */
  constructor(private base: string, private aniso: number, private bc: boolean, private changed: (key: string) => void, private go: () => boolean = () => true) { fetch(`${base}b/index.json`).then(r => (r.ok ? r.json() : null)).then(i => { this.index = i; this.update(this.x, this.z); }).catch(() => {}); }
  /** Devices without compressed pictures (iPhones) get smaller ones, and smaller still in squares with many, to stay near 120 MB. */
  private picture(url: string, many: boolean): Promise<THREE.Texture> { const S = many ? 512 : 1024;
    if (!this.bc) return fetch(url).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.blob(); }).then(b => createImageBitmap(b, { colorSpaceConversion: 'none', resizeWidth: S, resizeHeight: S, resizeQuality: 'medium' })).then(b => { const t = new THREE.Texture(b); t.onUpdate = () => b.close(); return t; });
    if (!this.workers.length) for (let k = 0; k < Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 4) - 2)); k++) { const w = new Worker(new URL('./pictures.worker.ts', import.meta.url), { type: 'module' }); this.workers.push(w); w.onmessage = e => { const a = this.asks.get(e.data.id)!; this.asks.delete(e.data.id); if (e.data.error) return a[1](new Error(e.data.error)); const m = e.data.mips, t = new THREE.CompressedTexture(m, m[0].width, m[0].height, THREE.RGB_S3TC_DXT1_Format); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; a[0](t); }; }
    return new Promise((ok, no) => { this.asks.set(++this.n, [ok, no]); this.workers[this.n % this.workers.length].postMessage({ id: this.n, url }); });
  }
  /** Squares being fetched, plus those still to come. */
  get busy() { return this.wait.size + (this.index ? Object.keys(this.index.tiles).filter(k => !this.loaded.has(k) && !this.failed.has(k) && !this.wait.has(k) && this.dist(k) < 420).length : 0); }
  private dist(k: string) { const [a, b] = k.split('_').map(Number); return Math.hypot(Math.max(a * TILE - this.x, 0, this.x - (a + 1) * TILE), Math.max(b * TILE - this.z, 0, this.z - (b + 1) * TILE)); }
  update(x: number, z: number) {
    this.x = x; this.z = z; if (!this.index) return;
    for (const [k, g] of this.loaded) if (this.dist(k) > 650) { this.loaded.delete(k); this.group.remove(g); g.traverse(o => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } }); this.changed(k); }
    if (this.wait.size || !this.go()) return; const k = Object.keys(this.index.tiles).filter(k => !this.loaded.has(k) && !this.failed.has(k) && this.dist(k) < 420).sort((a, b) => this.dist(a) - this.dist(b))[0]; if (!k) return;
    this.wait.add(k); this.load(k).catch(e => { this.failed.add(k); console.error(`Buildings ${k}: ${e}`); }).finally(() => { this.wait.delete(k); this.update(this.x, this.z); });
  }
  private async load(k: string) {
    const n = this.index!.tiles[k], ok = (r: Response) => { if (!r.ok) throw new Error(String(r.status)); return r; }, [b, ...pics] = await Promise.all([fetch(`${this.base}b/${k}.bin`).then(r => new Response(ok(r).body!.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), ...Array.from({ length: n }, (_, i) => this.picture(`${this.base}b/${k}_${i}.webp`, n > 10))]) as [ArrayBuffer, ...THREE.Texture[]];
    const head = new Int32Array(b, 0, 1 + n * 2), g = new THREE.Group(), [tx, tz] = k.split('_').map(Number); let o = head.byteLength;
    for (let i = 0; i < n; i++) {
      const nv = head[1 + i * 2], ni = head[2 + i * 2], t = pics[i]; t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = this.aniso; t.needsUpdate = true;
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(new Int16Array(b, o, nv * 4), 4)); o += nv * 8; G.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(b, o, nv * 4), 4, true)); o += nv * 4; G.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(b, o, nv * 2), 2, true)); o += nv * 4; G.setIndex(new THREE.BufferAttribute(new Uint32Array(b, o, ni), 1)); o += ni * 4; G.computeBoundingSphere();
      // The photos already hold daylight and shade, so they are lit more evenly than the drawn city.
      const m = new THREE.Mesh(G, LIFT(new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide, emissiveMap: t, emissive: 0x6a6a6a }))); m.castShadow = m.receiveShadow = true; g.add(m);
    }
    g.position.set(tx * TILE, 0, tz * TILE); g.scale.setScalar(this.index!.unit); g.updateMatrixWorld(true); this.group.add(g); this.loaded.set(k, g); this.changed(k);
  }
}

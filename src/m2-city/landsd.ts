/**
 * Lands Department 3D tiles. Used only when the local server holds LANDSD_KEY (see vite.config.ts); the key never reaches the browser.
 * Written to the published format but NOT tested, because no key was available when this was built.
 */
import * as THREE from 'three';
import { TilesRenderer } from '3d-tiles-renderer/three';
import { toLonLat } from '../config/geo';
const A = 6378137, E2 = 6.69437999014e-3, R = Math.PI / 180;
const ecef = (lon: number, lat: number, h: number) => { const n = A / Math.sqrt(1 - E2 * Math.sin(lat * R) ** 2); return new THREE.Vector3((n + h) * Math.cos(lat * R) * Math.cos(lon * R), (n + h) * Math.cos(lat * R) * Math.sin(lon * R), (n * (1 - E2) + h) * Math.sin(lat * R)); };
/** Matrix that puts earth-centred coordinates into local metres, exact at (x, z). */
export function earthToLocal(x: number, z: number, geoid = 0) { const o = ecef(...toLonLat(x, z), geoid), ex = ecef(...toLonLat(x + 100, z), geoid).sub(o).normalize(), up = ecef(...toLonLat(x, z), geoid + 100).sub(o).normalize(), sz = new THREE.Vector3().crossVectors(ex, up).normalize(); return new THREE.Matrix4().makeBasis(ex, up, sz).setPosition(o).invert().premultiply(new THREE.Matrix4().makeTranslation(x, 0, z)); }
export class LandsTiles {
  group = new THREE.Group(); private sets: TilesRenderer[]; private ax = 1e9; private az = 1e9;
  constructor(private cam: THREE.Camera, private gl: THREE.WebGLRenderer) { this.sets = ['building', 'infrastructure'].map(k => { const t = new TilesRenderer(`/landsd/${k}/tileset.json`); t.errorTarget = 24; t.setCamera(cam); this.group.add(t.group); return t; }); }
  update(x: number, z: number) { if (Math.hypot(x - this.ax, z - this.az) > 800) { this.ax = x; this.az = z; const m = earthToLocal(x, z); for (const t of this.sets) { m.decompose(t.group.position, t.group.quaternion, t.group.scale); t.group.updateMatrixWorld(true); } } for (const t of this.sets) { t.setResolutionFromRenderer(this.cam, this.gl); t.update(); } }
}

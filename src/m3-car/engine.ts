import { sky } from '../m2-city/textures';
import * as THREE from 'three';
import type { RoadMap } from '../m1-data/graph';
import { City } from '../m2-city/city';
import { Car, type Input } from './car';
import { Mirrors } from './mirrors';
export type View = 'driver' | 'chase' | 'bird';
/** Owns the canvas, the scene and the frame loop. */
export class Engine {
  gl: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(62, 1, .3, 2600); car: Car; city: City; mirrors: Mirrors; body: THREE.Group; view: View = 'chase'; bird = { x: 0, z: 0, y: 0, r: 120, h: 0, sx: 0, sy: 0 };
  input: () => Input = () => ({ gas: 0, brake: 0, steer: 0 }); onFrame: ((dt: number) => void)[] = []; drive = true; asleep = false; fps = 60; paused = false; frames: number[] = [];
  private sun = new THREE.DirectionalLight(0xfff0d8, 2.7); private lit = { x: 1e9, z: 1e9, v: -1 };
  /** The city does not move, so its shadows are redrawn only when the car has gone some way or new squares arrive. */
  private shade() { const c = this.view === 'bird' ? this.bird : this.car, v = this.city.version; if (Math.hypot(c.x - this.lit.x, c.z - this.lit.z) < 30 && v === this.lit.v) return; this.lit = { x: c.x, z: c.z, v }; this.sun.target.position.set(c.x, c.y, c.z); this.sun.position.set(c.x - 210, c.y + 380, c.z + 230); this.gl.shadowMap.needsUpdate = true; }
  private last = 0; private ratio: number; private slow = 0; shifted = false; private chase = new THREE.Vector3(); private wheel: THREE.Object3D; lands: any;
  constructor(canvas: HTMLCanvasElement, public map: RoadMap, base: string) {
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); this.ratio = Math.min(devicePixelRatio, 1.75); this.scene.background = sky('#d3dfe6'); this.scene.fog = new THREE.Fog(0xd3dfe6, 260, 1250); this.gl.shadowMap.enabled = true; this.gl.shadowMap.autoUpdate = false;
    this.scene.add(new THREE.HemisphereLight(0xdfeaf5, 0x9a9484, 2)); const sun = this.sun; sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = .25; sun.shadow.bias = -.0004; const S = sun.shadow.camera; S.left = S.bottom = -190; S.right = S.top = 190; S.near = 1; S.far = 900; this.scene.add(sun, sun.target);
    this.city = new City(base, map.tiles, Math.min(8, this.gl.capabilities.getMaxAnisotropy())); this.scene.add(this.city.group); this.car = new Car(map); this.mirrors = new Mirrors(id => document.querySelector(`[data-mirror=${id}]`)); const b = makeCar(); this.body = b.group; this.wheel = b.wheel; this.scene.add(this.body);
    this.cam.layers.enable(1); addEventListener('resize', () => this.size()); this.size();
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) fetch('/landsd/status').then(r => (r.ok ? r.json() : null)).then(async s => { if (!s?.key) return; const { LandsTiles } = await import('../m2-city/landsd'); this.lands = new LandsTiles(this.cam, this.gl); this.scene.add(this.lands.group); }).catch(() => {});
  }
  size() { const c = this.gl.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight; this.gl.setPixelRatio(this.ratio); this.gl.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w < h ? 74 : 62; this.cam.updateProjectionMatrix(); }
  start() { const f = (t: number) => { requestAnimationFrame(f); const dt = Math.min(.1, (t - this.last) / 1000 || .016); this.last = t; if (document.hidden || this.asleep) return; this.step(dt); }; requestAnimationFrame(f); }
  step(dt: number) {
    if (this.drive && !this.paused) this.car.update(dt, this.input()); for (const f of this.onFrame) f(dt);
    const { car, cam } = this; this.place(dt); this.city.group.userData.bird = this.view === 'bird'; this.city.showBuildings = !this.lands && this.view !== 'bird'; this.city.update(this.view === 'bird' ? this.bird.x : car.x, this.view === 'bird' ? this.bird.z : car.z); this.lands?.update(car.x, car.z); this.shade();
    if (this.mirrors.enabled && this.view !== 'bird') this.mirrors.shoot(this.gl, this.scene, car, this.body); this.gl.render(this.scene, cam); if (this.mirrors.enabled && this.view !== 'bird') this.mirrors.draw(this.gl);
    this.fps += (1 / Math.max(dt, .001) - this.fps) * .05; this.frames.push(dt); if (this.frames.length > 600) this.frames.shift();
    this.slow = dt > .026 ? this.slow + 1 : Math.max(0, this.slow - .5); if (this.slow > 60 && this.ratio > .8) { this.ratio = Math.max(.8, this.ratio * .8); this.slow = 0; this.size(); }
  }
  private place(dt: number) {
    const { car, cam } = this; this.body.position.set(car.x, car.y, car.z); this.body.rotation.set(car.pitch, -car.h, 0, 'YXZ'); this.body.visible = this.view !== 'bird'; this.body.children.forEach(c => { c.visible = this.view === 'driver' ? c.userData.inside : !c.userData.only; }); this.wheel.rotation.z = -car.steer * 5;
    const cv = this.gl.domElement; if (this.view === 'bird') { const b = this.bird; cam.up.set(0, 1, 0); cam.position.set(b.x - Math.sin(b.h) * b.r * .6, b.y + b.r * 1.5, b.z + Math.cos(b.h) * b.r * .6); cam.lookAt(b.x, b.y, b.z); if (!this.shifted) { this.shifted = true; cam.setViewOffset(cv.clientWidth, cv.clientHeight, b.sx, b.sy, cv.clientWidth, cv.clientHeight); } return; } if (this.shifted) { this.shifted = false; cam.clearViewOffset(); }
    const rx = -car.fz, rz = car.fx, cp = Math.cos(car.pitch), sp = Math.sin(car.pitch);
    if (this.view === 'driver') { cam.position.set(car.x + rx * .36 - car.fx * .1, car.y + 1.36, car.z + rz * .36 - car.fz * .1); cam.lookAt(cam.position.x + car.fx * cp * 20, cam.position.y + sp * 20 - .5, cam.position.z + car.fz * cp * 20); }
    else { this.chase.set(car.x - car.fx * 7.5, car.y + 3.3 - sp * 7.5, car.z - car.fz * 7.5); if (cam.position.distanceTo(this.chase) > 30) cam.position.copy(this.chase); else cam.position.lerp(this.chase, Math.min(1, dt * 7)); cam.lookAt(car.x + car.fx * 6, car.y + 1.3 + sp * 6, car.z + car.fz * 6); }
  }
}
function makeCar() {
  const group = new THREE.Group(), under = new THREE.Mesh(new THREE.PlaneGeometry(2, 4.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .28, depthWrite: false })); under.position.y = .05; group.add(under); const m = (c: number) => new THREE.MeshLambertMaterial({ color: c }), blue = m(0x1f5fae), dark = m(0x1c2229), box = (w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material, inside = false, only = false) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); o.position.set(x, y, z); o.userData = { inside, only }; group.add(o); return o; };
  box(1.72, .55, 4.1, 0, .62, 0, blue); box(1.5, .5, 2.1, 0, 1.13, .25, dark); box(1.42, .06, 1.9, 0, 1.4, .25, blue); for (const x of [-.6, .6]) { box(.34, .14, .06, x, .68, -2.06, m(0xfff6d8)); box(.34, .14, .06, x, .68, 2.06, m(0xc8281e)); }
  for (const x of [-.8, .8]) for (const z of [-1.3, 1.3]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .22, 14).rotateZ(Math.PI / 2), dark); w.position.set(x, .32, z); w.userData = { inside: false }; group.add(w); }
  box(1.62, .1, 1.15, 0, .74, -1.5, blue, true, true); box(1.76, .14, .5, 0, .72, -.8, dark, true, true); const wheel = new THREE.Group(), rim = new THREE.Mesh(new THREE.TorusGeometry(.18, .018, 8, 28), dark), sp = new THREE.Mesh(new THREE.BoxGeometry(.34, .035, .02), dark); wheel.add(rim, sp); const hold = new THREE.Group(); hold.position.set(.36, .76, -.72); hold.rotation.x = -.35; hold.add(wheel); hold.userData = { inside: true, only: true }; group.add(hold); return { group, wheel };
}

import { sky } from '../m2-city/textures';
import * as THREE from 'three';
import { Heights } from '../m1-data/height';
import { People } from './people';
import { Traffic } from './traffic';
import { makeCar } from './body';
import type { RoadMap } from '../m1-data/graph';
import { City } from '../m2-city/city';
import { Car, type Input } from './car';
import { Mirrors } from './mirrors';
export type View = 'driver' | 'chase' | 'bird';
/** Owns the canvas, the scene and the frame loop. */
/** Most pixels drawn in a frame. Large windows on sharp screens would otherwise ask for more than a laptop can draw smoothly. */
const MAXPX = 3.2e6;
export class Engine {
  gl: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(62, 1, .3, 2600); car: Car; city: City; mirrors: Mirrors; body: THREE.Group; view: View = 'chase'; bird = { x: 0, z: 0, y: 0, r: 120, h: 0, sx: 0, sy: 0 };
  input: () => Input = () => ({ gas: 0, brake: 0, steer: 0 }); onFrame: ((dt: number) => void)[] = []; drive = true; asleep = false; fps = 60; paused = false; frames: number[] = [];
  private sun = new THREE.DirectionalLight(0xffecd0, 3.4); private lit = { x: 1e9, z: 1e9, v: -1, t: 0 };
  /** The city does not move, so its shadows are redrawn only when the car has gone some way or new squares arrive. */
  private shade() { const c = this.view === 'bird' ? this.bird : this.car, v = this.city.version; const far = Math.hypot(c.x - this.lit.x, c.z - this.lit.z); if (far < 30 && (v === this.lit.v || this.clock - this.lit.t < .7)) return; this.lit = { x: c.x, z: c.z, v, t: this.clock }; this.sun.target.position.set(c.x, c.y, c.z); this.sun.position.set(c.x - 210, c.y + 380, c.z + 230); this.gl.shadowMap.needsUpdate = true; }
  private last = 0; private ratio: number; private slow = 0; shifted = false; private chase = new THREE.Vector3(); private wheel: THREE.Object3D; lands: any;
  traffic: Traffic; people: People; private level: Heights; private lift = 0; private clock = 0;
  constructor(canvas: HTMLCanvasElement, public map: RoadMap, base: string) {
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); this.ratio = Math.min(devicePixelRatio, 1.75); this.scene.background = sky('#cfdde8'); this.scene.fog = new THREE.Fog(0xcfdde8, 320, 1250); this.gl.shadowMap.enabled = true; this.gl.shadowMap.autoUpdate = false;
    this.scene.add(new THREE.HemisphereLight(0xe6eefa, 0xa29a8e, 2.35)); const sun = this.sun; sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = .25; sun.shadow.bias = -.0004; const S = sun.shadow.camera; S.left = S.bottom = -190; S.right = S.top = 190; S.near = 1; S.far = 900; this.scene.add(sun, sun.target);
    this.city = new City(base, map.tiles, Math.min(8, this.gl.capabilities.getMaxAnisotropy()), this.gl.extensions.has('WEBGL_compressed_texture_s3tc') && this.gl.extensions.has('WEBGL_compressed_texture_s3tc_srgb'), t => this.gl.initTexture(t)); this.scene.add(this.city.group); this.car = new Car(map); this.level = new Heights(map); this.traffic = new Traffic(map, this.level, d => this.city.red(map, d), this.scene.background as THREE.Texture); this.scene.add(this.traffic.group); fetch(base + 's/trams.json').then(r => (r.ok ? r.json() : [])).then(t => this.traffic.rails(t)).catch(() => {}); fetch(base + 'b/pillars.json').then(r => (r.ok ? r.json() : [])).then(l => this.traffic.pillars(l)).catch(() => {}); this.people = new People(this.level, map); this.scene.add(this.people.group); this.city.onBays = (b, f) => { this.traffic.bays(b); this.people.paths(f); }; this.mirrors = new Mirrors(id => document.querySelector(`[data-mirror=${id}]`)); const b = makeCar(); this.body = b.group; this.wheel = b.wheel; this.scene.add(this.body);
    this.cam.layers.enable(1); addEventListener('resize', () => this.size()); this.size();
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) fetch('/landsd/status').then(r => (r.ok ? r.json() : null)).then(async s => { if (!s?.key) return; const { LandsTiles } = await import('../m2-city/landsd'); this.lands = new LandsTiles(this.cam, this.gl); this.scene.add(this.lands.group); }).catch(() => {});
  }
  /** Sharpness of the picture. Auto starts sharp and eases off when frames come late. */
  private pic: 'auto' | 'low' | 'high' = 'auto'; quality(q: 'auto' | 'low' | 'high') { this.pic = q; this.ratio = q === 'low' ? .8 : Math.min(devicePixelRatio, q === 'high' ? 2 : 1.75); this.slow = 0; this.size(); }
  /** One picture without moving time on, for changes made while the game is paused. */
  still() { if (this.view !== 'bird' && this.city.has(this.car.x, this.car.z)) { this.traffic.update(0, this.car); this.people.update(0, this.car.x, this.car.z, this.cam); } this.gl.render(this.scene, this.cam); }
  size() { const c = this.gl.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight; this.gl.setPixelRatio(Math.min(this.ratio, Math.max(1, Math.sqrt(MAXPX * (this.pic === 'high' ? 2 : 1) / (w * h))))); this.gl.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w < h ? 74 : 62; this.cam.updateProjectionMatrix(); }
  start() { const f = (t: number) => { requestAnimationFrame(f); const dt = Math.min(.1, (t - this.last) / 1000 || .016); this.last = t; if (document.hidden || this.asleep) return; this.step(dt); }; requestAnimationFrame(f); }
  step(dt: number) {
    if (this.drive && !this.paused) this.traffic.drive(this.car, dt, this.input()); const there = this.city.has(this.car.x, this.car.z); this.traffic.group.visible = this.people.group.visible = there && this.view !== 'bird'; if (!this.paused && this.view !== 'bird' && there) { this.traffic.update(dt, this.car); this.people.update(dt, this.car.x, this.car.z, this.cam); } for (const f of this.onFrame) f(dt);
    const { car, cam } = this; this.place(dt); this.city.tick(this.clock += dt); this.city.group.userData.bird = this.view === 'bird'; this.city.showBuildings = !this.lands && this.view !== 'bird'; this.city.update(this.view === 'bird' ? this.bird.x : car.x, this.view === 'bird' ? this.bird.z : car.z, false, car.y); this.lands?.update(car.x, car.z); this.shade();
    if (this.mirrors.enabled && this.view !== 'bird') this.mirrors.shoot(this.gl, this.scene, car, this.body); this.gl.render(this.scene, cam); if (this.mirrors.enabled && this.view !== 'bird') this.mirrors.draw(this.gl);
    this.fps += (1 / Math.max(dt, .001) - this.fps) * .05; this.frames.push(dt); if (this.frames.length > 600) this.frames.shift();
    this.slow = dt > .026 ? this.slow + 1 : Math.max(0, this.slow - .5); if (this.slow > 60 && this.ratio > .8 && this.pic === 'auto') { this.ratio = Math.max(.8, this.ratio * .8); this.slow = 0; this.size(); }
  }
  private place(dt: number) {
    const { car, cam } = this, st = car.map.edges[car.edge]?.st, g = st === 0 ? this.level.at(car.x, car.z) - car.y : 0; this.lift += ((isNaN(g) ? 0 : g) - this.lift) * Math.min(1, dt * 12); const Y = car.y + this.lift; this.body.position.set(car.x, Y, car.z); this.body.rotation.set(car.pitch, -car.h, 0, 'YXZ'); this.body.visible = this.view !== 'bird'; this.body.children.forEach(c => { c.visible = this.view === 'driver' ? c.userData.inside : !c.userData.only; }); this.wheel.rotation.z = -car.steer * 5;
    const cv = this.gl.domElement; if (this.view === 'bird') { const b = this.bird; cam.up.set(0, 1, 0); cam.position.set(b.x - Math.sin(b.h) * b.r * .6, b.y + b.r * 1.5, b.z + Math.cos(b.h) * b.r * .6); cam.lookAt(b.x, b.y, b.z); if (!this.shifted) { this.shifted = true; cam.setViewOffset(cv.clientWidth, cv.clientHeight, b.sx, b.sy, cv.clientWidth, cv.clientHeight); } return; } if (this.shifted) { this.shifted = false; cam.clearViewOffset(); }
    const rx = -car.fz, rz = car.fx, cp = Math.cos(car.pitch), sp = Math.sin(car.pitch);
    if (this.view === 'driver') { cam.position.set(car.x + rx * .36 - car.fx * .1, Y + 1.36, car.z + rz * .36 - car.fz * .1); cam.lookAt(cam.position.x + car.fx * cp * 20, cam.position.y + sp * 20 - .5, cam.position.z + car.fz * cp * 20); }
    else { this.chase.set(car.x - car.fx * 7.5, Y + 3.3 - sp * 7.5, car.z - car.fz * 7.5); if (cam.position.distanceTo(this.chase) > 30) cam.position.copy(this.chase); else cam.position.lerp(this.chase, Math.min(1, dt * 7)); cam.lookAt(car.x + car.fx * 6, Y + 1.3 + sp * 6, car.z + car.fz * 6); }
    this.city.clear.value = this.view === 'chase' ? 6 : 0;
    this.traffic.hideNear(this.view === 'chase' ? cam.position : null, car);
  }
}

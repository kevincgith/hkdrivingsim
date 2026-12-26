import { Weather } from '../m2-city/hour'; import { bridges } from '../m2-city/bridges';
import { sky } from '../m2-city/textures';
import * as THREE from 'three';
import { Heights } from '../m1-data/height';
import { People } from './people';
import { Traffic } from './traffic';
import { makeCar, MID, type CarModel } from './body';
import { Sound } from './sound';
import type { RoadMap } from '../m1-data/graph';
import { City } from '../m2-city/city';
import { Car, type Input } from './car';
import { Mirrors } from './mirrors';
import type { Touch } from './solid'; import { Wreck } from './wreck';
export type View = 'driver' | 'chase' | 'bird';
/** Owns the canvas, the scene and the frame loop. */
/** Most pixels drawn in a frame. Large windows on sharp screens would otherwise ask for more than a laptop can draw smoothly. */
const MAXPX = 3.2e6;
export class Engine {
  gl: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(62, 1, .3, 14000); car: Car; city: City; mirrors: Mirrors; body: THREE.Group; view: View = 'chase'; bird = { x: 0, z: 0, y: 0, r: 120, h: 0, sx: 0, sy: 0 };
  input: () => Input = () => ({ gas: 0, brake: 0, steer: 0 }); onFrame: ((dt: number) => void)[] = []; drive = true; asleep = false; fps = 60; paused = false; frames: number[] = [];
  private sun = new THREE.DirectionalLight(0xffeedc, 4.75); private lit = { x: 1e9, z: 1e9, v: -1, t: 0 };
  /** The city does not move, so its shadows are redrawn only when the car has gone some way or new squares arrive. */
  private shade() { const c = this.view === 'bird' ? this.bird : this.car, v = this.city.version; const far = Math.hypot(c.x - this.lit.x, c.z - this.lit.z); if (far < 30 && (v === this.lit.v || this.clock - this.lit.t < .7)) return; this.lit = { x: c.x, z: c.z, v, t: this.clock }; this.sun.target.position.set(c.x, c.y, c.z); this.sun.position.set(c.x - 230, c.y + 350, c.z + 230); this.gl.shadowMap.needsUpdate = true; }
  /** Time of day and rain. */ weather!: Weather;
  private last = 0; private ratio: number; private slow = 0; shifted = false; private chase = new THREE.Vector3(); private model: CarModel; sound = new Sound(); private rolled = 0; /** Following camera: direction, distance, slope, extra field of view, and the car's smoothed pull. */ private eye = { h: 0, d: 6.4, p: 0, f: 0, a: 0, v: 0, y: NaN, x: 1e9, z: 0 }; lands: any;
  traffic: Traffic; people: People; private level: Heights; private lift = 0; private clock = 0;
  constructor(canvas: HTMLCanvasElement, public map: RoadMap, base: string) {
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); this.ratio = Math.min(devicePixelRatio, 1.75); this.scene.background = sky('#cfdde8'); this.scene.fog = new THREE.Fog(0xcfdde8, 60, 3600); this.gl.toneMapping = THREE.CustomToneMapping; this.gl.shadowMap.enabled = true; this.gl.shadowMap.autoUpdate = false;
    this.scene.add(new THREE.HemisphereLight(0xd2dae4, 0x968d80, 2.15)); const sun = this.sun; sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = .25; sun.shadow.bias = -.0004; const S = sun.shadow.camera; S.left = S.bottom = -190; S.right = S.top = 190; S.near = 1; S.far = 900; this.scene.add(sun, sun.target);
    // Shapes and pictures live only on the graphics card, so if the card is reset the page has to load them again.
    this.gl.domElement.addEventListener('webglcontextrestored', () => location.reload());
    this.city = new City(base, map.tiles, Math.min(8, this.gl.capabilities.getMaxAnisotropy()), this.gl.extensions.has('WEBGL_compressed_texture_s3tc') && this.gl.extensions.has('WEBGL_compressed_texture_s3tc_srgb'), t => this.gl.initTexture(t)); this.scene.add(this.city.group, bridges(map)); this.car = new Car(map); this.level = new Heights(map); this.car.world = { ground: (x, z, y) => this.city.surface(x, z, y, this.level), hit: (x, z, h, y) => this.city.solids.hit(x, z, h, y), smash: (t, vx, vz, into) => this.smash(t, vx, vz, into) }; this.scene.add(this.wreck.group); this.traffic = new Traffic(map, this.level, d => this.city.red(map, d), this.scene.background as THREE.Texture); this.traffic.wall = (x, z, y) => !!this.city.solids.block(x, z, y + .5, .15); this.traffic.onCrash = (x, y, z, hard, driver) => { const { car } = this; this.ring(Math.min(1, hard / 13), .8); this.jolt = Math.max(this.jolt, Math.min(1, hard / 12)); if (hard > 3) this.wreck.sparks(x, y, z, car.v * car.fx * .3, car.v * car.fz * .3, Math.min(40, hard * 3)); if (hard > 5) this.wreck.sparks(x, y + .2, z, car.v * car.fx * .5, car.v * car.fz * .5, Math.min(60, hard * 4), true); if (driver && hard > 1.2 && this.clock > this.honk) this.honk = this.clock + .7; }; this.scene.add(this.traffic.group); fetch(base + 's/trams.json').then(r => (r.ok ? r.json() : [])).then(t => this.traffic.rails(t)).catch(() => {}); fetch(base + 's/routes.bin').then(r => (r.ok ? new Response(r.body!.pipeThrough(new DecompressionStream('gzip'))).json() : null)).then(d => d && this.traffic.lines(d)).catch(() => {}); fetch(base + 's/taxis.json').then(r => (r.ok ? r.json() : [])).then(l => { this.traffic.cabs = new Float32Array(l); }).catch(() => {}); fetch(base + 'b/pillars.json').then(r => (r.ok ? r.json() : [])).then(l => this.traffic.pillars(l)).catch(() => {}); this.people = new People(this.level, map, base, (x, z, y) => this.city.surface(x, z, y, this.level), (x, z, y) => this.city.solids.block(x, z, y, .2), { hit: hard => { this.jolt = Math.max(this.jolt, Math.min(.6, hard / 26)); }, over: n => { this.jolt = Math.max(this.jolt, Math.min(.5, .15 + n * .06)); } }); this.scene.add(this.people.group); this.city.onBays = (b, f) => { this.traffic.bays(b, this.car); this.people.paths(f); }; this.mirrors = new Mirrors(id => document.querySelector(`[data-mirror=${id}]`)); this.model = makeCar(this.scene.background as THREE.Texture); this.model.reflect(this.mirrors.list[1].rt.texture, this.mirrors.list[2].rt.texture); this.body = this.model.group; this.scene.add(this.body);
    this.drag(); this.weather = new Weather(this.scene, this.city); this.cam.layers.enable(1); addEventListener('resize', () => this.size()); this.size();
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) fetch('/landsd/status').then(r => (r.ok ? r.json() : null)).then(async s => { if (!s?.key) return; const { LandsTiles } = await import('../m2-city/landsd'); this.lands = new LandsTiles(this.cam, this.gl); this.scene.add(this.lands.group); }).catch(() => {});
  }
  /** Pieces of what the car has knocked over. */ wreck = new Wreck((x, z, y) => this.city.surface(x, z, y, this.level), () => { this.city.version++; }, h => this.ring(Math.min(.35, h / 25), .2), (x, z, y) => this.city.solids.block(x, z, y)); private rang: [number, number] | null = null; private jolt = 0; private calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  /** When the driver who was hit sounds the horn. */ private honk = -1; private mended = 0; private fume = 0; private fumes = 0;
  /** Shows new damage, and lets a battered car smoke for a moment, sliding tyres leave rubber and hits on walls raise dust. */
  private batter(dt: number) {
    const { car, wreck } = this; if (car.mended !== this.mended) { this.mended = car.mended; this.fumes = 0; this.model.dents.clear(); wreck.track(0, 0, 0, 0, 0, 0, 0); wreck.track(1, 0, 0, 0, 0, 0, 0); } const rx = -car.fz, rz = car.fx, at = (x: number, f: number): [number, number] => [car.x + rx * x + car.fx * f, car.z + rz * x + car.fz * f];
    for (const m of car.marks) { if (m.hard > 6 && car.wear > .65) this.fumes = 5; this.model.dents.add(m, .6 - MID); const [x, z] = at(m.x, m.f); if (m.hard > 4) for (let k = 0; k < 4; k++) wreck.puff(x, car.y + .5 + Math.random() * .4, z, (Math.random() - .5) * 2, .5 + Math.random(), (Math.random() - .5) * 2, .5, .62, .3, .8 + Math.random() * .6); if (m.hard > 6) wreck.sparks(x, car.y + .8, z, car.v * car.fx * .4, car.v * car.fz * .4, m.hard * 2.5, true); } car.marks.length = 0;
    // A battered car gives off a few pale wisps after a hard hit, then stops. Never at speed, where they would blow into the view.
    this.fumes -= dt; if (this.fumes > 0 && Math.abs(car.v) < 5 && (this.fume -= dt) < 0 && this.view !== 'driver') { this.fume = .3; const [x, z] = at((Math.random() - .5) * .7, 1.35); wreck.puff(x, car.y + .98, z, car.fx * car.v, .7 + Math.random() * .3, car.fz * car.v, .35, .85, .22 * Math.min(1, this.fumes / 3), 1.3); }
    const v = Math.abs(car.v), dark = v < 2 ? 0 : Math.max(car.slip > 1.02 ? Math.min(.6, .2 + (car.slip - 1) * .5) : 0, car.brake > .92 && v > 5 && !car.reversing ? .3 : 0); for (const s of [0, 1]) { const [x, z] = at(s ? .76 : -.76, -1.3); wreck.track(s, x, z, car.y, rx, rz, dark); if (dark > .45 && Math.random() < dt * 14) wreck.puff(x, car.y + .15, z, car.fx * car.v * .2, .5, car.fz * car.v * .2, .4, .8, .12, .8); }
  }
  private ring(hard: number, heavy: number) { if (!this.rang || hard > this.rang[0]) this.rang = [hard, heavy]; }
  private smash(t: Touch, vx: number, vz: number, into: number) { const T = t.thing!, b = this.city.take(T.set, T.id, vx, vz), { car } = this; if (!b) return; this.wreck.add(b, car.x + t.x * .8 + car.fx * Math.sign(car.v || 1) * 1.2, car.z + t.z * .8 + car.fz * Math.sign(car.v || 1) * 1.2, vx, vz); const heavy = [.25, .6, .4, .9, .1, 1, .75, .3, .35][T.kind], hard = Math.min(1, .12 + into / 16); this.ring(hard, heavy); this.jolt = Math.min(1, this.jolt + hard * (.35 + heavy * .6)); }
  /** Sharpness of the picture. Auto starts sharp and eases off when frames come late. */
  private pic: 'auto' | 'low' | 'high' = 'auto'; quality(q: 'auto' | 'low' | 'high') { this.pic = q; this.ratio = q === 'low' ? .8 : Math.min(devicePixelRatio, q === 'high' ? 2 : 1.75); this.slow = 0; this.size(); }
  /** One picture without moving time on, for changes made while the game is paused. */
  still() { if (this.view !== 'bird' && this.city.has(this.car.x, this.car.z)) { this.traffic.update(0, this.car); this.people.update(0, this.car.x, this.car.z, this.cam, this.car); } this.gl.render(this.scene, this.cam); }
  /** Sharpness follows the speed of the machine, both ways: about a second of slow frames lowers it, a calm spell raises it a step. If a raise turns out too much, the next try waits twice as long. */
  private smooth = 0; private wait = 8; private tried = -1e9;
  private sharpen(dt: number) {
    if (this.pic !== 'auto') return; const top = Math.min(devicePixelRatio, 1.75), now = this.gl.getPixelRatio();
    this.slow = dt > .026 ? this.slow + 1 : Math.max(0, this.slow - .5); this.smooth = dt < .0185 ? this.smooth + dt : Math.max(0, this.smooth - dt * 3);
    if (this.slow > 60 && now > .8) { if (this.clock - this.tried < 10) this.wait = Math.min(240, this.wait * 2); this.ratio = Math.max(.8, now * .8); this.slow = this.smooth = 0; this.size(); }
    else if (this.smooth > this.wait && this.ratio < top) { this.ratio = Math.min(top, this.ratio * 1.12); this.smooth = 0; this.tried = this.clock; this.size(); }
  }
  size() { const c = this.gl.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight; this.gl.setPixelRatio(Math.min(this.ratio, Math.max(1, Math.sqrt(MAXPX * (this.pic === 'high' ? 2 : 1) / (w * h))))); this.gl.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w < h ? 74 : 62; this.cam.updateProjectionMatrix(); }
  start() { const f = (t: number) => { requestAnimationFrame(f); const dt = Math.min(.1, (t - this.last) / 1000 || .016); this.last = t; if (document.hidden || this.asleep) return; this.step(dt); }; requestAnimationFrame(f); }
  step(dt: number) {
    if (this.drive && !this.paused) this.traffic.drive(this.car, dt, this.input()); const there = this.city.has(this.car.x, this.car.z); this.traffic.group.visible = this.people.group.visible = there && this.view !== 'bird'; if (!this.paused && this.view !== 'bird' && there) { this.traffic.update(dt, this.car); this.people.update(dt, this.car.x, this.car.z, this.cam, this.car); } for (const f of this.onFrame) f(dt);
    const { car, cam } = this; this.place(dt); this.city.tick(this.clock += dt); const cave = this.city.dim(car.map.edges[car.edge]?.st === 2 && this.view !== 'bird', car.x, car.y, car.z, dt); this.sound.cave = cave; this.weather.update(dt, car, cave, this.weather.hour === 'day' || !this.traffic.group.visible ? [] : this.traffic.lamps()); this.city.group.userData.bird = this.view === 'bird'; this.city.showBuildings = !this.lands && this.view !== 'bird'; this.city.update(this.view === 'bird' ? this.bird.x : car.x, this.view === 'bird' ? this.bird.z : car.z, false, car.y); this.lands?.update(car.x, car.z); this.shade();
    if (this.mirrors.enabled && this.view !== 'bird') this.mirrors.shoot(this.gl, this.scene, car, this.body); this.gl.render(this.scene, cam); if (this.mirrors.enabled && this.view !== 'bird') this.mirrors.draw(this.gl);
    this.fps += (1 / Math.max(dt, .001) - this.fps) * .05; this.frames.push(dt); if (this.frames.length > 600) this.frames.shift();
    this.sharpen(dt);
  }
  /** Looking around by dragging: turned by `a`, tilted by `p` (above 0 is from higher up), and how long since the finger lifted. */ look = { a: 0, p: 0, held: false, t: 0 };
  private drag() {
    const cv = this.gl.domElement, L = this.look; let id = -1, x = 0, y = 0; cv.style.cursor = 'grab';
    cv.addEventListener('pointerdown', e => { if (id >= 0 || e.button || this.view === 'bird') return; id = e.pointerId; x = e.clientX; y = e.clientY; L.held = true; cv.style.cursor = 'grabbing'; try { cv.setPointerCapture(id); } catch { /* synthetic pointer */ } });
    cv.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const k = 3.6 / Math.min(900, Math.max(360, innerWidth)); L.a = Math.atan2(Math.sin(L.a + (e.clientX - x) * k), Math.cos(L.a + (e.clientX - x) * k)); L.p = Math.max(-.6, Math.min(1.1, L.p + (e.clientY - y) * k * .7)); x = e.clientX; y = e.clientY; });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) cv.addEventListener(t, e => { if (e.pointerId !== id) return; id = -1; L.held = false; L.t = 0; cv.style.cursor = 'grab'; });
  }
  /** Straight ahead again. */ ahead() { this.look.a = this.look.p = 0; }
  /** How far behind the car the camera may be, with walls in mind. */ private near = 6.6;
  private place(dt: number) {
    const { car, cam } = this, st = car.map.edges[car.edge]?.st, g = st === 0 ? (this.city.surface(car.x, car.z, car.y, this.level) ?? NaN) - car.y : 0; this.lift += ((isNaN(g) ? 0 : g) - this.lift) * Math.min(1, dt * 12); const Y = car.y + this.lift; this.body.position.set(car.x, Y, car.z); this.body.rotation.set(car.pitch, -car.h, 0, 'YXZ'); this.body.visible = this.view !== 'bird'; const inside = this.view === 'driver', live = this.paused ? 0 : dt, rpm = this.drive ? car.rpm : 1300 + (Math.abs(car.v) % 9) * 220; this.rolled += car.v * live;
    this.model.pose({ map: inside ? document.querySelector<HTMLCanvasElement>('#mini canvas') : null, mirrors: this.mirrors.enabled, steer: car.steer, rolled: this.rolled, roll: car.roll, dive: car.dive, heave: car.heave, brake: car.brake > .04, reverse: car.reversing, inside, kmh: Math.abs(car.v) * 3.6, rpm, gear: car.reversing ? 'R' : 'D' + car.gear }); if (live && this.view !== 'bird') this.sound.hear({ rpm, load: car.gas, speed: car.v, slip: car.slip, inside, thud: car.thud, clang: this.rang, horn: this.honk > 0 && this.clock > this.honk ? .8 : 0 }); this.rang = null; if (this.honk > 0 && this.clock > this.honk) this.honk = -1; if (live) this.batter(live); if (car.thud > 2.5) this.jolt = Math.max(this.jolt, Math.min(1, car.thud / 14)); car.thud = 0; if (live) this.wreck.update(live, car);
    const cv = this.gl.domElement; if (this.view === 'bird') { const b = this.bird; cam.up.set(0, 1, 0); cam.position.set(b.x - Math.sin(b.h) * b.r * .6, b.y + b.r * 1.5, b.z + Math.cos(b.h) * b.r * .6); cam.lookAt(b.x, b.y, b.z); if (!this.shifted) { this.shifted = true; cam.setViewOffset(cv.clientWidth, cv.clientHeight, b.sx, b.sy, cv.clientWidth, cv.clientHeight); } return; } if (this.shifted) { this.shifted = false; cam.clearViewOffset(); }
    const e = this.eye, base = cam.aspect < 1 ? 74 : 62, k = (rate: number) => 1 - Math.exp(-dt * rate), v = Math.abs(car.v), fov = (f: number, near = inside ? .2 : .3) => { /* the pillar and roof edge are close to the driver's eye */ if (Math.abs(cam.fov - f) > .02 || Math.abs(cam.near - near) > .02) { cam.fov = f; cam.near = near; cam.updateProjectionMatrix(); } };
    // Once the car drives on, the view swings back by itself. While it stands, it stays where the driver left it.
    const L = this.look; if (!L.held && (L.a || L.p)) { L.t = v > 3 ? L.t + dt : 0; if (L.t > 1.2) { L.a -= L.a * k(2.5); L.p -= L.p * k(2.5); if (Math.abs(L.a) + Math.abs(L.p) < .004) this.ahead(); } }
    if (inside) { this.body.updateMatrixWorld(); cam.position.set(.36, 1.21 - MID, .07); this.model.shell.localToWorld(cam.position); this.chase.set(.36 + Math.sin(L.a) * 3, 1.1 - Math.tan(L.p * .7) * 3, -Math.cos(L.a) * 3); this.body.localToWorld(this.chase); cam.lookAt(this.chase); fov(base); e.x = 1e9; }
    else {
      // The camera swings, falls back and widens a little behind the car, but is always placed from the car itself, so it never shakes against it.
      const turn = (a: number) => Math.atan2(Math.sin(a), Math.cos(a)), aim = car.h + Math.atan2(car.u, Math.max(6, car.v)) * .5, jump = Math.hypot(car.x - e.x, car.z - e.z) > 12; if (jump) Object.assign(e, { h: aim, d: 6.6, p: car.pitch, f: 0, a: 0, v: car.v, y: NaN }); e.x = car.x; e.z = car.z;
      if (live) { e.a += (Math.max(-8, Math.min(4, (car.v - e.v) / live)) - e.a) * k(3); e.v = car.v; } e.h = turn(e.h + turn(aim - e.h) * k(3 + v * .06)); e.p += (car.pitch - e.p) * k(3.5); e.d += (6.6 + Math.min(1.5, v * .045) + e.a * .13 - e.d) * k(4); const w = Math.max(0, Math.min(1, (v - 7) / 28)); e.f += (w * w * (3 - 2 * w) * 9 - e.f) * k(2);
      // In narrow yards and under buildings the camera comes closer instead of going through the wall.
      const H = e.h + L.a, up = Math.max(0, L.p), tilt = Math.sin(e.p) * Math.cos(L.a);
      const free = e.d * this.city.solids.sight(car.x, car.z, Y + 1.4, car.x - Math.sin(H) * (e.d + .5), car.z + Math.cos(H) * (e.d + .5), Y + 2.75 + Math.sin(up) * e.d), want = Math.max(2.8, Math.min(e.d, free < e.d - .01 ? free - .1 : e.d)); this.near = jump ? want : want < this.near ? want : this.near + (want - this.near) * k(2.5); const D = Math.min(e.d, this.near);
      const out = D * Math.cos(up), cx = car.x - Math.sin(H) * out, cz = car.z + Math.cos(H) * out, road = car.map.near(cx, cz, 12, Y - tilt * D, 3)[0], own = Y - tilt * D + 2.75, low = Math.max(own, (road ? road.y : -1e9) + 1.7); e.y = isNaN(e.y) ? low - Y : e.y + (low - Y - e.y) * k(8);
      const reach = 5 * Math.cos(up); /* from high up the car itself is in the middle */ cam.position.set(cx, Y + e.y + Math.sin(up) * D, cz); cam.lookAt(car.x + Math.sin(H) * reach, Y + 1.15 + tilt * 5 + Math.max(0, -L.p) * 9, car.z - Math.cos(H) * reach);
      /* Looking sideways, the camera can pass behind a shop sign or canopy, which has no wall to stop it. What is closer than this is not drawn; the ground at the foot of the screen still is. */ const side = Math.min(1, Math.max(Math.abs(L.a) * 3, up * 3)); fov(base + e.f, .3 + side * Math.max(0, Math.min(2.6, D - 2.7) - .3)); }
    // A crash shakes the picture for a moment, unless the system asks for less motion.
    if (this.jolt > .01 && !this.calm) { const j = this.jolt * this.jolt * (inside ? .5 : 1), t = this.clock; cam.position.x += Math.sin(t * 71) * .12 * j; cam.position.y += Math.sin(t * 83 + 1) * .14 * j; cam.position.z += Math.sin(t * 67 + 2) * .12 * j; cam.rotateZ(Math.sin(t * 59) * .022 * j); } this.jolt *= Math.exp(-live * 5);
    this.city.clear.value = this.view === 'chase' ? 6 : 0;
    this.traffic.hideNear(this.view === 'chase' ? cam.position : null, car);
  }
}

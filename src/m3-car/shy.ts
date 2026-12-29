/** How someone on foot gets out of the way of the car: a moment too late as often as not, and always on their own feet. */
import { stride } from './figure';
export interface Shy { x: number; z: number; /** The way they face; 0 is north. */ h: number; v: number; step: number; run: number; stand: number; tall: number; /** Freezes in front of a fast car. */ slow: boolean; /** Seconds before the car arrives at which they notice it. */ wake: number; /** Speed of a dash to the side, 0 when there is none. */ dash: number; /** The side they chose, seen from the car. */ to: number }
export interface Threat { x: number; z: number; fx: number; fz: number; v: number }
/** Half the car's width and length, with room for a body. */ export const WIDE = 1.12, LONG = 2.45;
/** Seconds of warning, different for everyone. About half of those who try to get away from a fast car do not make it. */ export const notice = (r: number) => .05 + r * .42;
const turn = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
/** Moves someone along the way they face, as far as they have turned towards `aim`. The legs follow the ground covered, so feet never slide. */
export function step(p: Shy, aim: number, speed: number, quick: number, dt: number, most = 1e9) { const off = turn(aim - p.h); p.h += off * Math.min(1, dt * quick); const go = Math.min(most, speed * dt * Math.max(0, Math.cos(turn(aim - p.h)))); p.x += Math.sin(p.h) * go; p.z -= Math.cos(p.h) * go; p.step += go * Math.PI * 2 / (stride(p.v + (3.4 - p.v) * p.run) * p.tall); return go; }
/** One moment near the car: struck, dashing aside, frozen, waiting for the car to clear, or nothing to fear. */
export function shy(p: Shy, c: Threat, dt: number): 'hit' | 'dash' | 'freeze' | 'wait' | '' {
  const dx = p.x - c.x, dz = p.z - c.z, a = dx * c.fx + dz * c.fz, s = dz * c.fx - dx * c.fz, V = Math.abs(c.v), ahead = a * (Math.sign(c.v) || 1), S = Math.abs(s); if (S < WIDE && Math.abs(a) < LONG && V > 2.2) return 'hit';
  const slow = V <= 2.2, near = slow ? S < 1.3 && Math.abs(a) < LONG + .4 + V : ahead > -LONG && S < 1.6 && (ahead - LONG) / V < p.wake;
  if (!p.dash) { if (!near) return slow && S < 1.75 && Math.abs(a) < 3 && p.to ? 'wait' : ((p.to = 0), ''); if (p.slow && V > 5) return 'freeze'; p.to = s < 0 ? -1 : 1; p.dash = .8; p.stand = 0; }
  else if (S > (slow ? 1.5 : 1.95) || ahead < -LONG - .6 || (slow && Math.abs(a) > LONG + 1.2)) { p.dash = 0; return ''; }
  const top = slow ? 1.7 : 3.4; p.dash = Math.min(top, p.dash + dt * 7); p.run += ((slow ? 0 : 1) - p.run) * Math.min(1, dt * 10); step(p, Math.atan2(-c.fz * p.to, -c.fx * p.to), p.dash, 14, dt); return 'dash';
}

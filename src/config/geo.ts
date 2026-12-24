import { ORIGIN } from './areas';
/** HK1980 Grid (EPSG:2326) from WGS84, using the Lands Department simplified datum shift (about 1 m). */
const a = 6378388, f = 1 / 297, e2 = 2 * f - f * f, D = Math.PI / 180;
const lat0 = (22 + 18 / 60 + 43.68 / 3600) * D, lon0 = (114 + 10 / 60 + 42.8 / 3600) * D, E0 = 836694.05, N0 = 819069.8;
const M = (p: number) => a * ((1 - e2 / 4 - 3 * e2 * e2 / 64) * p - (3 / 8) * (e2 + e2 * e2 / 4) * Math.sin(2 * p) + (15 / 256) * e2 * e2 * Math.sin(4 * p));
export function toGrid(lon: number, lat: number): [number, number] {
  const p = (lat + 5.5 / 3600) * D, l = (lon - 8.8 / 3600) * D;
  const s = Math.sin(p), c = Math.cos(p), t = Math.tan(p), nu = a / Math.sqrt(1 - e2 * s * s), rho = a * (1 - e2) / (1 - e2 * s * s) ** 1.5, psi = nu / rho, d = l - lon0;
  return [E0 + nu * d * c + nu * d ** 3 / 6 * c ** 3 * (psi - t * t), N0 + M(p) - M(lat0) + nu * s * c * d * d / 2];
}
export const toLocal = (lon: number, lat: number): [number, number] => { const [e, n] = toGrid(lon, lat); return [e - ORIGIN.e, ORIGIN.n - n]; };
export function toLonLat(x: number, z: number): [number, number] {
  let lon = 114.17, lat = 22.27;
  for (let i = 0; i < 6; i++) { const [X, Z] = toLocal(lon, lat); lon += (x - X) / 103000; lat -= (z - Z) / 110750; }
  return [lon, lat];
}
export function inRing(x: number, z: number, r: ArrayLike<number>[]): boolean {
  let c = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++)
    if (r[i][1] > z !== r[j][1] > z && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c;
  return c;
}

import { describe, expect, it } from 'vitest'; import * as THREE from 'three'; import { air } from '../src/m2-city/hour';
describe('night and rain', () => {
  it('hands every lit kind of surface the same shared values, so one change reaches all', () => { for (const k of ['lambert', 'phong', 'standard', 'physical'] as const) { const u = THREE.UniformsUtils.clone(THREE.ShaderLib[k].uniforms) as Record<string, unknown>; for (const n of Object.keys(air)) expect(u[n], `${k} ${n}`).toBe((air as Record<string, unknown>)[n]); } });
  it('leaves other values as separate copies', () => { const a = THREE.UniformsUtils.clone(THREE.ShaderLib.lambert.uniforms) as Record<string, unknown>; expect(a.diffuse).not.toBe(THREE.ShaderLib.lambert.uniforms.diffuse); });
  it('reaches every shader that has lights in it, or its lamp picture would clash with another', () => { for (const [k, s] of Object.entries(THREE.ShaderLib)) if (s.fragmentShader.includes('#include <lights_fragment_end>') && k !== 'toon') expect('airMap' in s.uniforms, k).toBe(true); });
  it('starts in dry daylight', () => { expect([...air.airSky.value]).toEqual([0, 0, 0, 0]); });
});

import { describe, expect, it } from 'vitest'; import { opening } from '../src/m3-car/eye';
describe('the eye', () => {
  it('leaves a sunny street alone, opens up on a shaded one, and never far', () => {
    expect(opening(.19)).toBe(1); expect(opening(.8)).toBe(1); expect(opening(.1)).toBeGreaterThan(1.2); expect(opening(.06)).toBeLessThanOrEqual(1.45); expect(opening(0)).toBe(1.45);
  });
});

import { describe, expect, it } from 'vitest'; import { pack, packGround, sheetsOf, unpack, unpackGround } from '../src/m2-city/pack';
describe('Packed building shapes', () => {
  const sheets = [{ P: [-32768, 5, 32767, 0, 32767, -5, -32768, 0, 0, 0, 0, 0, 7, 7, 7, 0], T: [0, 65535, 65535, 0, 1, 2, 9, 9], I: [0, 1, 2, 2, 1, 3, 3, 3, 0] }, { P: [], T: [], I: [] }, { P: [1, 2, 3, 0, 1, 2, 3, 0, 4, 5, 6, 0], T: [1, 1, 2, 2, 3, 3], I: [2, 0, 1] }];
  it('come back exactly, also at the ends of the range', () => { const p = pack(sheets), l = sheetsOf(unpack(p.buffer as ArrayBuffer)); expect(l.map(s => ({ P: [...s.P], T: [...s.T], I: [...s.I] }))).toEqual(sheets); });
  it('reads files from before packing as they are', () => { const plain = unpack(pack(sheets).buffer as ArrayBuffer); expect(unpack(plain)).toBe(plain); });
  it('refuses a corner that uses the spare number', () => { expect(() => pack([{ P: [1, 2, 3, 4], T: [0, 0], I: [] }])).toThrow(); });
});
describe('Packed ground squares', () => {
  it('come back exactly, with holes and steep steps', () => { const N = 3, h = new Int16Array([0, -32768, 32767, 5, -32768, -60, 32767, 1, -1]), b = new Uint8Array(8 + 18 + 5); new DataView(b.buffer).setInt32(0, N, true); b.set(new Uint8Array(h.buffer), 8); b.set([9, 8, 7, 6, 5], 26); const p = packGround(b); expect([...p]).not.toEqual([...b]); expect([...unpackGround(p)]).toEqual([...b]); expect(unpackGround(b)).toBe(b); expect(packGround(p)).toBe(p); const B = Buffer.from(b), kept = [...B]; packGround(B); expect([...B]).toEqual(kept); });
});

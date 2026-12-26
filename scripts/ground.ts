/** Reads and writes the ground squares in public/data/t, which are stored packed. */
import fs from 'node:fs'; import { gunzipSync, gzipSync } from 'node:zlib'; import { packGround, unpackGround } from '../src/m2-city/pack.ts';
export const readGround = (f: string): Buffer => { const b = unpackGround(gunzipSync(fs.readFileSync(f))); return Buffer.from(b.buffer, b.byteOffset, b.byteLength); };
/** Returns the size of the file. */
export const writeGround = (f: string, b: Uint8Array): number => { const z = gzipSync(packGround(b), { level: 9 }); fs.writeFileSync(f, z); return z.length; };

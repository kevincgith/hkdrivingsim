/** Checks words read from sign drawings against real names of Hong Kong and an English dictionary. A line with a word that is in neither stays as drawn, so nothing is misspelt. */
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import places from '../src/m4-guide/places.json';
const count = new Map<string, number>(), seenAs = (w: string) => count.get(w.toLowerCase()) ?? 0;
const local = new Set<string>(), word = new Set<string>(), eat = (s: unknown) => { for (const w of String(s ?? '').match(/[A-Za-z']+/g) ?? []) if (w.length > 1) { const l = w.toLowerCase(); local.add(l); count.set(l, (count.get(l) ?? 0) + 1); } };
const box = (f: string) => JSON.parse(gunzipSync(fs.readFileSync(f)).toString()), walk = (v: unknown): void => { if (typeof v === 'string') eat(v); else if (Array.isArray(v)) v.forEach(walk); };
walk(box('public/data/roads.bin').names); walk(box('public/data/s/names.bin')); walk(places); for (const { a } of JSON.parse(fs.readFileSync('data/raw/csdi/nameplates.json', 'utf8')).list) eat(a.ROAD_NAME);
for (const w of fs.readFileSync('/usr/share/dict/words', 'utf8').split('\n')) if (w.length > 2) word.add(w.toLowerCase());
eat("children's men's women's visitor's"); eat('exc except only ahead children people pass drop off pick up'); eat('sport sports north port airport cyberport container park car parks market border transport corridor escort export import force depot store storey bus passenger authorised Rd St Stn Hosp Ctr Bldg Expy Hwy Pk Ind Est km mins min hr hrs via of to at in on or by off up and the for no PRC Macao Zhuhai Shenzhen Guangzhou airport carpark heliport cyberport seafood expo coaches buses taxis lorries goods vehicles exit exits website online Covid Disneyland Citygate AsiaWorld SkyPier SkyCity AAHK HZMB BCF NTEH AFCD');
const plural = (w: string) => w.length > 4 && ((w.endsWith('s') && (local.has(w.slice(0, -1)) || (w.length > 6 && word.has(w.slice(0, -1))))) || (w.endsWith('ed') && (word.has(w.slice(0, -2)) || word.has(w.slice(0, -1)))) || (w.endsWith('ing') && (word.has(w.slice(0, -3)) || word.has(w.slice(0, -3) + 'e'))));
const known = (w: string) => { const l = w.toLowerCase(); if (l.includes("'") && !local.has(l)) return false; return (/^[A-Z]?[a-z']+$/.test(w) || /^[A-Z']+$/.test(w)) && (local.has(l) || word.has(l) || plural(l)); };
/** Names written as one word with a capital inside. */
const JOINED = new Set(['AsiaWorld', 'SkyPier', 'SkyCity', 'HarbourFront']);
/** Letters that are easily taken for each other in thin pen lines. */
const LIKE: Record<string, string> = { g: 'q', b: 'k', a: 'oe', o: 'ae', e: 'oca', c: 'eoa', l: 'I', I: 'l', i: 'l', r: 'n', n: 'r', u: 'v', v: 'u', O: 'Q', '0': 'O' };
function mend(w: string): string | null { const o = new Set<string>(); for (let i = 0; i < w.length; i++) for (const c of LIKE[w[i]] ?? '') { const v = w.slice(0, i) + c + w.slice(i + 1); if (/^([A-Z]?[a-z']+|[A-Z']+)$/.test(v) && v.length > 3 && (local.has(v.toLowerCase()) || (v.length > 5 && word.has(v.toLowerCase())))) o.add(v); } return o.size === 1 ? [...o][0] : null; }
/** One word, perhaps two run together. Null when it is not a word at all. */
function one(w: string): string | null { if (/^(Tel|Lel|Mel|Nel|Wal|Tal|Sal|Kal|Lal|Hol|Lol)$/.test(w)) return w.slice(0, -1) + 'i'; /* no sign uses these, and l and i differ only in height */
  if (JOINED.has(w)) return w; /* a round letter touching an r reads as "or" and may be "ar" or "er" */ if (/or/.test(w)) { const near = ['ar', 'er'].map(v => w.replace('or', v)).filter(v => local.has(v.toLowerCase())); if (!local.has(w.toLowerCase()) && near.length === 1 && known(near[0])) return near[0]; if (near.length && local.has(w.toLowerCase()) && seenAs(w) < 3 * Math.max(...near.map(seenAs))) return null; }
  if (!w || /^\d{1,4}([.]\d+)?(m|km|[A-Z])?$/.test(w) || /^[A-Z]\d{0,2}$/.test(w) || /^[A-Z]{2,4}$/.test(w) && known(w)) return w; if (known(w)) return w;
  const ell = w.replace(/(?<=[A-Za-z])I(?=[a-zI]|$)/g, 'l').replace(/^I(?=[aeiou])/, 'l'); if (ell !== w && /[a-z]/.test(ell) && known(ell)) return ell;
  const parts = w.match(/[A-Z]?[a-z']+|[A-Z]+(?![a-z])|\d+/g); if (parts && parts.length > 1 && parts.length < 6 && parts.join('') === w && parts.every(p => known(p) && p.length > 1)) return parts.join(' ');
  const small = w.match(/^([A-Z][a-z]{2,})(of|and|to)$/); if (small && known(small[1])) return `${small[1]} ${small[2]}`; return mend(w);
}
export const bad = new Map<string, number>();
/** The line put right, or null if any part of it cannot be trusted. */
export function proof(text: string): string | null {
  const t = text.replace(/([a-z]{2,}) s(?= |$)/g, "$1's").split(' ').filter(Boolean); for (let i = 0; i + 1 < t.length; i++) { const j = t[i] + t[i + 1]; if (/^[A-Za-z]+[a-z]$/.test(j) && known(j) && local.has(j.toLowerCase()) && (!known(t[i]) || !known(t[i + 1]) || !/^[A-Z]/.test(t[i + 1]))) { t.splice(i, 2, j); i--; } }
  /* a thin l standing apart: "Al l", "Wi l low", "Hi l l" */ for (let i = 0; i < t.length; i++) if (/^[Il]{1,2}$/.test(t[i])) { const l = 'l'.repeat(t[i].length), a = (t[i - 1] ?? '').replace(/(?<=[A-Za-z])I/g, 'l'), b = t[i + 1] ?? '', b2 = b.replace(/^I(?=[a-z]|$)/, 'l'); if (a && b && known(a + l + b2) && /^[a-z]*$/.test(b2)) t.splice(--i, 3, a + l + b2); else if (a && known(a + l)) t.splice(--i, 2, a + l); else return null; }
  const o: string[] = []; for (const w of t) { const p = w.split(/([()&\/,.-])/).filter(Boolean).map(q => (/^[()&\/,.-]$/.test(q) ? q : one(q))); if (p.some(q => q === null)) { bad.set(w, (bad.get(w) ?? 0) + 1); return null; } o.push(p.join('')); }
  const s = o.join(' ').replace(/\( /g, '(').replace(/ \)/g, ')').replace(/ ([,.])/g, '$1').replace(/,(?=\w)/g, ', ').replace(/([.,-]) ?(?=\1)/g, '').replace(/([a-z])- (?=[A-Za-z])/g, '$1-').replace(/&(?=\w)/g, '& ').replace(/(\w)&/g, '$1 &').replace(/(\w)\(/g, '$1 ('); return /[A-Za-z0-9]/.test(s) && (s.match(/\(/g)?.length ?? 0) === (s.match(/\)/g)?.length ?? 0) ? s : null;
}

/** Draws signs that have no public-domain picture, after the wording, colours and shapes in the Transport Department's Transport Planning and Design Manual, volume 3 (December 2026).
 *  The page of the manual stands beside each one. Signs whose figures change from place to place are not drawn, as the records do not say what they show. */
import sharp from 'sharp';
const EN = 'Avenir Next, Helvetica Neue, Arial', ZH = 'PingFang HK, Hiragino Sans, Heiti TC', BLUE = '#0b3fa8', RED = '#d8141c';
type Row = [text: string, size: number, chinese?: 1];
const plate = (w: number, h: number, rows: Row[], back = '#fff', ink = '#111', rim = ink) => { const gap = (h - 44 - rows.reduce((s, r) => s + r[1], 0)) / (rows.length + 1); let y = 22; return svg(w, h, `<rect x="3" y="3" width="${w - 6}" height="${h - 6}" rx="22" fill="${back}"/><rect x="11" y="11" width="${w - 22}" height="${h - 22}" rx="16" fill="none" stroke="${rim}" stroke-width="9"/>` + rows.map(([t, s, zh]) => { y += gap + s; return `<text x="${w / 2}" y="${(y - s * .14).toFixed(1)}" text-anchor="middle" font-family="${zh ? ZH : EN}" font-weight="600" font-size="${s}" fill="${ink}"${zh ? ` letter-spacing="${s * .1}"` : ''}>${t.replace(/&/g, '&amp;')}</text>`; }).join('')); };
const svg = (w: number, h: number, s: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`;
/** White arrow heads pointing left on black. The game mirrors the picture for a bend to the right. */
const heads = (x: number, y: number, h: number, at: number[], thick: number, deep: number) => at.map(a => `<path d="M${x + a} ${y + h / 2}L${x + a + deep} ${y}h${thick}L${x + a + thick} ${y + h / 2}L${x + a + deep + thick} ${y + h}h${-thick}Z" fill="#fff"/>`).join('');
const S: Record<string, string> = {
  414: svg(880, 300, `<rect width="880" height="300" fill="#111"/>${heads(0, 0, 300, [0, 435], 150, 145)}`), // page 67
  588: svg(720, 504, `<rect width="720" height="504" rx="34" fill="#ffe600"/><rect x="38" y="38" width="644" height="428" fill="#111"/>${heads(38, 38, 428, [0, 322], 164, 158)}`), // page 66
  589: svg(420, 536, `<rect width="420" height="536" rx="34" fill="#ffe600"/><rect x="42" y="42" width="336" height="452" fill="#111"/>${heads(42, 42, 452, [0], 168, 168)}`), // page 66
  586: svg(600, 540, `<path d="M300 34L566 506H34Z" fill="#fff"/><g fill="#111"><path d="M318 236h118l48 86v44H318z"/><path d="M300 378h186v24H300z"/><circle cx="372" cy="414" r="27"/><circle cx="372" cy="414" r="12" fill="#fff"/><path d="M286 206l34-26v17h22v18h-22v17zM350 197h18v18h-18zM376 197h12v18h-12z"/><circle cx="232" cy="292" r="16"/><path d="M220 312h26l16 40-12 6-10-22-2 38 24 62-17 6-23-52-20 52-17-6 22-66 1-30-10 18-14-10z"/></g><path d="M300 34L566 506H34Z" fill="none" stroke="${RED}" stroke-width="62" stroke-linejoin="round"/>`), // page 86
  860: plate(740, 306, [['Except taxi', 66], ['pick up or drop off', 66], ['的士上落客除外', 74, 1]]), 898: plate(640, 306, [['Except', 66], ['taxi drop off', 66], ['的士落客除外', 74, 1]]), // page 115
  838: plate(640, 320, [['Except', 66], ['General Holidays', 66], ['公眾假期例外', 78, 1]]), 877: plate(860, 380, [['Cross-harbour trips only', 60], ['single toll charge', 60], ['只限過海', 70, 1], ['限收單程隧道通行費', 70, 1]]), // pages 114 and 127
  3721: plate(860, 300, [['Classes 1,2,3,3A', 88], ['第1·2·3·3A類', 100, 1]]), // page 460
  271: plate(980, 400, [['TUNNEL AREA', 68], ['TUNNEL REGULATIONS', 68], ['APPLY', 68], ['隧道管制區域', 84, 1]], BLUE, '#fff'), 272: plate(980, 310, [['TUNNEL AREA END', 88], ['隧道區域終止', 104, 1]], BLUE, '#fff'), // page 459
  140: plate(700, 500, [['KEEP LEFT', 100], ['UNLESS OVERTAKING', 56], ['除越過前車外', 74, 1], ['靠左駛', 110, 1]], BLUE, '#fff'), 191: plate(600, 560, [['KEEP LEFT', 90], ['UNLESS', 62], ['OVERTAKING', 62], ['除越過前車外', 70, 1], ['靠左駛', 104, 1]], BLUE, '#fff'), // page 40
  216: plate(940, 460, [['HARD SHOULDER', 74], ['FOR EMERGENCY ONLY', 74], ['路肩', 84, 1], ['祇限發生故障時駛入', 84, 1]], BLUE, '#fff'), // page 54
};
for (const [n, s] of Object.entries(S)) await sharp(Buffer.from(s)).png().toFile(`data/raw/signs/${n}.png`); console.log(Object.keys(S).length, 'signs drawn');

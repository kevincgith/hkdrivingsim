/** Some drawings hold the same stroke several times over, up to ten times, and the strokes of a yellow box once more in white from an older sheet. A stroke is drawn once, and no white one stays under a yellow one that starts and ends in the same place. */
export function noRepeats(lines: any[]): any[] {
  const ends = (l: any[]) => { let x = 0, y = 0; for (let i = 0; i < l[5].length; i += 2) { x += l[5][i]; y += l[5][i + 1]; } return `${l[1]} ${l[5][0]} ${l[5][1]} ${x} ${y}`; };
  const yellow = new Set(lines.filter(l => l[0] === 1 && !l[3]).map(ends)), had = new Set<string>();
  return lines.filter(l => { if (l[0] === 0 && !l[3] && yellow.has(ends(l))) return false; const k = JSON.stringify(l); return !had.has(k) && !!had.add(k); });
}

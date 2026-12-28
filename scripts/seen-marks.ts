/** Road markings that satellite pictures or Street View show but the government's marking data leaves out. Each was looked at by eye; places along a road are in metres from its start and good to a few metres.
 * line: a solid white edge line on the left (-1) or right (1) of the road's lanes, or (0) between its two lanes, or after the lane whose number is given. dash: metres painted and left blank. out: the line lies this far outside the lanes. chevron: arrowheads pointing back at the traffic, from that side of the lanes outwards, as wide as given. hatch: white diagonal bars from that side of the lanes to the lanes of the next road, or as wide as given. */
export interface Seen { e: number; side: -1 | 0 | 1; from: number; to: number; hatch?: boolean; wide?: number; lane?: number; dash?: [number, number]; out?: number; chevron?: boolean }
/** A strip of chevrons between two edge lines. */ const strip = (e: number, side: -1 | 1, from: number, to: number, wide: number): Seen[] => [{ e, side, from, to }, { e, side, from, to, out: wide }, { e, side, from, to, wide, chevron: true }];
const both = (e: number, from: number, to: number): Seen[] => [{ e, side: -1, from, to }, { e, side: 1, from, to }];
export const SEEN: Seen[] = [
  // Hung Hing Road Flyover, Street View January 2024
  ...both(1147, 0, 301), { e: 33280, side: -1, from: 0, to: 70 }, { e: 33270, side: 1, from: 0, to: 40 }, { e: 33199, side: 1, from: 0, to: 141 },
  // North Point Interchange, satellite picture 2026
  ...both(12996, 0, 620), { e: 25633, side: -1, from: 0, to: 340 }, { e: 25633, side: 1, from: 90, to: 340 }, { e: 14875, side: -1, from: 50, to: 215 }, { e: 14875, side: 1, from: 0, to: 215 }, { e: 16500, side: 1, from: 0, to: 250 }, { e: 16500, side: -1, from: 60, to: 250 }, { e: 21472, side: -1, from: 280, to: 470 }, ...both(15488, 150, 300),
  { e: 14875, side: -1, from: 8, to: 52, hatch: true }, { e: 12996, side: -1, from: 530, to: 608, hatch: true }, { e: 16500, side: -1, from: 62, to: 134, hatch: true }, { e: 16500, side: -1, from: 134, to: 250, hatch: true, wide: 1.8 },
  // Aberdeen Tunnel's southern approach and its flyover, satellite picture 2026 and Street View
  { e: 34896, side: 0, from: 0, to: 517 }, { e: 34830, side: 0, from: 0, to: 41 }, { e: 15770, side: 0, from: 0, to: 154 }, { e: 15772, side: 0, from: 0, to: 152 }, { e: 36528, side: 0, from: 0, to: 169 },
  // Slip road from Taikoo Shing to the Island Eastern Corridor, Street View January 2024
  ...both(16150, 90, 174), ...both(26127, 0, 157), ...both(26328, 0, 200),
  // Island Eastern Corridor at Quarry Bay, where the traffic from the harbour crossing runs behind chevrons, and at Shau Kei Wan, satellite picture 2026 and Street View
  ...strip(15496, -1, 0, 40, 2.8), ...strip(15492, -1, 0, 78, 2.8), ...strip(15492, -1, 78, 104, 2), ...strip(15492, -1, 104, 128, 1.3), { e: 15496, side: 0, lane: 1, dash: [2, 7], from: 0, to: 40 }, { e: 15492, side: 0, lane: 1, dash: [2, 7], from: 0, to: 52 },
  ...strip(14872, -1, 100, 300, 1.2),
  // Lee Chung Yin Road, the unbroken centre line where Street View shows it
  { e: 20013, side: 0, from: 105, to: 205 },
];

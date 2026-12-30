/** Road markings that satellite pictures or Street View show but the government's marking data leaves out. Each was looked at by eye; places along a road are in metres from its start and good to a few metres.
 * line: a solid white edge line on the left (-1) or right (1) of the road's lanes, or (0) between its two lanes, or after the lane whose number is given. dash: metres painted and left blank. double: two solid lines side by side, as down the middle of a two-way road. instead: takes the place of the surveyed line there, which is out of date. out: the line lies this far outside the lanes. chevron: arrowheads pointing back at the traffic, from that side of the lanes outwards, as wide as given. hatch: white diagonal bars from that side of the lanes to the lanes of the next road, or as wide as given. */
export interface Seen { e: number; side: -1 | 0 | 1; from: number; to: number; hatch?: boolean; wide?: number; lane?: number; dash?: [number, number]; out?: number; chevron?: boolean; double?: boolean; instead?: boolean; shift?: number; ladder?: number; path?: [number, number][]; zone?: [[number, number][], [number, number][]]; gap?: number; /** carries on a line that the survey breaks off, right up to it */ on?: boolean; /** a yellow line by the kerb, .1 m wide */ yellow?: boolean; /** bars of a zone reach forward to its right line, by half their width */ lean?: boolean }
/** Words on the road from the drawings' own set of markings: far end at s metres along the road, middle o metres right of its line. */ export const WORDS: { sym: string; e: number; s: number; o: number }[] = [
  /* Yee Wo Street, the bus stop by Hysan Place (Street View January 2024). A third set may stand further on, out of sight there. */ { sym: '1047', e: 1352, s: 53.5, o: -3.6 }, { sym: '1047', e: 1352, s: 68, o: -3.55 },
  /* Hau Tak Lane, by the car park door (Street View January 2024) */ { sym: '1140', e: 34171, s: 87, o: .2 },
  /* Praya, Kennedy Town, the bus stop by the swimming pool (Street View February 2024) */ { sym: '1047', e: 34634, s: 76, o: -5.8 }, { sym: '1047', e: 34634, s: 89.5, o: -5.8 },
];
/** The offset at s of a line given by places along the road and metres right of the road line. */ export const onPath = (p: [number, number][], s: number) => { let i = 1; while (i < p.length - 1 && p[i][0] < s) i++; const [a, b] = [p[i - 1], p[i]], t = Math.max(0, Math.min(1, (s - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * t; };
/** A strip whose width changes: a solid line on each side, slanting bars between them. */ const zone = (e: number, l: [number, number][], r: [number, number][]): Seen[] => { const from = l[0][0], to = l[l.length - 1][0]; return [{ e, side: 0, from, to, path: l }, { e, side: 0, from, to, path: r }, { e, side: 0, from, to, zone: [l, r] }]; };
/** A strip of chevrons between two edge lines. */ const strip = (e: number, side: -1 | 1, from: number, to: number, wide: number): Seen[] => [{ e, side, from, to }, { e, side, from, to, out: wide }, { e, side, from, to, wide, chevron: true }];
/** Two solid lines in the middle of the road with slanting bars between them. shift: metres right of the middle. ladder: metres between the two lines. */ const ladder = (e: number, from: number, to: number, wide: number): Seen[] => [{ e, side: 0, from, to, shift: -wide / 2 }, { e, side: 0, from, to, shift: wide / 2 }, { e, side: 0, from, to, ladder: wide }];
const both = (e: number, from: number, to: number): Seen[] => [{ e, side: -1, from, to }, { e, side: 1, from, to }];
export const SEEN: Seen[] = [
  // Cross Harbour Tunnel, last metres before the mouth on the Island side: a double solid line, where the survey has dashes. Street View
  { e: 2401, side: 0, from: 76, to: 94, double: true, instead: true },
  // Hong Yue Street, Oi Yin Street, Queen's Road East and the Wong Nai Chung Gap Flyover, Street View (Hong Yue Street January 2024). The dashes follow the surveyed ones on either side
  { e: 33755, side: 0, from: 8, to: 237, double: true }, { e: 33783, side: 0, from: 45, to: 196, dash: [1, 5] }, { e: 105, side: 0, from: 20, to: 150, dash: [1, 5] }, { e: 3337, side: 0, from: 133, to: 358, dash: [1, 5] },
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
  /* The chevrons themselves are surveyed; the lines on both sides of them are not. Sharp Street View (January 2024) shows those, and a double line between the first two lanes where a dashed one was painted before */ { e: 15496, side: 0, from: 0, to: 40, path: [[0, -3.7], [40, -3.75]] }, { e: 15496, side: 0, from: 0, to: 40, path: [[0, -6.6], [40, -6.6]] }, { e: 15492, side: 0, from: 0, to: 126, path: [[0, -3.8], [60, -3.7], [94, -3.8], [126, -4.4]] }, { e: 15492, side: 0, from: 0, to: 126, path: [[0, -6.6], [42, -6.4], [60, -6], [94, -5.3], [126, -5.1]] },
  { e: 15496, side: 0, double: true, from: 0, to: 40, path: [[0, -.4], [40, -.6]] }, { e: 15492, side: 0, double: true, from: 0, to: 54, path: [[0, -.6], [54, -.3]] },
  ...strip(14872, -1, 100, 300, 1.2),
  // Lane lines the survey leaves out between two stretches it has: Shek Pai Wan Road, Queen's Road East, Aldrich Bay Road (dashes as on the surveyed stretch that follows), Robinson Road's double line and the bus lane line of Hennessy Road. Street View 2024 to 2025
  { e: 21943, side: 0, from: 6, to: 121, dash: [1, 5] }, { e: 2221, side: 0, from: 62, to: 122, dash: [1, 5] }, { e: 31746, side: 0, from: 10, to: 121, dash: [1, 5] }, { e: 162, side: 0, from: 36, to: 97, double: true }, { e: 33577, side: 0, lane: 1, from: 116, to: 204 },
  // Fei Tsui Road, Street View June 2023: long dashes up to the building over the road, a double line after it
  { e: 22874, side: 0, from: 30, to: 70, dash: [4, 2] }, { e: 22874, side: 0, from: 98, to: 118, double: true },
  // Oi Shun Road's dashes, and the unbroken lane lines of Hennessy Road (by Percival Street) and Fu Yee Road, Street View 2024 to 2026
  { e: 33276, side: 0, from: 8, to: 83, dash: [1, 5] }, { e: 1628, side: 0, from: 24, to: 98 }, { e: 32488, side: 0, from: 183, to: 280 },
  // Victoria Park Road's short dashes and the lane dashes of the Island Eastern Corridor at Chai Wan, Street View 2024 to 2025
  { e: 15858, side: 0, from: 20, to: 68, dash: [1, 1] }, { e: 15346, side: 0, from: 19, to: 70, dash: [6, 3] },
  // Hennessy Road at Causeway Bay (bus lane line), Oi Shun Road under the Corridor and Repulse Bay Road, Street View 2024 to 2025
  { e: 12777, side: 0, lane: .9, from: 6, to: 46 }, { e: 33428, side: 0, from: 30, to: 68, dash: [4, 2] }, { e: 16909, side: 0, from: 32, to: 58, dash: [1, 5] },
  // Hoi Yu Street and Oi Kan Road, Street View; the lengths of the dashes are read off the picture
  { e: 34698, side: 0, from: 424, to: 516, dash: [3, 5] }, { e: 34560, side: 0, from: 99, to: 151, dash: [4, 2] },
  // Lee Chung Yin Road, the unbroken centre line where Street View shows it
  { e: 20013, side: 0, from: 105, to: 205 },
  // Tai Tam Road at Pak Pat Shan Road, Street View January 2024: a dashed line with short bars between it and the island, then one line along the island's end. Measured in four pictures
  { e: 3324, side: 0, from: 15, to: 81, path: [[15, .1], [21, -.6], [26, -1.2], [30, -1.4], [64, -2], [81, -1.4]], dash: [4, 2] }, { e: 3324, side: 0, from: 16, to: 80, zone: [[[15, .1], [21, -.6], [26, -1.2], [30, -1.4], [64, -2], [81, -1.4]], [[15, .3], [21, 0], [40, .3], [60, .4], [81, -.3]]], gap: 2 }, { e: 3324, side: 0, from: 84, to: 99, path: [[84, -1.2], [90, -.9], [99, -.3]] },
  // Nam Fung Road by South Island School, Street View January 2024: the barred strip between uphill and downhill, narrowing to the surveyed double line. Offsets measured in three pictures
  /* Island Eastern Corridor beside Tung Hei Road: the survey's two lines stop at a sheet's edge (Street View, February 2022) */ { e: 2554, side: 0, on: true, from: 16, to: 71, path: [[16, -8.5], [40, -6.95], [54, -6.05], [58, -5.86], [60, -5.87], [71, -1.72]] }, { e: 2554, side: 0, on: true, from: 16, to: 71, path: [[16, -4.5], [40, -4.85], [54, -5.1], [60, -5.11], [71, -1.64]] }, { e: 2554, side: 0, from: 16, to: 71, chevron: true, zone: [[[16, -8.5], [40, -6.95], [54, -6.05], [58, -5.86], [60, -5.87], [71, -1.72]], [[16, -4.5], [40, -4.85], [54, -5.1], [60, -5.11], [71, -1.64]]] },
  ...zone(699, [[5, 1.55], [14, 1.6], [65, 2.25], [94, 2.6], [139, 3.65]], [[5, 5.2], [14, 5.2], [65, 4.65], [94, 4.05], [139, 3.95]]),
  // Shek Pai Wan Road's dashes (Street View February 2024), and the strips of two lines and slanting bars in the middle of Tai Hang Road and round the bend of Oi Kan Road, there with a double line before and after it (Street View January 2024 and later; width and spacing read off the pictures)
  { e: 21939, side: 0, from: 14, to: 64, dash: [1, 5] }, ...ladder(27990, 28, 83, .9), { e: 34559, side: 0, from: 184, to: 206, double: true }, ...ladder(34559, 206, 236, .9), { e: 34559, side: 0, from: 236, to: 250, double: true },
  // Read off sharp Street View pictures of January and February 2024: the line up to the island under the signs on Wong Chuk Hang Road, the strip before it, the edge line past it and the bars before the bus bay; the middle of Nam Fung Path either side of its small roundabout; the yellow line on New Street
  { e: 1010, side: 0, from: 74, to: 150, path: [[74, 3.4], [90, 3.8], [97, 4.1], [102, 3.5], [105, 3], [109, 3], [113, 4.1], [118, 4.4], [132, 4.5], [150, 4.5]] }, { e: 1010, side: 0, from: 90, to: 100, path: [[90, 3.9], [97, 5], [100, 5.6]] }, { e: 1010, side: 0, from: 110, to: 128, path: [[110, -3.8], [116, -2.6], [120, -2.3], [128, -2.25]] }, { e: 1010, side: 0, from: 110, to: 128, zone: [[[110, -4.3], [114, -5.1], [128, -5.5]], [[110, -3.8], [116, -2.6], [120, -2.3], [128, -2.25]]] },
  { e: 32434, side: 0, from: 4, to: 62, dash: [4, 2], path: [[4, .25], [20, .1], [36, .1], [40, 0], [50, -.35], [62, -.4]] }, { e: 32434, side: 0, from: 94, to: 246, dash: [4, 2], path: [[94, -.7], [140, -.55], [168, 0], [180, .35], [194, .2], [220, -.35], [246, -.4]] },
  { e: 30270, side: 0, from: 14, to: 88, yellow: true, path: [[14, -3.5], [30, -3], [50, -2.6], [70, -2.2], [88, -2.7]] },
  // Wan Chai Interchange: the strip of chevrons before the barrier that parts the lane to Causeway Bay from the two beside it (Street View February 2024, set against the surveyed double line and island)
  { e: 15633, side: 0, from: 6, to: 42, path: [[6, -3], [9, -3.05], [21, -3.3], [24, -3.6], [28, -4], [34, -4.7], [42, -5.2]] }, { e: 15633, side: 0, from: 6, to: 42, path: [[6, -2.7], [9, -2.65], [15, -2.3], [21, -2.1], [24, -2.3], [28, -2.6], [34, -3], [42, -3.6]] }, { e: 15633, side: 0, from: 8, to: 42, chevron: true, zone: [[[6, -3], [9, -3.05], [21, -3.3], [24, -3.6], [28, -4], [34, -4.7], [42, -5.2]], [[6, -2.7], [9, -2.65], [15, -2.3], [21, -2.1], [24, -2.3], [28, -2.6], [34, -3], [42, -3.6]]] },
  // Harcourt Road by Murray Road: the lane line turns solid at the foot of the ramp and opens into chevrons before the barrier (Street View January 2024; the strip's end is brought to the surveyed island)
  { e: 15664, side: 0, from: 8, to: 45, path: [[8, .1], [14, -.1], [21, -.25], [32, -.4], [45, -1.3]] }, { e: 15664, side: 0, from: 2, to: 45, path: [[2, -.1], [8, .2], [14, .4], [21, .55], [26, .7], [37, .9], [45, .6]] }, { e: 15664, side: 0, from: 10, to: 45, chevron: true, zone: [[[8, .1], [14, -.1], [21, -.25], [32, -.4], [45, -1.3]], [[2, -.1], [8, .2], [14, .4], [21, .55], [26, .7], [37, .9], [45, .6]]] },
  // Fu Yee Road past the bus bay: thin bars from the kerb to a solid line beside the lane (Street View January 2024, set against the surveyed lane line and kerb)
  { e: 32488, side: 0, from: 226, to: 244, on: true, path: [[226, -3.45], [237, -3.3], [244, -3.1]] }, { e: 32488, side: 0, from: 226, to: 244, gap: 3, lean: true, zone: [[[226, -5.95], [232, -5.6], [237, -4.75], [241, -3.7], [244, -3.2]], [[226, -3.45], [237, -3.3], [244, -3.1]]] },
  // Shau Kei Wan Road by A Kung Ngam: the yellow line at the kerb beyond the tram tracks (Street View January 2024)
  { e: 2039, side: 0, from: 98, to: 148, yellow: true, path: [[98, 10.65], [110, 10.55], [120, 10.65], [130, 10.95], [140, 10.85], [148, 10.2]] },
  // Praya, Kennedy Town: the bus stop box has two rows of dashes side by side; the survey has one of them (Street View February 2024)
  { e: 34634, side: 0, from: 66, to: 90, on: true, dash: [1, 1], path: [[66, -3.85], [90, -3.55]] },
  // Hennessy Road by Hysan Place: the solid line beside the bus lane runs on to the bus stop box (Street View January 2024)
  { e: 12777, side: 0, from: 46, to: 54.5, on: true, path: [[46, -.6], [54.5, -1.1]] },
  // Centre Street: the yellow lines go on from the junction, on the left as far as could be seen (Street View February 2024)
  { e: 1004, side: 0, from: 23, to: 84, yellow: true, path: [[23, 3.65], [40, 3.45], [55, 3.15], [70, 2.85], [84, 2.65]] }, { e: 1004, side: 0, from: 23, to: 44, yellow: true, path: [[23, -2.2], [40, -2.4], [44, -2.5]] },
  // Haven Street: the dashes in the middle start further back (Street View January 2024)
  { e: 35595, side: 0, from: 28, to: 58, dash: [4, 2], path: [[28, .2], [58, .1]] },
  // Island Eastern Corridor at Chai Wan: the arrowheads between the lanes to Chai Wan and those to Siu Sai Wan (Street View January 2024; the lines on either side are surveyed)
  { e: 15346, side: 0, from: 26, to: 65, chevron: true, zone: [[[26, -3.95], [30, -4.2], [36, -4.65], [42, -5.1], [48, -5.5], [54, -5.95], [60, -6.35], [65, -6.8]], [[26, -2.95], [36, -2.9], [48, -2.8], [65, -2.7]]] },
];

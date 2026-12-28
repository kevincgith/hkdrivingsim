/** Line markings whose drawing differs from the paint on the road, by the diagrams of the Transport Planning and Design Manual, volume 3 (December 2026). The drawings show each as one thin line.
 * A pair is stored as one line with the width of the whole marking, and the game paints two: see PAIR in src/m2-city/streets.ts. */
export const STOP = .201; /* a stop line is 0.2 m wide; the odd millimetre tells it from bus lanes and edge lines */
export const SIZES: Record<string, { w: number; dash?: [number, number] }> = {
  RM1001: { w: .4 }, // double white line, 15 cm + 10 cm bare + 15 cm (diagram 5.3.2.1)
  RM1009: { w: .2 }, // edge of a hard shoulder (5.3.2.29)
  RM1011: { w: STOP }, // stop line (5.3.2.32)
  RM1012: { w: .7 }, // double stop line, 20 + 30 bare + 20
  RM1013: { w: .6, dash: [.6, .3] }, // give way: two rows of short dashes, 20 + 20 bare + 20
  RM1121: { w: .2, dash: [1, 1] }, RM1143: { w: .3, dash: [1, 1] } // fat dots where a lane leaves the main road (5.4.2.4)
};
/** Lines 1002 and 1003, one unbroken and one broken, lie 12.5 cm from the middle and are 15 cm wide. */ export const HALF = .125;

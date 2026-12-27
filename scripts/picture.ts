/** How strongly the photos on buildings are compressed. Squares around the harbour front from Sheung Wan to Causeway Bay and Tsim Sha Tsui, where the landmarks stand, keep more detail. Elsewhere the difference could not be seen from the car. */
const FINE = [[-2000, -1700, 2400, -200], [-400, -3400, 1500, -2000]];
export const quality = (tx: number, tz: number, block = 250) => (FINE.some(([a, b, c, d]) => (tx + .5) * block > a && (tx + .5) * block < c && (tz + .5) * block > b && (tz + .5) * block < d) ? 50 : 40);

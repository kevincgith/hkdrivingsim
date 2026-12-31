/** Structure of the road surface, combining the Transport Department level with OpenStreetMap bridge and tunnel tags. */
export type Structure = 'ground' | 'flyover' | 'tunnel';
export interface RawEdge {
  id: number;            // Transport Department CENTERLINE feature ID
  rid: number;           // ROUTE_ID
  a: number; b: number;  // node indexes
  n: number;             // index into names, -1 when unnamed
  al: number;            // index into names for the alias (for example "Slip Road"), -1 when none
  ns?: 1;                // name came from OpenStreetMap, not the Transport Department
  lv: number;            // Transport Department ELEVATION
  st: 0 | 1 | 2;         // ground, flyover, tunnel
  ss?: 1;                // structure came from OpenStreetMap
  ow: 0 | 1;             // one-way from a to b
  rt?: number;           // strategic route number
  ex?: string;           // exit number, as "exit,route"
  sp?: number;           // signed speed limit, only when recorded
  ln?: number;           // lanes, from OpenStreetMap or counted from the paint
  w: number;             // drawn width in metres, narrower than recorded where several lines share a carriageway
  rw?: number;           // the recorded width there, which the car may still use
  vg?: number[];         // where a carriageway at another height lies beside it: side (0 left, 1 right), tens of metres along, decimetres from the centre line to the edge of the tarmac there
  cl?: string;           // OpenStreetMap road class
  pf?: 1; pb?: 1;        // private cars prohibited forward / backward
  pn?: string;           // prohibition remark from the data
  pt?: string;           // part-time prohibition or pedestrian time, shown as advice
  di: number;            // index into places
  p: number[];           // delta-encoded x, z, y in decimetres
}
export interface RawTurn { id: number; e: number[]; end: 0 | 1; pt?: 1; rm?: string }  // e: edge indexes in order; end: leaves the first edge at b
export interface RawNsr { e: number; s: -1 | 1; f: number; t: number; tz: number; d: number; r?: string } // metres along edge, s=-1 left of a to b
export interface RoadFile {
  meta: { built: string; roadData: string; osm: string; area: string[]; origin: [number, number] };
  names: [en: string, zh: string][];
  places: { en: string; zh: string; den: string; dzh: string }[];
  nodes: [x: number, z: number][];
  edges: RawEdge[]; turns: RawTurn[]; nsr: RawNsr[]; tiles: string[];
}

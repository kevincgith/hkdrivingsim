/** The only place that says which part of Hong Kong is included. To add a district, add an entry and rebuild. */
export interface Area { id: string; en: string; zh: string; enabled: boolean; ring: [lon: number, lat: number][] }
export const AREAS: Area[] = [
  {
    id: 'hk-island', en: 'Hong Kong Island and Ap Lei Chau', zh: '香港島及鴨脷洲', enabled: true,
    ring: [[114.108, 22.291], [114.150, 22.2925], [114.165, 22.2895], [114.185, 22.2895], [114.200, 22.2965], [114.215, 22.2965],
      [114.230, 22.2925], [114.2375, 22.2865], [114.252, 22.281], [114.268, 22.262], [114.268, 22.193], [114.198, 22.193],
      [114.162, 22.224], [114.150, 22.231], [114.140, 22.2395], [114.112, 22.262]],
  },
  {
    // First milestone area. It sits inside hk-island, so it stays off once the island is on.
    id: 'wan-chai', en: 'Wan Chai', zh: '灣仔', enabled: false,
    ring: [[114.163, 22.2895], [114.190, 22.2895], [114.193, 22.268], [114.163, 22.268]],
  },
  {
    id: 'kowloon', en: 'Kowloon', zh: '九龍', enabled: true, // reaches across the harbour to the island ring, so the harbour tunnels are whole
    ring: [[114.108, 22.262], [114.108, 22.325], [114.118, 22.337], [114.135, 22.352], [114.190, 22.357], [114.225, 22.347], [114.245, 22.327],
      [114.262, 22.303], [114.268, 22.262], [114.200, 22.280], [114.150, 22.283]],
  },
];
export const TILE = 500;          // metres per map square
export const TERRAIN_STEP = 5;    // metres between terrain points
export const ORIGIN = { e: 835000, n: 815000 }; // HK1980 Grid point that becomes x=0, z=0
/** Longitude and latitude limits of every enabled area, with a margin: west, south, east, north. */
export function limits(pad = .01): [number, number, number, number] { const p = AREAS.filter(a => a.enabled).flatMap(a => a.ring); return [Math.min(...p.map(q => q[0])) - pad, Math.min(...p.map(q => q[1])) - pad, Math.max(...p.map(q => q[0])) + pad, Math.max(...p.map(q => q[1])) + pad]; }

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
  {
    id: 'nt-south', en: 'Tsuen Wan, Kwai Tsing, Sha Tin and Sai Kung', zh: '荃灣、葵青、沙田及西貢', enabled: true, // overlaps Kowloon, so roads over the hills are whole
    ring: [[114.060, 22.372], [114.085, 22.385], [114.130, 22.395], [114.165, 22.405], [114.190, 22.432], [114.240, 22.440], [114.285, 22.395],
      [114.285, 22.275], [114.262, 22.285], [114.235, 22.320], [114.190, 22.340], [114.135, 22.335], [114.118, 22.320], [114.080, 22.320], [114.075, 22.345]],
  },
  {
    id: 'rest', en: 'Lantau, Tuen Mun, Yuen Long, North, Tai Po and Sai Kung', zh: '大嶼山、屯門、元朗、北區、大埔及西貢', enabled: true, // the northern side follows the border river; Lamma and the small islands have no public roads for cars
    ring: [[113.850, 22.195], [113.850, 22.330], [113.890, 22.440], [113.945, 22.480], [113.995, 22.508], [114.030, 22.507], [114.055, 22.504], [114.068, 22.520], [114.083, 22.518], [114.090, 22.534],
      [114.115, 22.537], [114.140, 22.544], [114.160, 22.563], [114.190, 22.562], [114.230, 22.558], [114.260, 22.545], [114.300, 22.500], [114.385, 22.470], [114.385, 22.310], [114.280, 22.255],
      [114.262, 22.285], [114.235, 22.320], [114.190, 22.340], [114.135, 22.335], [114.118, 22.320], [114.080, 22.310], [114.030, 22.250], [114.020, 22.195]],
  },
];
export const TILE = 500;          // metres per map square
export const TERRAIN_STEP = 5;    // metres between terrain points
export const ORIGIN = { e: 835000, n: 815000 }; // HK1980 Grid point that becomes x=0, z=0
/** Longitude and latitude limits of every enabled area, with a margin: west, south, east, north. */
export function limits(pad = .01): [number, number, number, number] { const p = AREAS.filter(a => a.enabled).flatMap(a => a.ring); return [Math.min(...p.map(q => q[0])) - pad, Math.min(...p.map(q => q[1])) - pad, Math.max(...p.map(q => q[0])) + pad, Math.max(...p.map(q => q[1])) + pad]; }

/** Fetches map files and keeps them in the browser between visits. A new build of the map data gets a new store, and old ones are removed. */
declare const __DATA__: string;
const ID = typeof __DATA__ === 'undefined' ? '' : __DATA__, PRE = 'hkdrive-map-', on = !!ID && typeof caches !== 'undefined' && !/^(localhost|127\.0\.0\.1)$/.test(self.location?.hostname ?? '');
let box: Promise<Cache | null> | null = null;
const opened = () => (box ??= !on ? Promise.resolve(null) : caches.open(PRE + ID).then(async c => { for (const k of await caches.keys()) if (k.startsWith(PRE) && k !== PRE + ID) await caches.delete(k); return c; }).catch(() => null));
export async function get(url: string): Promise<Response> {
  const u = ID ? `${url}?v=${ID}` : url, c = await opened(), old = await c?.match(u).catch(() => undefined); if (old) return old;
  const e = (self as { early?: Record<string, Promise<Response> | undefined> }).early, k = u.slice(u.lastIndexOf('data/')), begun = e?.[k]; if (begun) delete e[k]; // the page itself asks for the first files, before any script has loaded
  const r = await (begun ?? fetch(u)).catch(() => fetch(u)); if (r.ok && c) c.put(u, r.clone()).catch(() => {}); return r; // a full disk only means no saving
}

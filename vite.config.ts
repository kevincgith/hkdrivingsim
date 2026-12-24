import { defineConfig, loadEnv, type Plugin } from 'vite';
/** Adds the Lands Department key on the local server, so it is never in the page, the bundle or the logs. */
function landsd(key: string): Plugin {
  const use = (s: any) => { s.middlewares.use('/landsd', async (q: any, r: any) => {
    const p = String(q.url).split('?')[0]; if (p === '/status') { r.setHeader('content-type', 'application/json'); return r.end(JSON.stringify({ key: !!key })); }
    if (!key || !/^\/(building|infrastructure)\/[\w\-./]+$/.test(p) || p.includes('..')) { r.statusCode = 404; return r.end(); }
    try { const u = await fetch(`https://data.map.gov.hk/api/3d-data/3dsd/WGS84${p}?key=${encodeURIComponent(key)}`); r.statusCode = u.status; r.setHeader('content-type', u.headers.get('content-type') ?? 'application/octet-stream'); r.end(Buffer.from(await u.arrayBuffer())); } catch { r.statusCode = 502; r.end(); }
  }); };
  return { name: 'landsd', configureServer: use, configurePreviewServer: use };
}
export default defineConfig(({ mode }) => ({ base: './', server: { watch: { ignored: ['**/data/raw*/**', '**/public/data/**'] } }, plugins: [landsd(loadEnv(mode, process.cwd(), 'LANDSD').LANDSD_KEY ?? '')], worker: { format: 'es' }, build: { target: 'es2023', chunkSizeWarningLimit: 900 }, test: { include: ['tests/*.test.ts'] } } as any));

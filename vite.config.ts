import fs from 'node:fs'; import { createHash } from 'node:crypto';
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
/** A short code that changes whenever any map file changes. */
let id: string | undefined; const dataId = () => (id ??= hashed());
function hashed() { const h = createHash('sha1'), walk = (d: string) => { for (const f of fs.readdirSync(d).sort()) { const p = `${d}/${f}`; if (fs.statSync(p).isDirectory()) walk(p); else h.update(p).update(fs.readFileSync(p)); } }; try { walk('public/data'); } catch { return ''; } return h.digest('hex').slice(0, 10); }
/** On a first visit the page asks for the road map and the code at once, instead of one after the other. On later visits the browser has them already. */
function early(): Plugin {
  return { name: 'early', apply: 'build', transformIndexHtml: { order: 'post', handler(html, c) {
    const all = Object.values(c.bundle ?? {}), need = new Set<string>(), take = (f: string) => { if (need.has(f)) return; need.add(f); const k = c.bundle?.[f]; if (k?.type === 'chunk') k.imports.forEach(take); };
    for (const k of all) if (k.type === 'chunk' && ['engine', 'controls', 'signs'].includes(k.name)) take(k.fileName);
    const v = dataId(), files = ['roads.bin', 'lanes.bin', 'decks.bin'].map(f => `data/${f}?v=${v}`), later = ['walls.bin', 'parapets.bin', 's/sym.bin', 's/boards.bin', 's/stops.json', 's/signs.json', 's/index.json', 'b/index.json'].map(f => `data/${f}?v=${v}`), work = all.map(k => k.fileName).filter(f => /tile\.worker.*\.js$/.test(f));
    const js = `if(self.caches&&!/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname))caches.has('hkdrive-map-${v}').then(function(h){if(h)return;var e=self.early={};${JSON.stringify(files)}.forEach(function(f){(e[f]=fetch(f)).catch(function(){})});${JSON.stringify([...later, ...work])}.forEach(function(f){fetch(f).then(function(r){return r.arrayBuffer()}).catch(function(){})})}).catch(function(){})`;
    /* after the character set, which has to come first, and before the styles, which scripts wait for */ const top = '<meta charset="utf-8">'; if (!html.includes(top)) throw new Error('index.html has no character set line');
    return { html: html.replace(top, () => `${top}<script>${js}</script>`), tags: [...need].filter(f => !html.includes(f)).map(f => ({ tag: 'link', attrs: { rel: 'modulepreload', crossorigin: true, href: './' + f }, injectTo: 'head' as const })) };
  } } };
}
export default defineConfig(({ mode, command }) => ({ base: './', define: { __DATA__: JSON.stringify(command === 'build' ? dataId() : '') }, server: { watch: { ignored: ['**/data/raw*/**', '**/public/data/**'] } }, plugins: [landsd(loadEnv(mode, process.cwd(), 'LANDSD').LANDSD_KEY ?? ''), early()], worker: { format: 'es' }, build: { target: 'es2023', chunkSizeWarningLimit: 900 }, test: { include: ['tests/*.test.ts'] } } as any));

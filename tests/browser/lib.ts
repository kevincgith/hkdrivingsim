import { chromium, type Browser, type Page } from 'playwright';
import { preview, createServer } from 'vite';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../..', import.meta.url));
/** Real Chrome with the real GPU. `built` serves dist, otherwise the dev server. */
export async function open(built: boolean, port = 0, outDir = 'dist') { const s = built ? await preview({ root, build: { outDir }, preview: { port: port || 4180, strictPort: false } }) : await (await createServer({ root, server: { port: port || 5199, hmr: false, watch: null }, logLevel: 'error' })).listen(); const url = s.resolvedUrls!.local[0]; const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }); return { url, browser, close: async () => { await browser.close(); await s.close(); } }; }
export async function page(b: Browser, url: string, w = 1280, h = 800, opt: object = {}): Promise<{ p: Page; errors: string[] }> { const c = await b.newContext({ viewport: { width: w, height: h }, ...opt }), p = await c.newPage(), errors: string[] = []; p.on('pageerror', e => errors.push(String(e))); p.on('console', m => { if (m.type() === 'error' && !/landsd|favicon/.test(m.text() + m.location().url)) errors.push(m.text()); }); await p.goto(url); return { p, errors }; }

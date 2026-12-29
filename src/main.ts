import './m8-app/style.css';
import { loadRoads, loadSpans } from './m1-data/graph';
import { App } from './m8-app/app';
import { h } from './m8-app/dom';
import { t } from './m8-app/i18n';
// The 3D engine is a separate download, started along with the road map, since the app opens straight into the city.
const parts = Promise.all([import('./m3-car/engine'), import('./m3-car/controls'), import('./m4-guide/signs')]); parts.catch(() => {});
const base = `${import.meta.env.BASE_URL}data/`;
try {
  const [map, spans, decks, gaps] = await Promise.all([loadRoads(base + 'roads.bin'), ...['lanes', 'decks', 'gaps'].map(f => loadSpans(`${base}${f}.bin`).catch(() => ({})))]); map.spans = spans; map.decks = decks; map.gaps = gaps;
  const app = new App(map, async () => { const [{ Engine }, { Controls }, { Labels }] = await parts; return [new Engine(document.querySelector<HTMLCanvasElement>('#world')!, map, base), new Controls(document.body), new Labels(map)]; });
  (window as any).sim = app;
  // Straight into the city. The menu holds the routes, tricky spots and quiz.
  app.free().catch(e => { console.error(e); app.home(); });
} catch (e) { document.querySelector('#screen')!.replaceChildren(h('div', { class: 'wrap' }, h('p', { class: 'aid', role: 'alert' }, `${t('fail')} ${(e as Error).message}`))); console.error(e); }

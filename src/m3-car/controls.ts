import type { Input } from './car';
const KEYS: Record<string, 'gas' | 'brake' | 'left' | 'right' | 'hand'> = { Space: 'hand', ArrowUp: 'gas', KeyW: 'gas', ArrowDown: 'brake', KeyS: 'brake', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
/** Keyboard and touch share one state. Touch buttons carry data-drive="gas|brake|left|right|hand". */
export class Controls {
  private on = new Map<string, Set<string>>(); onKey: (code: string) => void = () => {};
  constructor(root: HTMLElement) {
    const typing = (e: Event) => /^(INPUT|SELECT|TEXTAREA)$/.test((e.target as HTMLElement)?.tagName ?? '');
    addEventListener('keydown', e => { if (typing(e) || e.metaKey || e.ctrlKey || e.altKey) return; const k = KEYS[e.code]; if (k === 'hand') { if ((e.target as HTMLElement)?.tagName === 'BUTTON') return; e.preventDefault(); if (!e.repeat) this.onKey(e.code); this.set(k, 'k' + e.code, true); } else if (k) { e.preventDefault(); this.set(k, 'k' + e.code, true); } else if (!e.repeat) this.onKey(e.code); });
    addEventListener('keyup', e => { const k = KEYS[e.code]; if (k) this.set(k, 'k' + e.code, false); }); addEventListener('blur', () => this.on.clear());
    // On a phone, holding a finger down must not mark text, bring up a menu or show the magnifier.
    for (const t of ['selectstart', 'contextmenu'] as const) document.addEventListener(t, e => { const n = e.target as Node, el = n instanceof Element ? n : n?.parentElement; if (!el?.closest('input,textarea,select') && (t === 'selectstart' || matchMedia('(pointer: coarse)').matches)) e.preventDefault(); });
    root.querySelectorAll<HTMLElement>('[data-drive]').forEach(b => { const k = b.dataset.drive!; b.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); b.addEventListener('pointerdown', e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch { /* synthetic pointer */ } this.set(k, 'p' + e.pointerId, true); b.classList.add('down'); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) b.addEventListener(t, e => { this.set(k, 'p' + e.pointerId, false); b.classList.remove('down'); }); b.addEventListener('contextmenu', e => e.preventDefault()); });
  }
  private set(k: string, id: string, v: boolean) { let s = this.on.get(k); if (!s) this.on.set(k, s = new Set()); v ? s.add(id) : s.delete(id); }
  private is(k: string) { return this.on.get(k)?.size ? 1 : 0; }
  read(): Input { return { gas: this.is('gas'), brake: this.is('brake'), steer: this.is('right') - this.is('left'), hand: this.is('hand') }; }
  get active() { return [...this.on.values()].some(s => s.size); }
  clear() { this.on.clear(); }
}

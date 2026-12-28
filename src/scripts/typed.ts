/** Efek ketik untuk Typed.astro. Berhenti saat tak terlihat atau tab disembunyikan. */
import { reduceMotion } from './lib/env';
import { splashDone } from './splash';

const TYPE_MS = 48;
const ONCE_MS = 450; // label halaman: total durasi, berapa pun panjangnya

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

function mount(el: HTMLElement) {
  const full = el.querySelector<HTMLElement>('.typed-full')?.textContent?.trim() ?? '';
  if (!full) return;
  const live = document.createElement('span');
  live.className = 'typed-live';
  live.setAttribute('aria-hidden', 'true');
  const text = document.createTextNode('');
  const caret = document.createElement('span');
  caret.className = 'typed-caret';
  live.append(text, caret);
  el.append(live);
  el.classList.add('is-typed');

  let visible = false;
  let wake: (() => void) | null = null;
  const active = () => visible && !document.hidden;
  const poke = () => {
    if (!active()) return;
    wake?.();
    wake = null;
  };
  /** Jeda yang tidak berlanjut selama label tidak terlihat. */
  const pause = async (ms: number) => {
    await wait(ms);
    if (!active()) await new Promise<void>((resolve) => (wake = resolve));
  };
  document.addEventListener('visibilitychange', poke);
  new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    poke();
  }).observe(el);

  const type = async (word: string, ms: number) => {
    live.classList.add('is-busy');
    for (let i = 1; i <= word.length; i++) {
      text.data = word.slice(0, i);
      // Sedikit tidak rata, seperti tangan sungguhan.
      await pause(ms * (0.7 + Math.random() * 0.6));
    }
    live.classList.remove('is-busy');
  };
  void splashDone.then(async () => {
    await pause(250);
    await type(full, Math.min(TYPE_MS, ONCE_MS / full.length));
    await wait(1200);
    caret.remove();
  });
}

if (!reduceMotion && 'IntersectionObserver' in window) {
  document.querySelectorAll<HTMLElement>('[data-typed]').forEach(mount);
}

/** Efek ketik untuk Typed.astro. Berhenti saat tak terlihat atau tab disembunyikan. */
import { reduceMotion } from './lib/env';
import { splashDone } from './splash';

const SEP = ' — ';
const TYPE_MS = 48;
const ERASE_MS = 22;
const HOLD_MS = 1700; // satu frasa
const REST_MS = 7000; // teks lengkap
const ONCE_MS = 450; // label halaman: total durasi, berapa pun panjangnya

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

function mount(el: HTMLElement) {
  const full = el.querySelector<HTMLElement>('.typed-full')?.textContent?.trim() ?? '';
  if (!full) return;
  const phrases: string[] = JSON.parse(el.dataset.phrases ?? '[]');
  const cut = phrases.length ? full.indexOf(SEP) + SEP.length : 0;
  const prefix = full.slice(0, cut);

  const live = document.createElement('span');
  live.className = 'typed-live';
  live.setAttribute('aria-hidden', 'true');
  const text = document.createTextNode(prefix);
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
      text.data = prefix + word.slice(0, i);
      // Sedikit tidak rata, seperti tangan sungguhan.
      await pause(ms * (0.7 + Math.random() * 0.6));
    }
    live.classList.remove('is-busy');
  };
  const erase = async () => {
    live.classList.add('is-busy');
    while (text.data.length > prefix.length) {
      text.data = text.data.slice(0, -1);
      await pause(ERASE_MS);
    }
    live.classList.remove('is-busy');
  };

  void splashDone.then(async () => {
    await pause(250);
    if (!phrases.length) {
      await type(full, Math.min(TYPE_MS, ONCE_MS / full.length));
      await wait(1200);
      caret.remove();
      return;
    }
    for (;;) {
      for (const phrase of phrases) {
        await type(phrase, TYPE_MS);
        await pause(HOLD_MS);
        await erase();
      }
      await type(full.slice(cut), TYPE_MS);
      await pause(REST_MS);
      await erase();
    }
  });
}

if (!reduceMotion && 'IntersectionObserver' in window) {
  document.querySelectorAll<HTMLElement>('[data-typed]').forEach(mount);
}

/**
 * Kursor "probe": bingkai bidik kecil (empat sudut, bukan lingkaran) yang mengikuti
 * mouse dengan sedikit kelembaman. Di atas elemen ber-`data-cursor`, bingkai melebar
 * menjadi label mono; bila elemen punya `data-cursor-img`, label membawa pratinjau
 * gambarnya. Hanya untuk mouse presisi dan tanpa prefers-reduced-motion — di
 * selain itu kursor bawaan tidak disentuh sama sekali.
 */

import { finePointer, reduceMotion, spring2d } from './lib/env';

const el = document.querySelector<HTMLElement>('[data-probe]');
const tag = document.querySelector<HTMLElement>('[data-probe-tag]');

if (el && tag && finePointer && !reduceMotion) {
  const label = tag.querySelector<HTMLElement>('[data-probe-label]')!;
  const img = tag.querySelector<HTMLImageElement>('[data-probe-img]')!;
  // Kedua lapisan bergerak bersama dan berbagi kelas status.
  const layers = [el, tag];
  const toggle = (name: string, on: boolean) => layers.forEach((layer) => layer.classList.toggle(name, on));
  const root = document.documentElement;
  root.classList.add('has-probe');

  const follow = spring2d(
    (x, y) => {
      const t = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      el.style.transform = t;
      tag.style.transform = t;
    },
    { stiffness: 420, damping: 34 },
  );
  let seen = false;
  let current: HTMLElement | null = null;

  const setTarget = (next: HTMLElement | null) => {
    if (next === current) return;
    current = next;
    const text = next?.dataset.cursor;
    const src = next?.dataset.cursorImg;
    toggle('is-label', Boolean(text));
    toggle('is-image', Boolean(src));
    toggle('is-link', Boolean(next) && !text);
    // Teks lama dibiarkan sampai labelnya selesai memudar, supaya tidak menciut mendadak.
    if (text) label.textContent = text;
    if (src) {
      if (img.getAttribute('src') !== src) img.src = src;
      // Pratinjau ini tumbuh menjadi sampul halaman detail (shared element, lihat Base.astro).
      img.dataset.vtCover = next?.dataset.vtKey ?? '';
    } else {
      delete img.dataset.vtCover;
    }
  };

  document.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      follow.to(event.clientX, event.clientY);
      if (!seen) {
        // Muncul pertama kali langsung di bawah mouse, tanpa meluncur dari pojok.
        follow.jump(event.clientX, event.clientY);
        seen = true;
        toggle('is-on', true);
      }
      const hit = (event.target as Element | null)?.closest<HTMLElement>('[data-cursor], a, button');
      setTarget(hit ?? null);
    },
    { passive: true },
  );

  document.addEventListener('pointerdown', () => toggle('is-down', true));
  document.addEventListener('pointerup', () => toggle('is-down', false));
  document.documentElement.addEventListener('pointerleave', () => toggle('is-on', false));
  document.documentElement.addEventListener('pointerenter', () => seen && toggle('is-on', true));
}

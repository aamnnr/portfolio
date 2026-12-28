/**
 * Pratinjau sampul di indeks karya: gambar kecil yang mengikuti mouse di atas baris
 * ber-`data-cursor-img`. Kursor sistem tidak disentuh. Hanya untuk mouse presisi dan
 * tanpa prefers-reduced-motion; di layar sentuh sampulnya tampil di dalam baris.
 */

import { finePointer, reduceMotion, spring2d } from './lib/env';

const el = document.querySelector<HTMLElement>('[data-probe]');
const hasPreviews = document.querySelector('[data-cursor-img]') !== null;

if (el && hasPreviews && finePointer && !reduceMotion) {
  const img = el.querySelector<HTMLImageElement>('[data-probe-img]')!;
  // Redaman kritis: mengikuti mouse tanpa memantul.
  const follow = spring2d((x, y) => (el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`), {
    stiffness: 420,
    damping: 41,
  });
  let current: HTMLElement | null = null;

  const setTarget = (next: HTMLElement | null, x: number, y: number) => {
    if (next === current) return;
    // Muncul langsung di bawah mouse, tanpa meluncur dari posisi lama.
    if (!current) follow.jump(x, y);
    current = next;
    el.classList.toggle('is-image', Boolean(next));
    if (!next) {
      delete img.dataset.vtCover;
      return;
    }
    const src = next.dataset.cursorImg!;
    if (img.getAttribute('src') !== src) img.src = src;
    // Pratinjau ini tumbuh menjadi sampul halaman detail (shared element, lihat Base.astro).
    img.dataset.vtCover = next.dataset.vtKey ?? '';
  };

  document.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      setTarget((event.target as Element | null)?.closest<HTMLElement>('[data-cursor-img]') ?? null, event.clientX, event.clientY);
      if (current) follow.to(event.clientX, event.clientY);
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => setTarget(null, 0, 0));
}

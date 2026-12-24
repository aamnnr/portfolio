/**
 * Indeks "Karya terpilih" di beranda: menandai proyek yang sedang terlihat,
 * memperbarui penghitung 01 / 05, dan mengisi garis progres sepanjang daftar.
 * Tanpa JS, indeks tetap berupa daftar jangkar biasa.
 *
 * Dihitung dari posisi gulir, bukan IntersectionObserver: gulir cepat bisa
 * melompati satu proyek utuh di antara dua frame, dan observer lalu tidak
 * pernah melaporkannya.
 */

import { mountRoll, roll } from './lib/roll';

const root = document.querySelector<HTMLElement>('[data-work]');

if (root) {
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-work-link]'));
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-work-item]'));
  const bar = root.querySelector<HTMLElement>('[data-work-progress]');
  const counter = root.querySelector<HTMLElement>('[data-work-current]');
  const list = items[0]?.parentElement;
  const marker = root.querySelector<HTMLElement>('[data-work-marker]');
  let active = -1;
  if (counter) mountRoll(counter);

  const setActive = (i: number) => {
    if (i === active) return;
    active = i;
    const slug = items[i]?.dataset.workItem;
    links.forEach((link) => link.toggleAttribute('data-active', link.dataset.workLink === slug));
    if (counter) roll(counter, String(i + 1).padStart(2, '0'));
    // Satu penanda yang meluncur dari baris ke baris (layout animation).
    const link = links.find((l) => l.dataset.workLink === slug);
    if (marker && link) {
      marker.style.translate = `0 ${link.offsetTop}px`;
      marker.style.height = `${link.offsetHeight}px`;
    }
  };

  let queued = false;
  const update = () => {
    queued = false;
    const mid = window.innerHeight / 2;
    // Proyek aktif = yang terakhir bagian atasnya sudah melewati tengah layar.
    let i = 0;
    items.forEach((item, k) => {
      if (item.getBoundingClientRect().top <= mid) i = k;
    });
    setActive(i);
    if (bar && list) {
      const rect = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (mid - rect.top) / rect.height));
      bar.style.transform = `scaleX(${p.toFixed(3)})`;
    }
  };

  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

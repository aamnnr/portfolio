/**
 * Elemen muncul saat masuk viewport: fade + naik, stagger, dan pindaian gambar. Kurva dan durasinya di styles/motion.css.
 * Semuanya progresif: tanpa JS halaman tetap lengkap (lihat `.no-js .reveal`).
 */
import { reduceMotion } from './lib/env';

// `.stagger` memunculkan anak-anaknya berurutan; `.scan` membuka gambar dari atas;
// `.accent` menggambar garis ukurnya.
const revealables = document.querySelectorAll<HTMLElement>('.reveal, .stagger, .scan, .accent');

document.querySelectorAll<HTMLElement>('.stagger').forEach((group) => {
  // Urutan dibatasi supaya butir terakhir daftar panjang tidak menunggu lebih dari ±0,6 detik.
  Array.from(group.children).forEach((child, i) =>
    (child as HTMLElement).style.setProperty('--i', String(Math.min(i, 9))),
  );
});

/** Gambar pindaian menunggu berkasnya termuat; sementara itu bingkainya berpendar (skeleton). */
const show = (el: HTMLElement) => {
  const img = el.classList.contains('scan') ? el.querySelector('img') : null;
  if (!img || img.complete) {
    el.classList.add('is-visible');
    return;
  }
  el.classList.add('is-waiting');
  const ready = () => {
    el.classList.remove('is-waiting');
    el.classList.add('is-visible');
  };
  img.addEventListener('load', ready, { once: true });
  img.addEventListener('error', ready, { once: true });
};

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealables.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        show(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      }
    },
    // threshold 0: elemen yang lebih tinggi dari viewport (mis. daftar proyek di
    // layar ponsel) tidak akan pernah mencapai rasio irisan > 0, jadi rasio apa
    // pun selain 0 membuatnya terkunci pada opacity 0.
    { rootMargin: '0px 0px -12% 0px', threshold: 0 },
  );
  // Gambar yang terpotong habis oleh clip-path dianggap "tak terlihat" oleh pemuat lazy
  // browser dan tidak pernah diunduh. Jadi unduhannya dipicu di sini, satu layar lebih awal.
  const fetcher = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.querySelector('img')?.setAttribute('loading', 'eager');
        fetcher.unobserve(entry.target);
      }
    },
    { rootMargin: '100% 0px' },
  );
  document.querySelectorAll('.scan').forEach((el) => fetcher.observe(el));

  revealables.forEach((el) => observer.observe(el));
}

/* Jam Klaten (UTC +7) --------------------------------------------------- */

// Waktu berjalan tiap menit. Format mengikuti permintaan: 2:35 p.m. UTC +7.
// Pembaruan diselaraskan ke pergantian menit supaya angka tidak telat satu menit.
const localTime = document.querySelector<HTMLTimeElement>('[data-local-time]');

if (localTime) {
  const clock = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const render = () => {
    const now = new Date();
    const parts = clock.formatToParts(now);
    const hour = parts.find((part) => part.type === 'hour')?.value ?? '--';
    const minute = parts.find((part) => part.type === 'minute')?.value ?? '--';
    const meridiem =
      parts.find((part) => part.type === 'dayPeriod')?.value.toUpperCase() === 'PM' ? 'p.m.' : 'a.m.';
    localTime.textContent = `${hour}:${minute} ${meridiem} UTC +7`;
    localTime.dateTime = now.toISOString();
  };

  render();

  const now = new Date();
  const msToNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

  window.setTimeout(() => {
    render();
    window.setInterval(render, 60_000);
  }, msToNextMinute);
}

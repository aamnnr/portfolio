/**
 * Splash screen + preloader kunjungan pertama (Splash.astro).
 *
 * Kelas `splash` dipasang skrip inline di <head> sekali per sesi tab, sebelum paint
 * pertama. Persentasenya mengikuti muatan nyata (font, lalu seluruh aset awal) dengan
 * batas waktu, supaya jaringan lambat tidak pernah menahan pengunjung.
 * Keluar: latar tergulung ke atas dan nama terbang ke tempatnya di header (shared element).
 * Klik, tombol, atau gulir melewatinya.
 *
 * `splashDone` ditunggu reveal.ts dkk. agar animasi hero tidak habis di balik splash.
 */
import { springEase } from './lib/env';
import { roll, mountRoll } from './lib/roll';

const MIN_MS = 1100; // cukup untuk melihat tanda tergambar
const CAP_MS = 2200; // paling lama menunggu aset

const root = document.documentElement;
const el = document.querySelector<HTMLElement>('[data-splash]');

function run(splash: HTMLElement): Promise<void> {
  const bar = splash.querySelector<HTMLElement>('[data-splash-bar]')!;
  const pct = splash.querySelector<HTMLElement>('[data-splash-pct]')!;
  const name = splash.querySelector<HTMLElement>('[data-splash-name]')!;
  const brand = document.querySelector<HTMLElement>('[data-brand]');
  mountRoll(pct);

  // Dihitung sejak splash pertama kali tergambar (CSS), bukan sejak skrip ini siap:
  // di ponsel lambat jaraknya bisa lebih dari satu detik.
  const t0 = performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? performance.now();
  let loaded = 0.1;
  let skipped = false;
  void document.fonts.ready.then(() => (loaded += 0.4));
  if (document.readyState === 'complete') loaded += 0.5;
  else window.addEventListener('load', () => (loaded += 0.5), { once: true });

  const skip = () => (skipped = true);
  const skipEvents = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
  skipEvents.forEach((type) => window.addEventListener(type, skip, { passive: true }));

  return new Promise((resolve) => {
    let shown = 0;
    let lastRoll = 0;

    const leave = () => {
      skipEvents.forEach((type) => window.removeEventListener(type, skip));
      bar.style.transform = 'scaleX(1)';
      roll(pct, '100');

      const done = () => {
        root.classList.remove('splash', 'splash-leaving');
        splash.remove();
      };
      try {
        root.classList.add('splash-leaving'); // isi selain nama memudar (motion.css)
        if (brand) {
          const from = name.getBoundingClientRect();
          const to = brand.getBoundingClientRect();
          name.animate(
            [
              { transform: 'none' },
              { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.height / from.height})` },
            ],
            { duration: 750, delay: 120, easing: springEase('--spring-smooth'), fill: 'both' },
          );
        }
        const sheet = splash.querySelector<HTMLElement>('[data-splash-sheet]')!;
        sheet
          .animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], {
            duration: 750,
            delay: 120,
            easing: 'cubic-bezier(0.76, 0, 0.24, 1)',
            fill: 'both',
          })
          .finished.then(done, done);
      } catch {
        done();
      }
      window.setTimeout(resolve, 420); // hero mulai saat tirai sudah separuh naik
    };

    const tick = (now: number) => {
      const t = now - t0;
      const ready = skipped || t >= CAP_MS || (loaded >= 0.99 && t >= MIN_MS);
      // Waktu ikut mendorong angka agar tidak tampak macet saat menunggu satu berkas besar.
      const goal = ready ? 1 : Math.min(0.96, Math.max(loaded * Math.min(1, t / MIN_MS), (t / CAP_MS) * 0.9));
      shown += (goal - shown) * (ready ? 0.4 : 0.12);
      bar.style.transform = `scaleX(${shown.toFixed(3)})`;
      if (now - lastRoll > 140) {
        lastRoll = now;
        roll(pct, String(Math.min(99, Math.round(shown * 100))).padStart(3, '0'));
      }
      if (ready) leave();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

export const splashDone: Promise<void> = el && root.classList.contains('splash') ? run(el) : Promise.resolve();

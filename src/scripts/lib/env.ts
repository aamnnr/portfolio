/** Preferensi pengguna & kurva spring yang dipakai bersama semua skrip motion. */
export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const FALLBACK = 'cubic-bezier(0.22, 1, 0.36, 1)';
const linearOk = CSS.supports('transition-timing-function', 'linear(0, 1)');

/** Baca kurva spring dari token CSS (motion.css) supaya CSS dan JS memakai fisika yang sama. */
export function springEase(name: '--spring' | '--spring-bouncy' | '--spring-smooth' = '--spring'): string {
  if (!linearOk) return FALLBACK;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || FALLBACK;
}

/**
 * Spring 2D yang bisa disela: target boleh berubah di tengah jalan tanpa kehilangan
 * kecepatan. Loop rAF berhenti sendiri begitu diam, dan tidak bergantung pada fps layar.
 */
export function spring2d(
  onFrame: (x: number, y: number) => void,
  { stiffness = 320, damping = 30 }: { stiffness?: number; damping?: number } = {},
) {
  const pos = { x: 0, y: 0 };
  const vel = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  let running = false;
  let last = 0;

  const tick = (now: number) => {
    let dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    // Langkah kecil menjaga simulasi stabil di layar 60 Hz maupun saat frame terlewat.
    while (dt > 0) {
      const h = Math.min(dt, 1 / 120);
      for (const k of ['x', 'y'] as const) {
        vel[k] += (stiffness * (target[k] - pos[k]) - damping * vel[k]) * h;
        pos[k] += vel[k] * h;
      }
      dt -= h;
    }
    const still =
      Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) < 0.1 && Math.abs(vel.x) + Math.abs(vel.y) < 2;
    if (still) {
      pos.x = target.x;
      pos.y = target.y;
      vel.x = vel.y = 0;
      running = false;
    }
    onFrame(pos.x, pos.y);
    if (!still) requestAnimationFrame(tick);
  };

  return {
    to(x: number, y: number) {
      target.x = x;
      target.y = y;
      if (running) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(tick);
    },
    jump(x: number, y: number) {
      pos.x = target.x = x;
      pos.y = target.y = y;
      vel.x = vel.y = 0;
      onFrame(x, y);
    },
  };
}

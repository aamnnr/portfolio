/** Progres gulir di tepi bawah header dan garis waktu yang tergambar mengikuti gulir. */
import { reduceMotion } from './lib/env';

/* Progres gulir + garis waktu ------------------------------------------------ */

const progress = document.querySelector<HTMLElement>('[data-scroll-progress]');
const timeline = document.querySelector<HTMLElement>('[data-timeline]');
const timelineLine = timeline?.querySelector<HTMLElement>('[data-timeline-line]') ?? null;

function onScroll() {
  const y = window.scrollY;
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  }
  if (timeline && timelineLine) {
    // Ujung garis mengikuti titik 60% tinggi layar, tempat mata biasanya membaca.
    const rect = timeline.getBoundingClientRect();
    const p = reduceMotion ? 1 : (window.innerHeight * 0.6 - rect.top) / rect.height;
    timelineLine.style.transform = `scaleY(${Math.min(1, Math.max(0, p)).toFixed(4)})`;
  }
}

let scrollQueued = false;
window.addEventListener(
  'scroll',
  () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      scrollQueued = false;
      onScroll();
    });
  },
  { passive: true },
);
window.addEventListener('resize', onScroll, { passive: true });
onScroll();

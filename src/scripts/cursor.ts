/**
 * Kursor "probe": bingkai bidik kecil (empat sudut, bukan lingkaran) yang mengikuti
 * mouse dengan sedikit kelembaman. Di atas elemen ber-`data-cursor`, bingkai melebar
 * menjadi label mono; bila elemen punya `data-cursor-img`, label membawa pratinjau
 * gambarnya. Hanya untuk mouse presisi dan tanpa prefers-reduced-motion — di
 * selain itu kursor bawaan tidak disentuh sama sekali.
 */

const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = document.querySelector<HTMLElement>('[data-probe]');
const tag = document.querySelector<HTMLElement>('[data-probe-tag]');

if (el && tag && fine && !reduce) {
  const label = tag.querySelector<HTMLElement>('[data-probe-label]')!;
  const img = tag.querySelector<HTMLImageElement>('[data-probe-img]')!;
  // Kedua lapisan bergerak bersama dan berbagi kelas status.
  const layers = [el, tag];
  const toggle = (name: string, on: boolean) => layers.forEach((layer) => layer.classList.toggle(name, on));
  const root = document.documentElement;
  root.classList.add('has-probe');

  const target = { x: -100, y: -100 };
  const pos = { x: -100, y: -100 };
  let running = false;
  let seen = false;
  let current: HTMLElement | null = null;

  const render = () => {
    pos.x += (target.x - pos.x) * 0.22;
    pos.y += (target.y - pos.y) * 0.22;
    const t = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
    el.style.transform = t;
    tag.style.transform = t;
    if (Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1) {
      running = false;
      return;
    }
    requestAnimationFrame(render);
  };

  const kick = () => {
    if (running) return;
    running = true;
    requestAnimationFrame(render);
  };

  const setTarget = (next: HTMLElement | null) => {
    if (next === current) return;
    current = next;
    const text = next?.dataset.cursor;
    const src = next?.dataset.cursorImg;
    toggle('is-label', Boolean(text));
    toggle('is-image', Boolean(src));
    toggle('is-link', Boolean(next) && !text);
    label.textContent = text ?? '';
    if (src) {
      if (img.getAttribute('src') !== src) img.src = src;
    }
  };

  document.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!seen) {
        // Muncul pertama kali langsung di bawah mouse, tanpa meluncur dari pojok.
        pos.x = target.x;
        pos.y = target.y;
        seen = true;
        toggle('is-on', true);
      }
      const hit = (event.target as Element | null)?.closest<HTMLElement>('[data-cursor], a, button');
      setTarget(hit ?? null);
      kick();
    },
    { passive: true },
  );

  document.addEventListener('pointerdown', () => toggle('is-down', true));
  document.addEventListener('pointerup', () => toggle('is-down', false));
  document.documentElement.addEventListener('pointerleave', () => toggle('is-on', false));
  document.documentElement.addEventListener('pointerenter', () => seen && toggle('is-on', true));
}

// Menjadikan file ini modul: variabelnya tidak berbagi scope global dengan skrip lain.
export {};

/**
 * Penyaring kategori di indeks karya, dengan tiga gerakan sekaligus:
 * baris yang tersaring keluar dulu (exit), baris yang tinggal meluncur ke tempat
 * barunya (layout/FLIP), lalu baris yang kembali masuk berurutan (stagger).
 * Klik beruntun aman: animasi yang belum selesai dibereskan sebelum menghitung ulang.
 */
import { reduceMotion, springEase } from './lib/env';
import { mountRoll, roll } from './lib/roll';

const root = document.querySelector<HTMLElement>('[data-filter-root]');

if (root) {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-project]'));
  const list = items[0]?.parentElement ?? null;
  const shownEl = root.querySelector<HTMLElement>('[data-filter-shown]');
  const empty = root.querySelector<HTMLElement>('[data-filter-empty]');
  const group = root.querySelector<HTMLElement>('[data-filter-group]');
  const pill = root.querySelector<HTMLElement>('[data-filter-pill]');

  /* Pil tinta yang berpindah dari satu tombol ke tombol lain */
  const movePill = (animate: boolean) => {
    const active = buttons.find((b) => b.getAttribute('aria-pressed') === 'true');
    if (!pill || !active) return;
    pill.style.transition = animate ? '' : 'none';
    pill.style.translate = `${active.offsetLeft}px ${active.offsetTop}px`;
    pill.style.width = `${active.offsetWidth}px`;
    pill.style.height = `${active.offsetHeight}px`;
  };
  if (group && pill) {
    movePill(false);
    group.classList.add('has-pill');
    new ResizeObserver(() => movePill(false)).observe(group);
  }

  if (shownEl) mountRoll(shownEl);

  let settle: (() => void) | null = null;

  const apply = (key: string) => {
    settle?.();
    const matches = (item: HTMLElement) => key === 'all' || (item.dataset.categories ?? '').split(' ').includes(key);
    const total = items.filter(matches).length;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === key)));
    movePill(true);
    if (shownEl) roll(shownEl, String(total).padStart(String(items.length).length, '0'));

    if (reduceMotion || !list) {
      items.forEach((item) => (item.hidden = !matches(item)));
      empty?.toggleAttribute('hidden', total > 0);
      return;
    }

    const before = new Map(items.filter((i) => !i.hidden).map((i) => [i, i.offsetTop]));
    const heightBefore = list.offsetHeight;
    const leaving = items.filter((i) => !i.hidden && !matches(i));
    const entering = items.filter((i) => i.hidden && matches(i));

    // Yang keluar dilepas dari alur di posisi terakhirnya, supaya yang lain bisa menutup celah.
    leaving.forEach((i) => Object.assign(i.style, { position: 'absolute', top: `${before.get(i)}px`, left: '0', right: '0' }));
    entering.forEach((i) => (i.hidden = false));
    empty?.toggleAttribute('hidden', total > 0);

    const running: Animation[] = [];
    let entered = 0;
    for (const item of items) {
      if (!matches(item)) continue;
      const was = before.get(item);
      if (was === undefined) {
        running.push(
          item.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], {
            duration: 620,
            delay: 90 + Math.min(entered++, 8) * 40,
            easing: springEase(),
            fill: 'backwards',
          }),
        );
      } else if (was !== item.offsetTop) {
        running.push(
          item.animate([{ transform: `translateY(${was - item.offsetTop}px)` }, { transform: 'none' }], {
            duration: 700,
            easing: springEase(),
          }),
        );
      }
    }
    leaving.forEach((item) =>
      running.push(
        item.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(-14px)' }], {
          duration: 200,
          easing: 'cubic-bezier(0.4, 0, 1, 1)',
          fill: 'forwards',
        }),
      ),
    );
    running.push(
      list.animate([{ height: `${heightBefore}px` }, { height: `${list.offsetHeight}px` }], {
        duration: 600,
        easing: springEase('--spring-smooth'),
      }),
    );

    const finish = () => {
      if (settle !== finish) return;
      settle = null;
      running.forEach((a) => a.cancel());
      leaving.forEach((i) => {
        i.hidden = true;
        Object.assign(i.style, { position: '', top: '', left: '', right: '' });
      });
    };
    settle = finish;
    void Promise.allSettled(running.map((a) => a.finished)).then(finish);
  };

  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      if (b.getAttribute('aria-pressed') !== 'true') apply(b.dataset.filter!);
    }),
  );
}

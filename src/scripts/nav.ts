/**
 * Header & perpindahan halaman:
 * - garis penanda menu yang meluncur ke tautan yang disorot (layout animation),
 * - menu ponsel dengan animasi masuk dan keluar,
 * - tema yang menyebar dari tombolnya,
 * - preloader antarhalaman bila navigasi terasa lambat.
 */
import { finePointer, reduceMotion, EASE } from './lib/env';

const root = document.documentElement;

/* Penanda menu ------------------------------------------------------------ */

const list = document.querySelector<HTMLElement>('[data-nav-list]');
const marker = document.querySelector<HTMLElement>('[data-nav-marker]');

if (list && marker && finePointer && !reduceMotion) {
  const links = Array.from(list.querySelectorAll<HTMLAnchorElement>('a'));
  const current = links.find((link) => link.getAttribute('aria-current') === 'page') ?? null;

  // Garis tinggal di dalam <ul>; tautan aktif sudah punya garisnya sendiri dari CSS
  // (tetap benar tanpa JS), jadi garis bergerak ini hanya tampil selama menu disorot.
  const place = (link: HTMLAnchorElement) => {
    marker.style.translate = `${link.offsetLeft}px 0`;
    marker.style.width = `${link.offsetWidth}px`;
  };
  const show = (link: HTMLAnchorElement) => {
    if (!list.classList.contains('is-roaming')) {
      marker.style.transition = 'none';
      place(current ?? link);
      void marker.offsetWidth;
      marker.style.transition = '';
      list.classList.add('is-roaming');
    }
    place(link);
  };
  links.forEach((link) => {
    link.addEventListener('pointerenter', () => show(link));
    link.addEventListener('focus', () => link.matches(':focus-visible') && show(link));
  });
  let settle = 0;
  const rest = () => {
    if (current) place(current);
    window.clearTimeout(settle);
    settle = window.setTimeout(() => list.classList.remove('is-roaming'), current ? 380 : 0);
  };
  list.addEventListener('pointerenter', () => window.clearTimeout(settle));
  list.addEventListener('pointerleave', rest);
  list.addEventListener('focusout', (event) => !list.contains(event.relatedTarget as Node | null) && rest());
}

/* Menu ponsel ------------------------------------------------------------- */

const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menuPanel = document.querySelector<HTMLElement>('[data-menu-panel]');

if (menuButton && menuPanel) {
  let anim: Animation | null = null;
  const isOpen = () => menuButton.getAttribute('aria-expanded') === 'true';

  const setOpen = (open: boolean) => {
    if (open === isOpen()) return;
    menuButton.setAttribute('aria-expanded', String(open)); // ikon hamburger ↔ silang lewat CSS
    document.body.style.overflow = open ? 'hidden' : '';
    anim?.cancel();
    if (open) menuPanel.hidden = false;
    if (reduceMotion) {
      menuPanel.hidden = !open;
      return;
    }
    const shut = { clipPath: 'inset(0 0 100% 0)' };
    const full = { clipPath: 'inset(0 0 0% 0)' };
    const next = menuPanel.animate(open ? [shut, full] : [full, shut], {
      duration: open ? 520 : 220,
      easing: open ? EASE : 'cubic-bezier(0.4, 0, 1, 1)',
      fill: 'both',
    });
    anim = next;
    if (open) {
      menuPanel.querySelectorAll('li').forEach((item, i) =>
        item.animate([{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }], {
          duration: 520,
          delay: 50 + i * 45,
          easing: EASE,
          fill: 'backwards',
        }),
      );
    }
    next.onfinish = () => {
      if (!open) menuPanel.hidden = true;
      next.cancel();
    };
  };

  menuButton.addEventListener('click', () => setOpen(!isOpen()));
  menuPanel.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      menuButton.focus();
    }
  });
  // Layar melebar ke tata letak desktop (mis. ponsel diputar): panelnya hilang lewat CSS,
  // jadi kunci gulirnya harus ikut dilepas.
  window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}

/* Tema -------------------------------------------------------------------- */

let themeRuns = 0;

document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) => {
  const sync = () => button.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  sync();

  const swap = () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* penyimpanan diblokir — tema tetap berlaku untuk sesi ini */
    }
    sync();
  };

  button.addEventListener('click', () => {
    if (reduceMotion || !document.startViewTransition) {
      swap();
      return;
    }
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const run = ++themeRuns;
    root.classList.add('vt-theme');
    const vt = document.startViewTransition(swap);
    vt.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
        ),
      )
      .catch(() => {
        /* transisi dilewati (mis. klik beruntun) — temanya tetap sudah berganti */
      });
    void vt.finished.finally(() => {
      if (run === themeRuns) root.classList.remove('vt-theme');
    });
  });
});

/* Preloader antarhalaman --------------------------------------------------- */

// Hanya muncul bila halaman tujuan belum siap dalam 180 ms; navigasi cepat tidak berkedip.
let loaderTimer = 0;
const stopLoader = () => {
  window.clearTimeout(loaderTimer);
  root.classList.remove('is-loading');
};

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element | null)?.closest?.('a');
  if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin) return;
  if (url.pathname === location.pathname && url.search === location.search) return; // jangkar di halaman ini
  window.clearTimeout(loaderTimer);
  loaderTimer = window.setTimeout(() => root.classList.add('is-loading'), 180);
});
window.addEventListener('pagehide', stopLoader);
window.addEventListener('pageshow', stopLoader);

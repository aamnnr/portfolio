/**
 * Reveal halus saat elemen masuk viewport, plus penanda section aktif di nav.
 * Semuanya progresif: tanpa JS halaman tetap lengkap (lihat `.no-js .reveal`).
 */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Judul yang naik kata demi kata ---------------------------------------- */

// Setiap kata dibungkus dua span: luar memotong (overflow hidden), dalam naik dari bawah.
// Struktur di dalam judul (mis. span .accent) dipertahankan; hanya node teks yang dipecah.
// Dengan prefers-reduced-motion judul dibiarkan utuh.
const splitWords = (el: HTMLElement) => {
  let n = 0;
  const walk = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        for (const part of parts) {
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            frag.append(part);
            continue;
          }
          const outer = document.createElement('span');
          outer.className = 'sw';
          const inner = document.createElement('span');
          inner.className = 'sw-i';
          inner.style.setProperty('--w', String(n++));
          inner.textContent = part;
          outer.append(inner);
          frag.append(outer);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    }
  };
  walk(el);
  el.classList.add('is-split');
};

// Judul disembunyikan oleh CSS sampai ditandai `.is-split`, supaya tidak berkedip utuh
// lalu menghilang sebelum animasinya mulai.
document
  .querySelectorAll<HTMLElement>('[data-split]')
  .forEach((el) => (reduceMotion ? el.classList.add('is-split') : splitWords(el)));

// `.stagger` memunculkan anak-anaknya berurutan; `.scan` membuka gambar dari atas;
// `[data-split]` menaikkan kata-kata judul; `.accent` menggambar garis ukurnya.
const revealables = document.querySelectorAll<HTMLElement>('.reveal, .stagger, .scan, [data-split], .accent');

document.querySelectorAll<HTMLElement>('.stagger').forEach((group) => {
  Array.from(group.children).forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(i)));
});

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealables.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    // threshold 0: elemen yang lebih tinggi dari viewport (mis. daftar proyek di
    // layar ponsel) tidak akan pernah mencapai rasio irisan > 0, jadi rasio apa
    // pun selain 0 membuatnya terkunci pada opacity 0.
    { rootMargin: '0px 0px -12% 0px', threshold: 0 },
  );
  revealables.forEach((el) => observer.observe(el));
}

/* Tema ------------------------------------------------------------------- */

const root = document.documentElement;

document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) => {
  const sync = () => {
    const dark = root.getAttribute('data-theme') === 'dark';
    button.setAttribute('aria-pressed', String(dark));
  };
  sync();
  button.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* penyimpanan diblokir — tema tetap berlaku untuk sesi ini */
    }
    sync();
  });
});

/* Penyaring kategori proyek ---------------------------------------------- */

const filterRoot = document.querySelector<HTMLElement>('[data-filter-root]');

if (filterRoot) {
  const buttons = Array.from(filterRoot.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const items = Array.from(filterRoot.querySelectorAll<HTMLElement>('[data-project]'));
  const counter = filterRoot.querySelector<HTMLElement>('[data-filter-count]');
  const empty = filterRoot.querySelector<HTMLElement>('[data-filter-empty]');
  const template = counter?.textContent?.trim().split(/\s+/) ?? [];
  // "Showing 12 of 12" → simpan kata pembuka dan kata penghubungnya.
  const showingWord = template[0] ?? 'Showing';
  const ofWord = template[2] ?? 'of';

  const apply = (key: string) => {
    let shown = 0;
    for (const item of items) {
      const cats = (item.dataset.categories ?? '').split(' ');
      const on = key === 'all' || cats.includes(key);
      item.toggleAttribute('hidden', !on);
      if (on) shown++;
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === key));
    }
    if (counter) counter.textContent = `${showingWord} ${shown} ${ofWord} ${items.length}`;
    empty?.toggleAttribute('hidden', shown > 0);
  };

  for (const button of buttons) {
    button.addEventListener('click', () => apply(button.dataset.filter!));
  }
}

/* Menu mobile ------------------------------------------------------------ */

const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menuPanel = document.querySelector<HTMLElement>('[data-menu-panel]');

if (menuButton && menuPanel) {
  const setOpen = (open: boolean) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuPanel.toggleAttribute('hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuButton.addEventListener('click', () => {
    setOpen(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  menuPanel.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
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

// Menjadikan file ini modul: variabelnya tidak berbagi scope global dengan skrip lain.
export {};

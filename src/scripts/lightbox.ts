/**
 * Perbesar gambar proyek (shared element): gambar terangkat dari halaman ke tengah
 * layar dengan spring, dan kembali ke tempat asalnya saat ditutup. Memakai <dialog>
 * supaya fokus, Esc, dan pembaca layar ditangani browser.
 */
import { reduceMotion, springEase } from './lib/env';

const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');

if (dialog) {
  const stage = dialog.querySelector<HTMLElement>('[data-lightbox-stage]')!;
  const caption = dialog.querySelector<HTMLElement>('[data-lightbox-caption]')!;
  let source: HTMLImageElement | null = null;
  let opener: HTMLElement | null = null;
  let closing = false;

  /** Transformasi yang meletakkan stage tepat di atas gambar asal. */
  const onto = (img: HTMLImageElement) => {
    const a = img.getBoundingClientRect();
    const b = stage.getBoundingClientRect();
    return `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`;
  };

  const finishClose = () => {
    if (source) source.style.visibility = '';
    source = null;
    closing = false;
    dialog.classList.remove('is-open');
    dialog.close();
    stage.replaceChildren();
    opener?.focus({ preventScroll: true });
  };

  const open = (button: HTMLElement) => {
    const img = button.querySelector('img');
    if (!img || dialog.open) return;
    source = img;
    opener = button;
    // Salin <picture>-nya: format dan srcset sama, hanya diminta selebar layar.
    const copy = (img.closest('picture') ?? img).cloneNode(true) as HTMLElement;
    copy.querySelectorAll('source').forEach((s) => (s.sizes = '100vw'));
    const big = copy instanceof HTMLImageElement ? copy : copy.querySelector('img')!;
    big.sizes = '100vw';
    big.loading = 'eager';
    big.removeAttribute('style');
    big.removeAttribute('data-vt-cover');
    big.className = 'lightbox-img';

    const w = Number(img.getAttribute('width')) || img.naturalWidth;
    const h = Number(img.getAttribute('height')) || img.naturalHeight;
    stage.style.setProperty('--w', String(w));
    stage.style.setProperty('--h', String(h));
    // Versi kecil yang sudah termuat menjadi latar sampai versi besarnya siap.
    stage.style.backgroundImage = `url("${img.currentSrc}")`;
    stage.replaceChildren(copy);
    caption.textContent = button.dataset.caption ?? '';

    dialog.showModal();
    dialog.classList.add('is-open');
    if (reduceMotion) return;
    const from = onto(img);
    img.style.visibility = 'hidden';
    stage.animate([{ transform: from }, { transform: 'none' }], { duration: 620, easing: springEase() });
  };

  const close = () => {
    if (!dialog.open || closing) return;
    if (reduceMotion || !source) {
      finishClose();
      return;
    }
    closing = true;
    dialog.classList.remove('is-open');
    stage
      .animate([{ transform: 'none' }, { transform: onto(source) }], {
        duration: 380,
        easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
        fill: 'forwards',
      })
      .finished.then((a) => {
        finishClose();
        a.cancel();
      });
  };

  document.querySelectorAll<HTMLElement>('[data-zoom]').forEach((b) => b.addEventListener('click', () => open(b)));
  dialog.addEventListener('click', close); // klik di mana saja, termasuk tombol tutup
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });
}

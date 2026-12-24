/**
 * Rolling number: tiap digit adalah kolom 0–9 yang berputar ke angkanya seperti
 * odometer. Karakter non-digit (":", "p.m.") tetap diam. Pembaca layar hanya
 * membaca teks aslinya; kolom-kolomnya aria-hidden.
 */
import { reduceMotion } from './env';

type Host = { sr: HTMLElement; row: HTMLElement };
const hosts = new WeakMap<HTMLElement, Host>();

const isDigit = (ch: string) => ch >= '0' && ch <= '9' && ch.length === 1;
// Dua putaran 0–9: kemunculan pertama memutar satu putaran penuh sebelum berhenti.
const STRIP = '0123456789'.repeat(2).split('').join('\n');

function column(ch: string): HTMLElement {
  const col = document.createElement('span');
  if (!isDigit(ch)) {
    col.className = 'roll-char';
    col.textContent = ch;
    return col;
  }
  col.className = 'roll-col';
  const sizer = document.createElement('span');
  sizer.className = 'roll-sizer';
  sizer.textContent = '0';
  const strip = document.createElement('span');
  strip.className = 'roll-strip';
  strip.textContent = STRIP;
  col.append(sizer, strip);
  return col;
}

const setDigit = (col: Element, index: number) => (col as HTMLElement).style.setProperty('--d', String(index));

/** Siapkan elemen. `spin` memulai semua digit dari 0 agar bisa berputar saat `roll` dipanggil. */
export function mountRoll(el: HTMLElement, spin = false): void {
  if (reduceMotion || hosts.has(el)) return;
  const text = el.textContent?.trim() ?? '';
  const sr = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = text;
  const row = document.createElement('span');
  row.className = 'roll-row';
  row.setAttribute('aria-hidden', 'true');
  for (const ch of text) {
    const col = column(ch);
    if (isDigit(ch)) setDigit(col, spin ? 0 : Number(ch));
    row.append(col);
  }
  el.classList.add('roll');
  el.replaceChildren(sr, row);
  hosts.set(el, { sr, row });
}

/** Putar ke teks baru. Kolom disejajarkan dari kanan, jadi satuan selalu bertemu satuan. */
export function roll(el: HTMLElement, text: string, fullTurn = false): void {
  if (reduceMotion) {
    el.textContent = text;
    return;
  }
  mountRoll(el);
  const { sr, row } = hosts.get(el)!;
  if (sr.textContent !== text) sr.textContent = text;

  const chars = Array.from(text);
  while (row.children.length > chars.length) row.firstElementChild!.remove();
  while (row.children.length < chars.length) {
    const col = column('0');
    setDigit(col, 0);
    row.prepend(col);
  }
  chars.forEach((ch, i) => {
    let col = row.children[i];
    const digitCol = col.classList.contains('roll-col');
    if (digitCol !== isDigit(ch)) {
      const next = column(ch);
      if (isDigit(ch)) setDigit(next, 0);
      col.replaceWith(next);
      col = next;
    }
    if (!isDigit(ch)) {
      if (col.textContent !== ch) col.textContent = ch;
      return;
    }
    (col as HTMLElement).style.setProperty('--k', String(chars.length - 1 - i));
  });
  // Paksa posisi awal terhitung dulu; tanpa ini kolom baru melompat, bukan berputar.
  void row.offsetWidth;
  chars.forEach((ch, i) => {
    if (isDigit(ch)) setDigit(row.children[i], Number(ch) + (fullTurn ? 10 : 0));
  });
}

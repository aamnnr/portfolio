/**
 * Potret dot-matrix interaktif (lihat DotPortrait.astro).
 *
 * Titik tidak pernah berubah ukuran atau bergeser karena interaksi — yang berubah hanya
 * warnanya (tinta → oksida), supaya wajah tetap utuh:
 * - Cetak: saat pertama terlihat, titik muncul baris demi baris di bawah garis pindai.
 * - Hover (mouse): titik di sekitar kursor menghangat jadi oksida lalu mendingin perlahan,
 *   meninggalkan jejak seperti ujung pena plotter. Readout menampilkan sel & cakupan tinta.
 * - Klik/tap: cincin oksida merambat dari titik sentuh.
 * - Diam: setiap beberapa detik garis pindai menyapu turun dan mewarnai baris yang dilewati,
 *   seperti alat ukur yang membaca ulang. Hanya saat terlihat, tab aktif, dan tidak di-hover.
 * - Tema gelap: ukuran titik mengikuti kecerahan agar foto tidak menjadi negatif.
 *
 * Data nada dari scripts/dot-portrait.py. prefers-reduced-motion => gambar diam tanpa animasi.
 * Loop requestAnimationFrame hanya berjalan selama ada yang berubah.
 */
import { portrait } from '../data/portrait';
import { splashDone } from './splash';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const { cols, rows } = portrait;
const bytes = Uint8Array.from(atob(portrait.data), (c) => c.charCodeAt(0));

// Hanya sel subjek yang disimpan; sel latar (0) tidak pernah digambar.
const cells: { c: number; r: number; t: number }[] = [];
for (let i = 0; i < bytes.length; i++) {
  if (bytes[i]) cells.push({ c: i % cols, r: Math.floor(i / cols), t: (bytes[i] - 1) / 254 });
}

/** Jari-jari relatif terhadap jarak antartitik. Harus sama dengan radius_for di dot-portrait.py. */
const radiusFor = (t: number, dark: boolean) =>
  dark ? 0.06 + 0.4 * Math.pow(t, 0.9) : 0.06 + 0.38 * Math.pow(1 - t, 0.65);

const HEAT_STEPS = 8; // warna tinta→oksida dikuantisasi agar titik bisa digambar per kelompok

const REVEAL_MS = 1400; // cetak pertama
const RIPPLE_MS = 1100; // cincin klik/tap
const SWEEP_MS = 2200; // sapuan saat diam
const SWEEP_EVERY = 7000; // jeda antarsapuan

function parseHex(value: string): [number, number, number] | null {
  const m = value.trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function palette(el: HTMLElement): string[] {
  const style = getComputedStyle(el);
  const inkRaw = style.getPropertyValue('--color-ink').trim() || '#17191c';
  const oxideRaw = style.getPropertyValue('--color-oxide').trim() || '#a8481c';
  const ink = parseHex(inkRaw);
  const oxide = parseHex(oxideRaw);
  return Array.from({ length: HEAT_STEPS }, (_, i) => {
    if (!ink || !oxide) return i < HEAT_STEPS / 2 ? inkRaw : oxideRaw;
    const k = i / (HEAT_STEPS - 1);
    const mix = ink.map((v, j) => Math.round(v + (oxide[j] - v) * k));
    return `rgb(${mix.join(',')})`;
  });
}

interface Ripple {
  x: number;
  y: number;
  t0: number;
}

function mount(root: HTMLElement) {
  const canvas = root.querySelector('canvas');
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return;

  const scope = root.closest<HTMLElement>('[data-dot-scope]') ?? root;
  const readout = scope.querySelector<HTMLElement>('[data-dot-readout]');
  const readoutIdle = readout?.textContent ?? '';

  const n = cells.length;
  const heat = new Float32Array(n); // 0..1: tinta → oksida
  const jitter = Float32Array.from(cells, () => Math.random());

  let width = 0;
  let height = 0;
  let pitch = 0;
  let dark = false;
  let colors: string[] = [];
  let pointer: { x: number; y: number } | null = null;
  const ripples: Ripple[] = [];
  let revealT0 = reduceMotion ? -Infinity : NaN; // NaN = belum mulai, -Infinity = selesai
  let sweepT0 = NaN;
  let visible = false;
  let running = false;

  const layout = () => {
    const rect = root.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    if (!width || !height) return;
    // Grid dipusatkan dan dipaskan ke wadah (wadah sudah 4:5, sama dengan data).
    pitch = Math.min(width / cols, height / rows);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const readTheme = () => {
    dark = document.documentElement.dataset.theme === 'dark';
    colors = palette(root);
  };

  const originX = () => (width - pitch * cols) / 2;
  const originY = () => (height - pitch * rows) / 2;

  /** Garis pindai horizontal dengan pendar tipis di atasnya. */
  const scanLine = (y: number, alpha: number) => {
    ctx.fillStyle = colors[HEAT_STEPS - 1];
    ctx.globalAlpha = alpha;
    ctx.fillRect(0, y, width, 1);
    ctx.globalAlpha = alpha * 0.13;
    ctx.fillRect(0, y - pitch * 3, width, pitch * 3);
    ctx.globalAlpha = 1;
  };

  /** Satu langkah simulasi + gambar. Mengembalikan true bila masih ada yang berubah. */
  const frame = (now: number): boolean => {
    if (!pitch) return false;
    const x0 = originX();
    const y0 = originY();
    const reach = Math.max(40, pitch * 11);

    // Cetak pertama: baris yang sudah dilewati garis pindai muncul.
    const revealP = Number.isNaN(revealT0) ? 0 : Number.isFinite(revealT0) ? (now - revealT0) / REVEAL_MS : 2;
    const revealing = revealP < 1.25;
    if (!revealing && Number.isFinite(revealT0)) revealT0 = -Infinity;
    const revealRow = revealP * (rows + 8);

    // Sapuan saat diam.
    const sweepP = Number.isNaN(sweepT0) ? 2 : (now - sweepT0) / SWEEP_MS;
    const sweeping = sweepP < 1;
    if (!sweeping) sweepT0 = NaN;
    const ease = sweepP < 0.5 ? 2 * sweepP * sweepP : 1 - Math.pow(-2 * sweepP + 2, 2) / 2;
    const sweepRow = ease * (rows + 10) - 5;

    for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t0 > RIPPLE_MS) ripples.splice(i, 1);

    let changing = revealing || sweeping || ripples.length > 0;
    const paths = colors.map(() => new Path2D());

    for (let i = 0; i < n; i++) {
      const cell = cells[i];
      const cx = x0 + (cell.c + 0.5) * pitch;
      const cy = y0 + (cell.r + 0.5) * pitch;

      // Target panas dari semua sumber; yang terkuat menang.
      let target = 0;

      if (pointer) {
        const d = Math.hypot(cx - pointer.x, cy - pointer.y);
        if (d < reach) target = Math.pow(1 - d / reach, 1.4);
      }

      for (const rp of ripples) {
        const age = (now - rp.t0) / RIPPLE_MS;
        const ring = age * Math.max(width, height) * 1.15;
        const band = pitch * 5;
        const off = Math.abs(Math.hypot(cx - rp.x, cy - rp.y) - ring);
        if (off < band) target = Math.max(target, (1 - off / band) * (1 - age));
      }

      if (sweeping) {
        // Pita di bawah garis: baris yang baru terbaca menghangat sebentar.
        const behind = sweepRow - cell.r;
        if (behind > -1 && behind < 6) target = Math.max(target, (1 - Math.abs(behind - 1) / 5) * 0.75);
      }

      // Menghangat cepat, mendingin pelan: itulah yang membuat jejak kursor.
      const h = heat[i];
      const next = target > h ? h + (target - h) * 0.35 : h + (target - h) * 0.045;
      heat[i] = next < 0.004 ? 0 : next;
      if (!changing && heat[i] > 0) changing = true;

      // Cetak: titik muncul saat garis pindai lewat, dengan sedikit acak seperti tinta.
      let appear = 1;
      if (revealing) {
        appear = Math.min(1, Math.max(0, (revealRow - cell.r - jitter[i] * 3) / 4));
        if (appear <= 0) continue;
      }

      const r = radiusFor(cell.t, dark) * pitch * appear;
      if (r < 0.15) continue;
      const path = paths[Math.round(Math.min(1, heat[i]) * (HEAT_STEPS - 1))];
      path.moveTo(cx + r, cy);
      path.arc(cx, cy, r, 0, Math.PI * 2);
    }

    ctx.clearRect(0, 0, width, height);
    paths.forEach((path, i) => {
      ctx.fillStyle = colors[i];
      ctx.fill(path);
    });

    if (revealing && revealP < 1.05) scanLine(y0 + Math.min(rows, revealRow) * pitch, 0.9);
    if (sweeping && sweepRow > 0 && sweepRow < rows) {
      // Garis sapuan lebih samar dari garis cetak, dan memudar di kedua ujung.
      scanLine(y0 + sweepRow * pitch, 0.55 * Math.sin(Math.PI * Math.min(1, Math.max(0, sweepP))));
    }

    return changing;
  };

  const tick = (now: number) => {
    if (frame(now)) requestAnimationFrame(tick);
    else running = false;
  };

  const kick = () => {
    if (running) return;
    running = true;
    requestAnimationFrame(tick);
  };

  const redraw = () => {
    layout();
    if (running) return;
    if (frame(performance.now()) && !reduceMotion) kick();
  };

  readTheme();
  layout();
  if (reduceMotion) frame(performance.now());

  new ResizeObserver(redraw).observe(root);
  new MutationObserver(() => {
    readTheme();
    redraw();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  if (!reduceMotion) {
    const seen = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        // Cetak pertama dimulai saat potret benar-benar terlihat.
        if (visible && Number.isNaN(revealT0)) {
          revealT0 = performance.now();
          kick();
        }
      },
      { threshold: 0.3 },
    );
    void splashDone.then(() => seen.observe(root));

    // Sapuan berkala: tidak saat cetak pertama, di-hover, tak terlihat, atau tab disembunyikan.
    window.setInterval(() => {
      if (!visible || pointer || document.hidden || !Number.isNaN(sweepT0) || Number.isFinite(revealT0)) return;
      if (Number.isNaN(revealT0)) return;
      sweepT0 = performance.now();
      kick();
    }, SWEEP_EVERY);
  }

  const local = (event: PointerEvent) => {
    const rect = root.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const updateReadout = (p: { x: number; y: number } | null) => {
    if (!readout) return;
    if (!p || !pitch) {
      readout.textContent = readoutIdle;
      return;
    }
    const c = Math.floor((p.x - originX()) / pitch);
    const r = Math.floor((p.y - originY()) / pitch);
    const v = c >= 0 && c < cols && r >= 0 && r < rows ? bytes[r * cols + c] : 0;
    const pad = (x: number) => String(x).padStart(3, '0');
    // Cakupan tinta = luas titik terhadap luas sel.
    const ink = v ? Math.round(Math.PI * radiusFor((v - 1) / 254, dark) ** 2 * 100) : 0;
    readout.textContent = `X ${pad(c + 1)} · Y ${pad(r + 1)} · ${String(ink).padStart(2, '0')}%`;
  };

  root.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const p = local(event);
    updateReadout(p);
    if (reduceMotion || !finePointer) return;
    pointer = p;
    kick();
  });

  root.addEventListener('pointerleave', () => {
    pointer = null;
    updateReadout(null);
    if (!reduceMotion) kick();
  });

  root.addEventListener('pointerdown', (event) => {
    if (reduceMotion) return;
    ripples.push({ ...local(event), t0: performance.now() });
    if (ripples.length > 4) ripples.shift();
    kick();
  });
}

document.querySelectorAll<HTMLElement>('[data-dot-portrait]').forEach(mount);

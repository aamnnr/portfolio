"""
Membuat data potret dot-matrix dari foto sumber.

    python scripts/dot-portrait.py <foto.jpg>

Hasil:
- src/data/portrait.ts       grid nada (1 byte/sel, base64) untuk canvas interaktif
- public/portrait-dots.png   versi statis (tema terang) untuk pengunjung tanpa JavaScript

Langkah: crop kepala–dada 4:5 -> kemeja dibuat polos (logo & stripe kuning
dihapus dengan isian dari kain di sekitarnya) -> latar putih dipisahkan ->
kontras dinaikkan -> diperkecil ke grid. Foto sumber sengaja tidak disimpan di repo.
"""

import base64
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

COLS, ROWS = 84, 105
WORK_W = COLS * 8  # resolusi kerja: 8 px per sel
WORK_H = ROWS * 8

ROOT = Path(__file__).resolve().parent.parent

# Crop dalam koordinat relatif terhadap lebar/tinggi foto (kepala sampai dada atas).
CROP = (0.1739, 0.0417, 0.8290, 0.6966)
# Di bawah garis ini (relatif terhadap crop) hanya ada kain kemeja: aman untuk dibersihkan.
CHEST_LINE = 0.77


def blur(a: np.ndarray, r: float) -> np.ndarray:
    """Blur Gaussian terpisah (PIL tidak mem-blur gambar mode float)."""
    x = np.arange(-int(3 * r), int(3 * r) + 1)
    k = np.exp(-(x**2) / (2 * r * r))
    k /= k.sum()
    pad = len(x) // 2
    a = np.pad(a.astype(np.float32), pad, mode='reflect')
    a = np.apply_along_axis(lambda row: np.convolve(row, k, mode='valid'), 1, a)
    a = np.apply_along_axis(lambda col: np.convolve(col, k, mode='valid'), 0, a)
    return a.astype(np.float32)


def main(src: str) -> None:
    im = Image.open(src).convert('RGB')
    w, h = im.size
    box = (round(CROP[0] * w), round(CROP[1] * h), round(CROP[2] * w), round(CROP[3] * h))
    im = im.crop(box).resize((WORK_W, WORK_H), Image.LANCZOS)

    rgb = np.asarray(im, dtype=np.float32) / 255
    hsv = np.asarray(im.convert('HSV'), dtype=np.float32) / 255
    hue, sat, val = hsv[..., 0] * 360, hsv[..., 1], hsv[..., 2]
    lum = rgb @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)

    # --- Latar: putih dan nyaris tanpa warna -----------------------------------------
    bg = (rgb.min(axis=2) > 0.9) & (sat < 0.08)
    # Isi lubang kecil di dalam subjek (pantulan cahaya di kulit) lewat penutupan morfologis.
    bg_img = Image.fromarray((bg * 255).astype(np.uint8))
    bg_img = bg_img.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))
    subject = 1 - np.asarray(bg_img, dtype=np.float32) / 255

    # --- Kemeja polos: logo bordir & stripe kuning ----------------------------------
    yy = np.arange(WORK_H)[:, None] / WORK_H
    chest = yy > CHEST_LINE
    yellow = (hue > 35) & (hue < 75) & (sat > 0.35)
    # Bagian hijau muda bordir logo jauh lebih terang daripada kain hijau tua.
    shirt_val = np.median(val[chest & (subject > 0.5) & (hue > 100) & (hue < 180)])
    light_green = (hue >= 75) & (hue < 180) & (val > shirt_val + 0.12) & (sat > 0.25)
    flag = (yellow | light_green) & chest & (subject > 0.5)
    # Logo juga punya bordir hijau gelap; tutup seluruh kotaknya (logo ada di dada kanan foto).
    ys, xs = np.nonzero(flag & (np.arange(WORK_W)[None, :] > WORK_W * 0.55))
    flag_img = Image.fromarray((flag * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9))
    flag = np.asarray(flag_img) > 0
    if len(xs):
        x0, x1 = np.percentile(xs, [1, 99]).astype(int)
        y0, y1 = np.percentile(ys, [1, 99]).astype(int)
        flag[max(0, y0 - 6) : y1 + 6, max(0, x0 - 6) : x1 + 6] = True
    flag &= chest & (subject > 0.5)

    # Isi dengan konvolusi ternormalisasi dari kain yang tidak ditandai, berlapis
    # dari radius kecil ke besar supaya lipatan kain di sekitarnya tetap terbawa.
    patch = flag.copy()
    known = (~flag & (subject > 0.5)).astype(np.float32)
    filled = lum.copy()
    for r in (4, 10, 24, 48):
        num = blur(filled * known, r)
        den = blur(known, r)
        est = num / np.maximum(den, 1e-3)
        todo = flag & (den > 0.05)
        filled[todo] = est[todo]
        known = np.maximum(known, todo.astype(np.float32))
        flag &= ~todo
    # Tepi bordir yang lolos dari penanda membuat isian lebih terang dari kain:
    # batasi ke nada kain hijau di dada supaya tidak meninggalkan noda.
    cloth = np.median(lum[chest & (subject > 0.5) & ~patch])
    filled[patch] = np.minimum(filled[patch], cloth * 1.08)
    lum = filled

    # --- Nada: kontras global lalu kontras lokal agar mata/alis/bibir tegas ---------
    inside = subject > 0.5
    lo, hi = np.percentile(lum[inside], [1.5, 99.5])
    tone = np.clip((lum - lo) / (hi - lo), 0, 1)
    detail = tone - blur(tone, 14)
    # Kuat di wajah, lunak di kemeja (lipatan kain tidak perlu ditegaskan).
    strength = np.where(yy < 0.62, 1.1, 0.6).astype(np.float32)
    tone = np.clip(tone + strength * detail, 0, 1) ** 1.1
    # Kemeja hijau tua jangan lebih "berat" dari wajah: angkat nadanya, transisi halus di leher.
    lift = np.clip((yy - 0.56) / 0.1, 0, 1).astype(np.float32)
    tone = tone * (1 - 0.2 * lift) + 0.2 * lift
    tone = tone.astype(np.float32)

    # --- Ke grid ---------------------------------------------------------------------
    t_small = np.asarray(Image.fromarray(tone, mode='F').resize((COLS, ROWS), Image.BOX))
    a_small = np.asarray(Image.fromarray(subject.astype(np.float32), mode='F').resize((COLS, ROWS), Image.BOX))
    grid = np.where(a_small >= 0.5, 1 + np.round(t_small * 254), 0).astype(np.uint8)

    data = base64.b64encode(grid.tobytes()).decode()
    (ROOT / 'src/data/portrait.ts').write_text(
        '// Dibuat oleh scripts/dot-portrait.py — jangan diedit manual.\n'
        '// Satu byte per sel, baris demi baris: 0 = latar, 1–255 = kecerahan (gelap → terang).\n'
        f"export const portrait = {{ cols: {COLS}, rows: {ROWS}, data: '{data}' }};\n",
        encoding='utf-8',
    )

    # Fallback statis untuk pengunjung tanpa JavaScript (selalu tema terang).
    render(grid, dark=False).save(ROOT / 'public/portrait-dots.png', optimize=True)
    # Pratinjau untuk diperiksa (tidak dipakai situs).
    preview_dir = Path(src).parent
    render(grid, dark=True, bg=(22, 27, 32, 255)).save(preview_dir / 'portrait-preview-dark.png')
    render(grid, dark=False, bg=(251, 250, 246, 255)).save(preview_dir / 'portrait-preview-light.png')
    print('grid', grid.shape, 'base64', len(data), 'bytes')


def radius_for(t: float, dark: bool) -> float:
    """Jari-jari titik relatif terhadap jarak antartitik. Harus sama dengan portrait.ts."""
    if dark:
        return 0.06 + 0.40 * t**0.9
    return 0.06 + 0.38 * (1 - t) ** 0.65


def render(grid: np.ndarray, dark: bool, bg=(0, 0, 0, 0), pitch: int = 8) -> Image.Image:
    """Rumus ukuran titik sama dengan src/scripts/portrait.ts (radiusFor)."""
    ink = (231, 229, 223, 255) if dark else (23, 25, 28, 255)
    out = Image.new('RGBA', (COLS * pitch, ROWS * pitch), bg)
    d = ImageDraw.Draw(out)
    for y in range(ROWS):
        for x in range(COLS):
            v = int(grid[y, x])
            if not v:
                continue
            t = (v - 1) / 254
            r = pitch * radius_for(t, dark)
            cx, cy = x * pitch + pitch / 2, y * pitch + pitch / 2
            d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=ink)
    return out


if __name__ == '__main__':
    main(sys.argv[1])

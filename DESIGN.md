# Arah desain: engineering datasheet

Situs ini dibaca seperti lembar spesifikasi: kertas, tinta, nomor bab, dan tabel data.
Pembacanya perekrut dan calon klien yang ingin cepat tahu apa yang dibangun dan sejauh
mana sistemnya berjalan.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

## Warna

Token ada di `src/styles/global.css`, masing-masing untuk tema terang dan gelap.

| Token | Peran |
| --- | --- |
| `paper`, `panel` | Latar halaman dan latar tabel data. |
| `ink`, `muted`, `faint` | Teks utama, pendamping, dan label. |
| `rule`, `rule-soft` | Garis pemisah. Garis dipakai sebagai pengganti kartu dan bayangan. |
| `oxide` | Satu-satunya aksen. |

`oxide` hanya untuk satu frasa di judul halaman, tautan, keadaan hover, dan status yang sedang
aktif (tayang, tersedia, sedang berjalan). Kode P-xx dan S-xx, centang, serta garis progres
memakai tinta atau abu-abu, supaya aksennya tetap berarti.

## Tipografi

- IBM Plex Sans untuk semua kalimat dan label. Bentuknya teknis tetapi nyaman dibaca panjang.
- IBM Plex Mono hanya untuk kode, angka, dan data (nomor proyek, topik MQTT, stack, jam).
- Tidak ada label huruf besar dengan jarak renggang.

## Tata letak

- Kolom kiri untuk nomor dan nama bab, kolom kanan untuk isi.
- Nomor bab hanya dipakai bila halaman punya beberapa bagian. Nomor pada daftar hanya bila
  urutannya bermakna (lapisan sistem, alur kerja, bab studi kasus).
- Sudut siku, tanpa bayangan, tanpa blur.
- Gambar proyek satu kolom, karena diagramnya berisi teks.

## Motif

Kertas grid hanya ada di hero beranda (keputusan pemilik, 29 Desember 2026). Halaman lain
polos. Potret dot-matrix dan garis bawah aksen adalah tanda pengenal lainnya.

## Gerak

Yang ada: isi muncul sekali saat digulir, gambar terbuka dari atas, sampul berpindah
antarhalaman, penanda indeks karya mengikuti posisi baca. Tujuannya menunjukkan urutan dan
asal elemen. Tidak ada splash, efek ketik, angka berputar, atau gerak yang berulang terus.
Semuanya mati bila `prefers-reduced-motion` aktif.

## Interaksi

- Area sentuh minimal 44 x 44 px. Tautan teks memakai kelas `tap`.
- Panah hanya untuk arah nyata: kembali, berikutnya, situs luar, kembali ke atas.
- Satu ajakan utama per halaman. Di Kontak, ajakan itu WhatsApp, dengan email di sebelahnya.

## Teks

- Kalimat biasa, tanpa em dash dan tanpa klaim yang tidak bisa dicek.
- Angka dihitung dari `src/data/projects.ts`. Status proyek ditulis apa adanya, termasuk
  prototipe dan situs yang sedang tidak daring.

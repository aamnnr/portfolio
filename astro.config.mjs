// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Dipakai untuk sitemap, canonical & og:url.
export const SITE = 'https://nuramin.my.id';

// Situs disajikan di akar domain. Kalau suatu saat pindah ke hosting yang
// menaruhnya di dalam subfolder (mis. GitHub Pages di /portfolio/), nilai ini
// harus ikut berubah — kalau tidak, setiap CSS dan tautan menunjuk folder yang
// tidak ada dan halaman tampil tanpa gaya sama sekali.
export const BASE = '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  // Halaman tujuan diambil saat tautan disorot, jadi transisi antarhalaman langsung mulai saat diklik.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-US', id: 'id-ID' },
      },
      // Segmen rute diterjemahkan (`projects/` vs `id/proyek/`, `about/` vs
      // `id/profil/`, …), sehingga pemetaan bawaan tidak mengenalinya sebagai
      // pasangan. Dipasangkan manual. Harus sama dengan `pages` di src/i18n/utils.ts.
      serialize(item) {
        const pairs = [
          ['projects', 'proyek'],
          ['services', 'layanan'],
          ['about', 'profil'],
          ['contact', 'kontak'],
        ];
        const path = new URL(item.url).pathname;
        for (const [en, id] of pairs) {
          const match = path.match(new RegExp(`^/(?:${en}|id/${id})/(.*)$`));
          if (!match) continue;
          const origin = new URL(item.url).origin;
          item.links = [
            { lang: 'en-US', url: `${origin}/${en}/${match[1]}` },
            { lang: 'id-ID', url: `${origin}/id/${id}/${match[1]}` },
          ];
          break;
        }
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});

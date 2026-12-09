import type { Lang } from './site';

type T = Record<Lang, string>;
type TL = Record<Lang, string[]>;

/**
 * Narasi studi kasus per proyek: kalimat hasil satu baris (hook) untuk daftar,
 * lalu Masalah → Tujuan → Tantangan → Solusi → Hasil untuk halaman detail.
 * Spesifikasi teknis tetap tinggal di projects.ts.
 */
export type Story = {
  /** Satu kalimat dari sudut pandang pengguna — apa yang berubah bagi mereka. */
  hook: T;
  /** Label status pendek, mis. "Live · in daily use" / "Prototype, tested on the bench". */
  status: T;
  problem: T;
  goals: TL;
  challenge: T;
  solution: T;
  result: T;
};

export const stories: Record<string, Story> = {
  /* ---------------------------------------------------------------- */
  'kembar-futagroup-site': {
    hook: {
      en: 'HR posts a vacancy in Odoo; it appears on the group site within ten minutes.',
      id: 'HRD memasang lowongan di Odoo; sepuluh menit kemudian lowongan itu tampil di situs grup.',
    },
    status: {
      en: 'Careers live · rest awaiting approval',
      id: 'Karir tayang · sisanya menunggu persetujuan',
    },
    problem: {
      en: 'Eight business units needed one group site that spoke for all of them. The marketing team had to be able to change it without a developer, and HR already ran hiring in Odoo.',
      id: 'Delapan unit bisnis butuh satu situs grup yang mewakili semuanya. Tim pemasaran harus bisa mengubahnya tanpa pengembang, dan HRD sudah mengelola rekrutmen di Odoo.',
    },
    goals: {
      en: [
        'Every word, image and meta tag editable from the admin panel.',
        'Vacancies and applications owned by Odoo, not duplicated on the site.',
        'Vacancy links that keep working after they are shared.',
      ],
      id: [
        'Setiap kata, gambar, dan meta tag bisa disunting dari panel admin.',
        'Lowongan dan lamaran dipegang Odoo, bukan diduplikasi di situs.',
        'Tautan lowongan tetap hidup setelah dibagikan.',
      ],
    },
    challenge: {
      en: 'Odoo gives a reopened position a new id, which would break every vacancy URL already circulating in WhatsApp groups. The careers page also had to launch on the main domain while the rest of the site was still waiting for approval.',
      id: 'Odoo memberi id baru pada posisi yang dibuka ulang, sehingga setiap URL lowongan yang sudah beredar di grup WhatsApp akan rusak. Halaman karir juga harus diluncurkan di domain utama sementara sisa situs masih menunggu persetujuan.',
    },
    solution: {
      en: 'I built Laravel as a JSON-only API with a Filament panel for the whole content model, and Nuxt rendering it on the server. Vacancies are pulled from Odoo every ten minutes into a shadow table and matched on a hash of title, department and company, so a reopened job keeps its URL. Applications go straight to Odoo; the site keeps only a hashed email and a send status. Nginx answers 503 everywhere except /karir until the rest is approved.',
      id: 'Saya membangun Laravel sebagai API yang hanya menyajikan JSON, dengan panel Filament untuk seluruh model konten, dan Nuxt yang merendernya di server. Lowongan ditarik dari Odoo setiap sepuluh menit ke tabel bayangan dan dicocokkan lewat hash judul, departemen, dan perusahaan, sehingga posisi yang dibuka ulang tetap memakai URL yang sama. Lamaran langsung diteruskan ke Odoo; situs hanya menyimpan hash email dan status kirim. Nginx menjawab 503 di semua alamat kecuali /karir sampai sisa situs disetujui.',
    },
    result: {
      en: 'The careers page is live at kembarfutagroup.co.id/karir, and it keeps rendering from its copy if Odoo goes down. The rest of the site is built, covered by more than 360 backend tests, and waiting for approval.',
      id: 'Halaman karir sudah tayang di kembarfutagroup.co.id/karir, dan tetap tampil dari salinannya walau Odoo sedang mati. Sisa situs sudah selesai dibangun, ditutup lebih dari 360 test backend, dan sedang menunggu persetujuan.',
    },
  },

  /* ---------------------------------------------------------------- */
  'jasa-cor-logam-site': {
    hook: {
      en: 'The foundry edits its own site, and the site refuses edits that would hurt search.',
      id: 'Pengecoran menyunting situsnya sendiri, dan situs menolak suntingan yang merusak SEO.',
    },
    status: {
      en: 'Live at jasacorlogam.co.id',
      id: 'Tayang di jasacorlogam.co.id',
    },
    problem: {
      en: 'A metal foundry in Klaten wanted to be found for the work it does. On most company sites, SEO depends on whoever edits next remembering the rules.',
      id: 'Sebuah pengecoran logam di Klaten ingin ditemukan untuk pekerjaan yang mereka kerjakan. Di kebanyakan situs perusahaan, SEO bergantung pada ingatan siapa pun yang menyunting berikutnya.',
    },
    goals: {
      en: [
        'No page ever goes out with a missing title, description or canonical.',
        'Rules checked on save, not written in a style guide.',
        'No paid plugins or packages.',
      ],
      id: [
        'Tidak ada halaman yang terbit tanpa title, deskripsi, atau canonical.',
        'Aturan diperiksa saat menyimpan, bukan ditulis di panduan.',
        'Tanpa plugin atau paket berbayar.',
      ],
    },
    challenge: {
      en: 'Whether the site can be indexed is fixed when the frontend is built, not when it starts. A build made without the production settings serves `Disallow: /` for as long as it runs, and nothing on the page looks wrong.',
      id: 'Boleh-tidaknya situs diindeks ditentukan saat frontend di-build, bukan saat dijalankan. Build yang dibuat tanpa pengaturan produksi akan menyajikan `Disallow: /` selama ia berjalan, dan tidak ada yang tampak salah di halamannya.',
    },
    solution: {
      en: 'All copy, URLs and meta tags come from the database and are rendered on the server; an empty field falls back to a value derived from the content. Images without alt text are rejected on save, slug changes create 301s automatically, and redirect chains and loops are refused. Every build prints a warning saying whether the artifact it just made can be indexed.',
      id: 'Seluruh teks, URL, dan meta tag berasal dari basis data dan dirender di server; field yang kosong jatuh ke nilai yang diturunkan dari konten. Gambar tanpa alt text ditolak saat disimpan, perubahan slug otomatis membuat 301, dan rantai maupun lingkaran pengalihan ditolak. Setiap build mencetak peringatan apakah artefak yang baru dibuat bisa diindeks atau tidak.',
    },
    result: {
      en: 'The site is live at jasacorlogam.co.id, backed by 93 backend tests run on MySQL. I have no ranking figures to report here.',
      id: 'Situsnya tayang di jasacorlogam.co.id, didukung 93 test backend yang berjalan di MySQL. Saya tidak punya angka peringkat untuk dilaporkan di sini.',
    },
  },

  /* ---------------------------------------------------------------- */
  'futastone-site': {
    hook: {
      en: 'A buyer finds the right stone for a park, then asks for a quote on WhatsApp.',
      id: 'Pembeli menemukan batu yang cocok untuk taman, lalu meminta penawaran lewat WhatsApp.',
    },
    status: {
      en: 'Live at futastone.com',
      id: 'Tayang di futastone.com',
    },
    problem: {
      en: 'Futastone sells terrazzo, natural stone, precast concrete and clay products to councils, contractors and homeowners. Its website is the catalogue, and it needed a new look that matched the products.',
      id: 'Futastone menjual teraso, batu alam, beton precast, dan produk tanah liat kepada pemerintah daerah, kontraktor, dan pemilik rumah. Situsnya adalah katalog, dan butuh tampilan baru yang sepadan dengan produknya.',
    },
    goals: {
      en: [
        'Bring the designer’s new look to every page.',
        'Keep products, projects and articles editable by marketing.',
        'Make asking for a quote one tap away.',
      ],
      id: [
        'Menerapkan tampilan baru dari desainer ke seluruh halaman.',
        'Produk, proyek, dan artikel tetap bisa disunting marketing.',
        'Meminta penawaran cukup satu ketukan.',
      ],
    },
    challenge: {
      en: 'The site was already live and in daily use, with marketing publishing new articles and products while the new design was being built.',
      id: 'Situsnya sudah tayang dan dipakai setiap hari, dengan marketing terus menerbitkan artikel dan produk baru selama desain baru dibangun.',
    },
    solution: {
      en: 'I built the new design into the existing WordPress and Elementor site, with listings that read from the database and phone layouts of my own, then brought it live together with everything marketing had added in the meantime.',
      id: 'Saya membangun desain baru di situs WordPress dan Elementor yang sudah ada, dengan daftar yang membaca dari database dan tata letak ponsel rancangan sendiri, lalu menayangkannya bersama semua isi yang sempat ditambahkan marketing.',
    },
    result: {
      en: 'The new design has been live at futastone.com since November 2026, and marketing still updates it without a developer.',
      id: 'Desain baru tayang di futastone.com sejak November 2026, dan marketing tetap memperbaruinya tanpa developer.',
    },
  },

  /* ---------------------------------------------------------------- */
  generus: {
    hook: {
      en: 'Officers scan 300 QR cards at the door with no signal; it all syncs later.',
      id: 'Petugas memindai 300 kartu QR di pintu tanpa sinyal; semuanya tersinkron belakangan.',
    },
    status: {
      en: 'Live PWA · source on GitHub',
      id: 'PWA tayang · kode di GitHub',
    },
    problem: {
      en: 'Attendance, monthly curriculum targets and Qur’an reading progress lived in notebooks, spreadsheets and group chats. Nobody above group level could see what was happening below them.',
      id: 'Presensi, target kurikulum bulanan, dan progres bacaan Al-Qur’an tersebar di buku, spreadsheet, dan grup chat. Pengurus di atas tingkat kelompok tidak bisa melihat kondisi di bawahnya.',
    },
    goals: {
      en: [
        'One app for admins on phones and the curriculum team on laptops.',
        'Fast attendance at a 300-person gathering, with or without signal.',
        'Each account sees only its own unit and the units below it.',
      ],
      id: [
        'Satu aplikasi untuk admin di HP dan tim kurikulum di laptop.',
        'Presensi cepat di pengajian 300 orang, ada sinyal atau tidak.',
        'Setiap akun hanya melihat unitnya sendiri dan unit di bawahnya.',
      ],
    },
    challenge: {
      en: 'A village gathering means several officers scanning at once in a hall with weak signal. Access also had to hold across 1 district, 10 villages and 60 groups, without trusting the interface to hide what it should.',
      id: 'Pengajian desa berarti beberapa petugas memindai bersamaan di aula dengan sinyal lemah. Hak akses juga harus berlaku untuk 1 daerah, 10 desa, dan 60 kelompok, tanpa mengandalkan antarmuka untuk menyembunyikan data.',
    },
    solution: {
      en: 'I made it a PWA so iPhones and laptops share one codebase. Each scan is confirmed on the device in under a second, queued in IndexedDB, de-duplicated, and synced idempotently when the signal returns. Who sees what lives in Postgres: every unit carries an ltree path, and row-level security applies “this unit and everything under it” to every table.',
      id: 'Saya menjadikannya PWA agar iPhone dan laptop memakai satu codebase. Setiap scan dikonfirmasi di perangkat dalam kurang dari satu detik, diantrikan di IndexedDB, dibuang duplikasinya, dan disinkronkan secara idempoten saat sinyal kembali. Siapa melihat apa ditegakkan di Postgres: setiap unit punya path ltree, dan row-level security menerapkan “unit ini dan semua turunannya” di setiap tabel.',
    },
    result: {
      en: 'The app is live at pantau-generus.vercel.app, with 137 tests covering migrations and access rules. Its one weak spot, background sending on iOS, led to the native Android app.',
      id: 'Aplikasinya tayang di pantau-generus.vercel.app, dengan 137 test yang mencakup migrasi dan aturan akses. Satu kelemahannya, pengiriman di latar pada iOS, menjadi alasan dibuatnya aplikasi Android native.',
    },
  },

  /* ---------------------------------------------------------------- */
  'generus-mobile': {
    hook: {
      en: 'An officer closes the app in a hall with no signal; the attendance still gets sent.',
      id: 'Petugas menutup aplikasi di aula tanpa sinyal; presensinya tetap terkirim.',
    },
    status: {
      en: 'Android app · source on GitHub',
      id: 'Aplikasi Android · kode di GitHub',
    },
    problem: {
      en: 'On iOS, the Generus PWA can only send queued attendance while it is open. An officer who closes it with no signal leaves records stuck until the next time they open it.',
      id: 'Di iOS, PWA Generus hanya bisa mengirim antrean presensi selama dibuka. Petugas yang menutupnya tanpa sinyal membuat catatan tertahan sampai aplikasi dibuka lagi.',
    },
    goals: {
      en: [
        'Queued attendance sent even after the app is closed.',
        'The same features as the PWA, with no new backend.',
        'Scanning that works with no signal.',
      ],
      id: [
        'Antrean presensi tetap terkirim walau aplikasi sudah ditutup.',
        'Fitur yang sama dengan PWA, tanpa backend baru.',
        'Pemindaian yang jalan tanpa sinyal.',
      ],
    },
    challenge: {
      en: 'A second client on the same database must not see more than the first. The joined queries lived in the PWA’s TypeScript, so they had to move somewhere both apps could share under the same access rules.',
      id: 'Klien kedua di database yang sama tidak boleh melihat lebih banyak dari klien pertama. Query gabungan ada di TypeScript milik PWA, jadi harus dipindah ke tempat yang bisa dipakai kedua aplikasi di bawah aturan akses yang sama.',
    },
    solution: {
      en: 'I wrote a native Kotlin app on the same Supabase project and turned the joined queries into 41 SQL functions that run as the caller, so row-level security still decides. Taps and scans go into a Room queue first, sent on tap, on reconnect, every 20 seconds while open, and by WorkManager once closed. The scanner reads cards with ML Kit on the device and matches a hash against a local roster.',
      id: 'Saya menulis aplikasi Kotlin native di project Supabase yang sama dan mengubah query gabungan menjadi 41 fungsi SQL yang berjalan sebagai pemanggil, sehingga row-level security tetap yang memutuskan. Ketukan dan hasil scan masuk antrean Room lebih dulu, dikirim saat diketuk, saat jaringan kembali, setiap 20 detik selama terbuka, dan oleh WorkManager setelah ditutup. Pemindai membaca kartu dengan ML Kit di perangkat dan mencocokkan hash ke roster lokal.',
    },
    result: {
      en: 'The app covers the PWA’s features on Android, with test and official builds that install side by side. The source is on GitHub.',
      id: 'Aplikasinya mencakup fitur PWA di Android, dengan build uji dan resmi yang bisa terpasang berdampingan. Kodenya ada di GitHub.',
    },
  },

  /* ---------------------------------------------------------------- */
  'duitku-finance': {
    hook: {
      en: 'Pay with GoPay and the notification becomes a draft entry; you just approve it.',
      id: 'Bayar pakai GoPay, notifikasinya jadi draf catatan; Anda tinggal menyetujuinya.',
    },
    status: {
      en: 'Android app · source on GitHub',
      id: 'Aplikasi Android · kode di GitHub',
    },
    problem: {
      en: 'People stop tracking money when every entry means filling in a form. After a few days the record no longer matches the wallet, and the habit dies.',
      id: 'Orang berhenti mencatat keuangan saat setiap entri berarti mengisi form. Beberapa hari kemudian catatannya tidak lagi cocok dengan isi dompet, dan kebiasaan itu berhenti.',
    },
    goals: {
      en: [
        'Logging in three taps, or with no typing at all.',
        'Works fully offline; the cloud is optional.',
        'No running cost and no secrets in the APK.',
      ],
      id: [
        'Mencatat cukup tiga ketukan, atau tanpa mengetik sama sekali.',
        'Jalan penuh tanpa jaringan; cloud bersifat opsional.',
        'Tanpa biaya operasional dan tanpa kunci rahasia di APK.',
      ],
    },
    challenge: {
      en: 'Shortcuts like receipt reading and a chat bot need an AI key and a bot token, which cannot ship inside an app. Balances also had to stay correct across transfers, adjustments and sync.',
      id: 'Jalan pintas seperti membaca struk dan bot chat butuh kunci AI dan token bot, yang tidak boleh ikut di dalam aplikasi. Saldo juga harus tetap benar melewati transfer, penyesuaian, dan sinkron.',
    },
    solution: {
      en: 'Room on the phone is the source of truth, and wallet balances are computed from transactions rather than stored. Bank and e-wallet notifications, receipt photos read by Gemini, and Telegram messages all become drafts in one inbox to approve. The Gemini key and bot token live only as Supabase secrets behind edge functions.',
      id: 'Room di HP adalah sumber utama, dan saldo dompet dihitung dari transaksi, bukan disimpan. Notifikasi bank dan e-wallet, foto struk yang dibaca Gemini, dan pesan Telegram semuanya menjadi draf di satu inbox untuk disetujui. Kunci Gemini dan token bot hanya disimpan sebagai secret Supabase di balik edge function.',
    },
    result: {
      en: 'The app runs on the free tiers of Supabase, Gemini and Telegram, so it costs nothing to operate. The source is on GitHub.',
      id: 'Aplikasinya berjalan di paket gratis Supabase, Gemini, dan Telegram, sehingga tidak ada biaya operasional. Kodenya ada di GitHub.',
    },
  },

  /* ---------------------------------------------------------------- */
  'ferticore-presisi': {
    hook: {
      en: 'Pick the crop and its age; the rig drops the right grams at every plant.',
      id: 'Pilih tanaman dan umurnya; alat menabur gram yang tepat di setiap tanaman.',
    },
    status: {
      en: 'R&D at Global Tani · version 2',
      id: 'R&D Global Tani · versi 2',
    },
    problem: {
      en: 'Fertiliser is expensive and easy to waste when it is measured by habit. In the first version, anyone who knew the shared MQTT topic could also change the dose.',
      id: 'Pupuk itu mahal dan mudah terbuang bila ditakar berdasarkan kebiasaan. Di versi pertama, siapa pun yang tahu topik MQTT bersamanya juga bisa mengubah dosis.',
    },
    goals: {
      en: [
        'A dose per plant worked out from the crop and its age.',
        'No dose sent that the device cannot dispense.',
        'Every command confirmed by the device, not assumed.',
      ],
      id: [
        'Dosis per tanaman dihitung dari jenis dan umur tanaman.',
        'Tidak ada dosis terkirim yang tak sanggup ditabur alat.',
        'Setiap perintah dikonfirmasi alat, bukan diasumsikan.',
      ],
    },
    challenge: {
      en: 'I wanted to keep it server-less, with the app and the ESP32 talking as MQTT peers, while closing the open door of version 1. The firmware also had to change as little as possible.',
      id: 'Saya ingin tetap tanpa server, dengan aplikasi dan ESP32 berbicara sebagai peer MQTT, sambil menutup pintu terbuka di versi 1. Firmware juga harus berubah sesedikit mungkin.',
    },
    solution: {
      en: 'A rule-based table recommends doses for 13 crops by days after planting, and anything outside 5–50 g per point is blocked with an explanation. The broker is now configurable with TLS on by default, credentials sit in the phone’s Keystore or Keychain, and each device has its own topic. Every command carries a random id; if the device does not echo it back within eight seconds, the operator sees “sent, not confirmed yet”.',
      id: 'Tabel berbasis aturan merekomendasikan dosis untuk 13 komoditas menurut HST, dan dosis di luar 5–50 g per titik diblokir dengan penjelasan. Broker kini bisa diatur dengan TLS aktif bawaan, kredensial disimpan di Keystore atau Keychain ponsel, dan setiap alat punya topiknya sendiri. Setiap perintah membawa id acak; bila alat tidak memantulkannya dalam delapan detik, operator melihat status “terkirim, belum dikonfirmasi”.',
    },
    result: {
      en: 'Version 2 of the Flutter dashboard runs on Android, iOS, web and desktop from one codebase. The old JSON keys were kept, so the firmware only needs to move topics and start acknowledging.',
      id: 'Versi 2 dasbor Flutter berjalan di Android, iOS, web, dan desktop dari satu basis kode. Kunci JSON lama dipertahankan, jadi firmware cukup pindah topik dan mulai mengirim konfirmasi.',
    },
  },

  /* ---------------------------------------------------------------- */
  'pestzone-spray': {
    hook: {
      en: 'Tap “pump on” once in a dead zone; it runs as soon as the signal returns.',
      id: 'Ketuk “pompa nyala” sekali di area tanpa sinyal; pompa jalan begitu sinyal kembali.',
    },
    status: {
      en: 'R&D at Global Tani · Flutter app',
      id: 'R&D Global Tani · aplikasi Flutter',
    },
    problem: {
      en: 'UV pest traps and watering pumps sit in greenhouses and open plots, where mobile signal is at its worst. An app that only sends commands fails exactly where it is used.',
      id: 'Perangkap hama UV dan pompa penyiraman berada di rumah kaca dan lahan terbuka, tempat sinyal seluler paling buruk. Aplikasi yang tugasnya hanya mengirim perintah justru gagal di tempat ia dipakai.',
    },
    goals: {
      en: [
        'One tap per command, even with no signal.',
        'Devices appear without manual registration.',
        'Battery and status of every unit at a glance.',
      ],
      id: [
        'Satu ketukan per perintah, meski tanpa sinyal.',
        'Perangkat muncul tanpa didaftarkan manual.',
        'Baterai dan status setiap unit terlihat sekilas.',
      ],
    },
    challenge: {
      en: 'A failed tap usually means the operator presses again and again. Moving a unit to a new Wi-Fi network also had to work without a laptop or a cable.',
      id: 'Ketukan yang gagal biasanya membuat operator menekan berulang kali. Memindahkan unit ke jaringan Wi-Fi baru juga harus bisa tanpa laptop atau kabel.',
    },
    solution: {
      en: 'Commands with no connection are saved to disk on the phone and sent in order when the broker is reachable again. The app listens on a wildcard telemetry topic, so any unit that reports in shows up with its battery, day/night state and switches. A Wi-Fi reset sends a unit back to its own setup access point, configured from a browser at 192.168.4.1.',
      id: 'Perintah tanpa koneksi disimpan ke disk di HP dan dikirim berurutan saat broker kembali terjangkau. Aplikasi mendengarkan topik telemetri wildcard, sehingga unit apa pun yang melapor langsung muncul beserta baterai, status siang/malam, dan sakelarnya. Reset Wi-Fi mengembalikan unit ke access point setup-nya sendiri, yang diatur lewat browser di 192.168.4.1.',
    },
    result: {
      en: 'The app controls UV lights and pumps, runs daily schedules, and keeps a battery chart and activity log per device on the phone. The source is on GitHub.',
      id: 'Aplikasinya mengendalikan lampu UV dan pompa, menjalankan jadwal harian, dan menyimpan grafik baterai serta log aktivitas per perangkat di HP. Kodenya ada di GitHub.',
    },
  },

  /* ---------------------------------------------------------------- */
  'flood-early-warning': {
    hook: {
      en: 'Residents see one word and one colour for the river, and hear a buzzer as it rises.',
      id: 'Warga melihat satu kata dan satu warna untuk sungai, dan mendengar buzzer saat air naik.',
    },
    status: {
      en: 'University project · app retired',
      id: 'Proyek kuliah · aplikasi sudah tiada',
    },
    problem: {
      en: 'Riverside neighbourhoods usually learn about a flood from the water itself. A few minutes of warning would make a difference.',
      id: 'Warga di bantaran sungai biasanya tahu ada banjir dari airnya sendiri. Beberapa menit peringatan sudah cukup berarti.',
    },
    goals: {
      en: [
        'Measure the water level without putting anything in the river.',
        'Turn centimetres into a status anyone can read at 2 a.m.',
        'Reach people who are not looking at a phone.',
      ],
      id: [
        'Mengukur ketinggian air tanpa memasang apa pun di dalam sungai.',
        'Mengubah sentimeter menjadi status yang terbaca pukul dua pagi.',
        'Menjangkau warga yang tidak sedang memegang ponsel.',
      ],
    },
    challenge: {
      en: 'The parts had to be cheap and the setup simple, with no server of its own to keep running.',
      id: 'Komponennya harus murah dan rangkaiannya sederhana, tanpa server sendiri yang harus dijaga.',
    },
    solution: {
      en: 'An ESP32 times an ultrasonic echo from above the water and writes the distance to a single Firebase node about once a second, overwriting the last value. A mobile app built with MIT App Inventor listens for changes and shows Safe, Alert, Standby or Danger next to the live distance. A buzzer on the post sounds more urgently as the level climbs.',
      id: 'ESP32 mengukur waktu pantulan ultrasonik dari atas air dan menulis jaraknya ke satu node Firebase kira-kira tiap detik, menimpa nilai sebelumnya. Aplikasi mobile buatan MIT App Inventor mendengarkan perubahannya dan menampilkan Aman, Waspada, Siaga, atau Bahaya di samping jarak terkini. Buzzer di tiang berbunyi makin mendesak seiring naiknya air.',
    },
    result: {
      en: 'The sensor, firmware and app worked end to end as a prototype. The original app is no longer available, so the images on this page are illustrations with example thresholds. The source is on GitHub.',
      id: 'Sensor, firmware, dan aplikasinya berjalan dari ujung ke ujung sebagai prototipe. Aplikasi aslinya sudah tidak tersedia, jadi gambar di halaman ini berupa ilustrasi dengan ambang contoh; kodenya ada di GitHub.',
    },
  },

  /* ---------------------------------------------------------------- */
  'face-attendance-knn': {
    hook: {
      en: 'Holding up a friend’s photo no longer signs them in; the camera wants a blink and a smile.',
      id: 'Mengangkat foto teman tidak lagi menitipkan absen; kamera meminta kedipan dan senyum.',
    },
    status: {
      en: 'University project · prototype',
      id: 'Proyek kuliah · prototipe',
    },
    problem: {
      en: 'Face recognition on its own is easy to cheat: a printed photo held up to a webcam is recognised perfectly well. Attendance by face is only worth having if it stops people signing in for each other.',
      id: 'Pengenalan wajah saja mudah dicurangi: foto cetak yang diangkat ke webcam dikenali dengan sempurna. Presensi wajah baru berguna bila mencegah orang menitipkan absen.',
    },
    goals: {
      en: [
        'Accept a match only from a live face.',
        'Record lateness and early leaving as they are.',
        'Keep face data on the machine.',
      ],
      id: [
        'Kecocokan hanya diterima dari wajah yang hidup.',
        'Mencatat keterlambatan dan pulang awal apa adanya.',
        'Data wajah tetap di komputer.',
      ],
    },
    challenge: {
      en: 'KNN always picks the nearest person, even for a stranger. And a liveness check has to be simple enough to run on a webcam in real time.',
      id: 'KNN selalu memilih orang terdekat, bahkan untuk orang asing. Dan pemeriksaan keaslian harus cukup ringan untuk berjalan di webcam secara langsung.',
    },
    solution: {
      en: 'A separate cosine-distance gate turns away faces that are not enrolled. A blink, measured from dlib eye landmarks, and a smile are both required before anything is recorded. One pure, unit-tested function turns the clock and today’s record into on time, late, early or refused, and the result is read aloud. A Flask admin handles enrolment and Excel recaps through a small PHP API with an API key.',
      id: 'Gerbang jarak cosine terpisah menolak wajah yang belum terdaftar. Kedipan, diukur dari landmark mata dlib, dan senyum sama-sama wajib sebelum apa pun dicatat. Satu fungsi aturan murni yang diuji mengubah jam dan catatan hari ini menjadi tepat waktu, terlambat, pulang awal, atau ditolak, lalu hasilnya dibacakan. Admin Flask mengurus pendaftaran dan rekap Excel lewat API PHP kecil yang memakai API key.',
    },
    result: {
      en: 'The system works as a prototype, with face samples stored locally and no biometric data in the repository. The source is on GitHub.',
      id: 'Sistemnya berjalan sebagai prototipe, dengan sampel wajah disimpan lokal dan tanpa data biometrik di repository. Kodenya ada di GitHub.',
    },
  },

  /* ---------------------------------------------------------------- */
  'rfid-esp32cam-attendance': {
    hook: {
      en: 'Tap a card and the record gets a photo of who tapped it, so lending a card shows.',
      id: 'Tempel kartu dan rekapnya mendapat foto si penempel, jadi kartu pinjaman ketahuan.',
    },
    status: {
      en: 'Internship · SMK Negeri 1 Trucuk',
      id: 'Kerja praktik · SMK Negeri 1 Trucuk',
    },
    problem: {
      en: 'An RFID card proves which card was present, not who was holding it. Students can lend each other cards, and the record looks the same.',
      id: 'Kartu RFID membuktikan kartu mana yang hadir, bukan siapa yang memegangnya. Siswa bisa saling meminjamkan kartu, dan rekapnya tampak sama saja.',
    },
    goals: {
      en: [
        'A photo on every accepted entry, checkable later.',
        'A cheap terminal with no recognition model.',
        'One set of timetable rules for every way of checking in.',
      ],
      id: [
        'Foto di setiap entri yang diterima, bisa diperiksa kapan saja.',
        'Terminal murah tanpa model pengenalan.',
        'Satu set aturan jadwal untuk semua cara presensi.',
      ],
    },
    challenge: {
      en: 'The reader and the camera live on two different boards, and every answer has to fit on a 16×2 LCD. The photo also arrives separately from the tap and has to be matched to the right record.',
      id: 'Reader dan kamera ada di dua board berbeda, dan setiap jawaban harus muat di LCD 16×2. Foto juga datang terpisah dari tap dan harus dipasangkan ke rekap yang tepat.',
    },
    solution: {
      en: 'An ESP8266 handles the reader, LCD and buzzer; only when the server answers 200 does it pull one pin low to tell the ESP32-CAM to take a picture. The server marks the record as waiting for a photo and pairs the upload with the newest waiting record under two minutes old. One PHP function checks the timetable for both the device and a browser kiosk with a USB reader and webcam.',
      id: 'ESP8266 memegang reader, LCD, dan buzzer; hanya saat server menjawab 200 ia menarik satu pin ke LOW untuk menyuruh ESP32-CAM memotret. Server menandai rekap sebagai menunggu foto dan memasangkan unggahan ke rekap terbaru yang menunggu dan umurnya belum dua menit. Satu fungsi PHP memeriksa jadwal untuk perangkat maupun kiosk browser dengan reader USB dan webcam.',
    },
    result: {
      en: 'Built during my internship at SMK Negeri 1 Trucuk, together with the web dashboard for attendance, students, classes and the lesson timetable. The admin panel shows the enrolled photo beside the check-in and check-out shots, so a borrowed card shows up as a different face.',
      id: 'Dibangun saat kerja praktik di SMK Negeri 1 Trucuk, bersama dasbor web untuk presensi, data siswa, data kelas, dan jadwal pelajaran. Panel admin menampilkan foto pendaftaran di samping foto masuk dan pulang, sehingga kartu pinjaman terlihat dari wajah yang berbeda.',
    },
  },

  /* ---------------------------------------------------------------- */
  'geo-attendance': {
    hook: {
      en: 'Students check in from their own phone, but only from inside the school grounds.',
      id: 'Siswa presensi dari ponsel sendiri, tetapi hanya dari dalam area sekolah.',
    },
    status: {
      en: 'University project · web + API',
      id: 'Proyek kuliah · web + API',
    },
    problem: {
      en: 'Letting students mark attendance on their own phones removes the queue at the gate. It also lets them check in from home.',
      id: 'Membiarkan siswa presensi dari ponsel sendiri menghapus antrean di gerbang. Tapi itu juga memungkinkan mereka presensi dari rumah.',
    },
    goals: {
      en: [
        'Accept check-ins only within a set radius of the school.',
        'Status from the timetable, absences marked automatically.',
        'Approved leave that never turns into an absence.',
      ],
      id: [
        'Presensi hanya diterima dalam radius tertentu dari sekolah.',
        'Status dari jadwal, Alpa ditandai otomatis.',
        'Izin yang disetujui tidak pernah berubah menjadi Alpa.',
      ],
    },
    challenge: {
      en: 'Anything the browser decides can be faked, and no two schools share a footprint or a bell schedule. A future mobile app also must not disagree with the website.',
      id: 'Apa pun yang diputuskan browser bisa dipalsukan, dan tidak ada dua sekolah dengan bentang dan jam pelajaran yang sama. Aplikasi mobile nantinya juga tidak boleh berbeda hasil dengan situsnya.',
    },
    solution: {
      en: 'The map in the browser is only for the student; the server recomputes the Haversine distance and explains a refusal in metres. Location, radius, tolerance and cut-off are settings picked on a map. A scheduled command marks anyone still missing at 23:59 as absent, skipping holidays and approved leave. The web pages and a Sanctum API call the same service layer.',
      id: 'Peta di browser hanya untuk siswa; server menghitung ulang jarak Haversine dan menjelaskan penolakan dalam meter. Lokasi, radius, toleransi, dan batas waktu adalah pengaturan yang dipilih di peta. Perintah terjadwal menandai siswa yang belum tercatat pada 23:59 sebagai Alpa, kecuali hari libur dan izin yang disetujui. Halaman web dan API Sanctum memanggil lapisan service yang sama.',
    },
    result: {
      en: 'The web portal, admin dashboard and REST API are built, with feature tests for the radius, lateness, check-out, holidays and leave. The source is on GitHub.',
      id: 'Portal web, dasbor admin, dan REST API sudah dibangun, dengan feature test untuk radius, keterlambatan, presensi pulang, hari libur, dan izin. Kodenya ada di GitHub.',
    },
  },

  /* ---------------------------------------------------------------- */
  'tani-solution-web': {
    hook: {
      en: 'Staff post news and photos themselves instead of messaging a developer.',
      id: 'Staf memasang berita dan foto sendiri, tanpa harus mengirim pesan ke pengembang.',
    },
    status: {
      en: 'Live at tanisolution.id',
      id: 'Tayang di tanisolution.id',
    },
    problem: {
      en: 'Company sites tend to go stale: nobody can change a sentence without asking a developer, and the news page stops moving. The brief was to avoid exactly that.',
      id: 'Situs perusahaan cenderung basi: tidak ada yang bisa mengubah satu kalimat tanpa bertanya ke pengembang, dan halaman beritanya berhenti bergerak. Permintaannya justru mencegah hal itu.',
    },
    goals: {
      en: [
        'News, collaborations and media managed from an admin panel.',
        'Photos from a phone that do not slow the site down.',
        'A layout that works on phone, tablet and desktop.',
      ],
      id: [
        'Berita, kolaborasi, dan media dikelola dari panel admin.',
        'Foto dari ponsel yang tidak memperlambat situs.',
        'Tata letak yang nyaman di ponsel, tablet, dan desktop.',
      ],
    },
    challenge: {
      en: 'The people updating the site are not developers, and they upload large photos straight from their phones.',
      id: 'Yang memperbarui situs bukan pengembang, dan mereka mengunggah foto besar langsung dari ponsel.',
    },
    solution: {
      en: 'I designed the content model first and let the layout follow it. An admin panel handles news and collaboration entries, and images go to Cloudinary rather than the repository, so a 6 MB upload does not weigh on the deployment.',
      id: 'Saya merancang model kontennya lebih dulu, lalu tata letak menyusul. Panel admin mengurus berita dan entri kolaborasi, dan gambar dikirim ke Cloudinary, bukan ke repositori, sehingga unggahan 6 MB tidak membebani penerapan.',
    },
    result: {
      en: 'The site is live at tanisolution.id, and the source is on GitHub.',
      id: 'Situsnya tayang di tanisolution.id, dan kodenya ada di GitHub.',
    },
  },

  /* ---------------------------------------------------------------- */
  'generus': {
    hook: {
      en: 'Three or four officers scan 300 people at the door, and every record still lands once the signal returns.',
      id: 'Tiga atau empat petugas memindai 300 orang di pintu, dan setiap catatan tetap masuk begitu sinyal kembali.',
    },
    status: {
      en: 'Live · in daily use',
      id: 'Tayang · dipakai harian',
    },
    problem: {
      en: 'Attendance, monthly curriculum targets and Qur’an reading progress lived in notebooks, spreadsheets and group chats. Nobody above group level could see what was happening below them, and the 300-person village gathering had no reliable way to record who came.',
      id: 'Presensi, target kurikulum bulanan, dan progres bacaan Al-Qur’an tersebar di buku, spreadsheet, dan grup chat. Pengurus di atas tingkat kelompok tidak bisa melihat kondisi di bawahnya, dan pengajian desa dengan 300 peserta tidak punya cara yang andal untuk mencatat siapa yang datang.',
    },
    goals: {
      en: [
        'One installable app for admins on phones and the curriculum team on laptops.',
        'A 300-person gathering scanned by several officers at once, offline, without duplicates.',
        'Access enforced in the database, so the curriculum team sees aggregates and never an individual row.',
      ],
      id: [
        'Satu aplikasi yang bisa dipasang untuk admin di HP dan tim kurikulum di laptop.',
        'Pengajian 300 peserta dipindai beberapa petugas sekaligus, offline, tanpa duplikasi.',
        'Hak akses ditegakkan di database, sehingga tim kurikulum melihat angka agregat dan tidak pernah baris data pribadi.',
      ],
    },
    challenge: {
      en: 'The hard requirement was the village gathering: no dependable signal, cheap phones, and 300 people arriving at once. Each scan had to confirm locally in under a second, survive a closed tab, and sync idempotently later. Permissions were just as awkward — six roles bound to a unit and everything beneath it.',
      id: 'Kebutuhan terberatnya adalah pengajian desa: sinyal tidak bisa diandalkan, HP murah, dan 300 orang datang bersamaan. Setiap scan harus terkonfirmasi lokal dalam kurang dari satu detik, bertahan saat tab ditutup, dan tersinkron secara idempoten kemudian. Hak aksesnya sama rumitnya — enam peran yang terikat pada satu unit dan seluruh turunannya.',
    },
    solution: {
      en: 'I built a Next.js PWA: scanning is handled by the browser’s BarcodeDetector with a zxing WASM fallback, every scan is queued in IndexedDB through Dexie, duplicates are dropped, and the queue syncs with ON CONFLICT DO NOTHING. Each unit carries an ltree path, so “this unit and everything below it” is one indexed condition; Postgres row-level security applies it to every table, and the curriculum team reads aggregates through security-definer functions. The data model, migrations and RLS are covered by 137 tests running on PGlite, with no Docker in the loop.',
      id: 'Saya membangun PWA Next.js: pemindaian memakai BarcodeDetector bawaan browser dengan cadangan zxing WASM, setiap scan diantrikan di IndexedDB lewat Dexie, duplikasi diabaikan, dan antrean disinkronkan dengan ON CONFLICT DO NOTHING. Setiap unit punya path ltree, sehingga “unit ini dan semua turunannya” cukup satu kondisi ber-indeks; row-level security Postgres menerapkannya di setiap tabel, dan tim kurikulum membaca angka agregat lewat fungsi security-definer. Model data, migrasi, dan RLS ditutup 137 test yang berjalan di PGlite, tanpa Docker.',
    },
    result: {
      en: 'The app is live at pantau-generus.vercel.app and used across one district — 10 villages, 60 groups, about 5,000 members. A 300-person gathering is now recorded by three or four officers on their own phones, and the curriculum team finally reads achievement figures without touching individual records.',
      id: 'Aplikasinya tayang di pantau-generus.vercel.app dan dipakai di satu daerah — 10 desa, 60 kelompok, sekitar 5.000 generus. Pengajian 300 peserta kini tercatat oleh tiga atau empat petugas di HP masing-masing, dan tim kurikulum akhirnya membaca angka capaian tanpa menyentuh data pribadi.',
    },
  },
};

export const storyOf = (slug: string): Story | undefined => stories[slug];

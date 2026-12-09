import type { Lang } from './site';

type T = Record<Lang, string>;
type TL = Record<Lang, string[]>;

/* ------------------------------------------------------------------ *
 * 00 — META / SEO
 * ------------------------------------------------------------------ */
export const meta: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'Nur Amin — Software Engineer: Web, Mobile & IoT',
    description:
      'Software engineer in Klaten, Central Java, building web apps (Laravel, Next.js), mobile apps (Flutter, Kotlin) and ESP32 IoT systems end to end. Portfolio and services.',
  },
  id: {
    title: 'Nur Amin — Software Engineer: Web, Aplikasi Mobile & IoT',
    description:
      'Jasa pembuatan aplikasi web, aplikasi mobile, dan sistem IoT di Klaten, Jawa Tengah: Laravel, Next.js, Flutter, ESP32. Lihat portofolio, layanan, dan kontak.',
  },
};

/** Judul & deskripsi meta untuk halaman Karya, Layanan, dan Profil. */
export const pageMeta: Record<'projects' | 'services' | 'about' | 'contact', Record<Lang, { title: string; description: string }>> = {
  projects: {
    en: {
      title: 'Work — Nur Amin',
      description:
        'Every system Nur Amin has shipped: Laravel and Next.js web apps, Flutter and Kotlin apps, and ESP32 IoT devices — each with its problem, build and spec sheet.',
    },
    id: {
      title: 'Karya — Nur Amin',
      description:
        'Semua sistem yang pernah diselesaikan Nur Amin: aplikasi web Laravel dan Next.js, aplikasi Flutter dan Kotlin, serta perangkat IoT ESP32 — lengkap dengan lembar spesifikasinya.',
    },
  },
  services: {
    en: {
      title: 'Services — Nur Amin',
      description:
        'IoT systems, web applications and mobile apps (Flutter or Kotlin), written as order sheets: scope, deliverables, timeline, limits, and the projects that prove each one.',
    },
    id: {
      title: 'Layanan — Nur Amin',
      description:
        'Jasa sistem IoT, aplikasi web, dan aplikasi mobile (Flutter atau Kotlin), ditulis sebagai lembar pesanan: lingkup, hasil serah-terima, waktu, batas, dan proyek yang membuktikannya.',
    },
  },
  contact: {
    en: {
      title: 'Contact — Nur Amin',
      description:
        'Hire Nur Amin or commission an IoT system, web app or mobile app. Email, phone and WhatsApp, plus what to include so you get a written scope back fast.',
    },
    id: {
      title: 'Kontak — Nur Amin',
      description:
        'Rekrut Nur Amin atau pesan sistem IoT, aplikasi web, atau aplikasi mobile. Email, telepon, dan WhatsApp, serta hal yang perlu disertakan agar lingkupnya cepat dibalas.',
    },
  },
  about: {
    en: {
      title: 'About — Nur Amin',
      description:
        'Computer Engineering graduate from Klaten, now a Web Developer at Kembar Futa Group. Background, capabilities by system layer, experience and certifications.',
    },
    id: {
      title: 'Profil — Nur Amin',
      description:
        'Sarjana Teknik Komputer dari Klaten, kini Web Developer di Kembar Futa Group. Latar belakang, kemampuan per lapisan sistem, pengalaman, dan sertifikasi.',
    },
  },
};

/* ------------------------------------------------------------------ *
 * 01 — HERO
 * ------------------------------------------------------------------ */
export const hero: {
  status: T; statement: T; sub: T; ctaWork: T; ctaContact: T; ctaServices: T; figure: T;
} = {
  status: { en: 'Open to a role · or a commission', id: 'Terbuka untuk posisi · atau proyek' },
  // Bagian di dalam [kurung siku] menjadi aksen (lihat components/Accent.astro).
  statement: {
    en: 'From the sensor to the screen, built as [one system].',
    id: 'Dari sensor sampai layar, dibangun sebagai [satu sistem].',
  },
  // {n} diganti jumlah proyek saat build, supaya angkanya tidak pernah basi.
  sub: {
    en: 'I’m Nur Amin, a software engineer in Klaten. I build web apps, Flutter and Kotlin apps, and the ESP32 devices that feed them — {n} systems so far, and I have written every layer at least once.',
    id: 'Saya Nur Amin, software engineer di Klaten. Saya membangun aplikasi web, aplikasi Flutter dan Kotlin, serta perangkat ESP32 yang memasok datanya — sejauh ini {n} sistem, dan setiap lapisannya pernah saya tulis sendiri.',
  },
  ctaWork: { en: 'See the work', id: 'Lihat karyanya' },
  ctaServices: { en: 'Have something built', id: 'Bangunkan sesuatu untuk Anda' },
  ctaContact: { en: 'Get in touch', id: 'Hubungi saya' },
  figure: {
    en: 'Five layers — every project below is some arrangement of these',
    id: 'Lima lapisan — setiap proyek di bawah adalah susunan dari kelimanya',
  },
};

// Lima lapisan yang muncul berulang di semua proyek — perangkat, web, maupun model.
// Sengaja generik: ini pola kerja, bukan satu proyek tertentu.
export const layers: { node: T; note: T }[] = [
  { node: { en: 'Input', id: 'Masukan' }, note: { en: 'sensor, camera, RFID, a form', id: 'sensor, kamera, RFID, formulir' } },
  { node: { en: 'Logic', id: 'Logika' }, note: { en: 'ESP32 firmware, KNN model, business rules', id: 'firmware ESP32, model KNN, aturan bisnis' } },
  { node: { en: 'Transport', id: 'Transport' }, note: { en: 'MQTT, REST API', id: 'MQTT, REST API' } },
  { node: { en: 'Store', id: 'Penyimpanan' }, note: { en: 'MySQL, MongoDB, Supabase', id: 'MySQL, MongoDB, Supabase' } },
  { node: { en: 'Interface', id: 'Antarmuka' }, note: { en: 'web dashboard, mobile app', id: 'dasbor web, aplikasi mobile' } },
];

/* ------------------------------------------------------------------ *
 * 02 — ABOUT
 * ------------------------------------------------------------------ */
export const about: { short: T; body: TL; facts: { k: T; v: T }[] } = {
  // Versi beranda: dua kalimat. Versi lengkap (body) tinggal di halaman Profil.
  short: {
    en: 'I describe myself by the system rather than by one stack. A record, a request or a reading only becomes useful when it reaches someone who can act on it — and I would rather own that path than one layer of it.',
    id: 'Saya memperkenalkan diri lewat sistemnya, bukan lewat satu tumpukan teknologi. Catatan, permintaan, atau bacaan baru berguna ketika sampai ke orang yang bisa menindaklanjutinya — dan saya lebih suka memegang jalur itu daripada satu lapisannya saja.',
  },
  body: {
    en: [
      'I graduated in Computer Engineering from Universitas Teknologi Yogyakarta with a 3.74 GPA. Most of what I know came from finishing things: taking a system from an empty repository to something people use, and fixing whatever broke on the way — a slow query, an API that refused its payload, a layout that fell apart on a cheap phone.',
      'That is why I describe myself by the whole system rather than by one stack. The interesting part is never the framework: it is what happens between a reading and a decision — validation, storage, permissions, and the screen that finally shows it. I like holding all of those at once, whether the data starts in a form, an app or a sensor.',
      'From November 2025 to May 2026 I did that in R&D at PT Global Tani Solution: the company site, Flutter apps, the firmware behind them, and the documentation for all of it. Since July 2026 I have been a Web Developer at Kembar Futa Group, building company sites from the database to the page. What I want to get right next is the part that has to keep running when nobody is watching: backend architecture and system design.',
    ],
    id: [
      'Saya lulus dari Teknik Komputer Universitas Teknologi Yogyakarta dengan IPK 3,74. Sebagian besar yang saya kuasai datang dari menuntaskan sesuatu: membawa sebuah sistem dari repositori kosong sampai dipakai orang, dan membereskan apa pun yang rusak di tengah jalan — query yang lambat, API yang menolak datanya, tata letak yang berantakan di ponsel murah.',
      'Karena itu saya memperkenalkan diri lewat sistemnya yang utuh, bukan lewat satu tumpukan teknologi. Bagian yang menarik bukan framework-nya: yang menarik adalah apa yang terjadi antara sebuah bacaan dan sebuah keputusan — validasi, penyimpanan, hak akses, dan layar yang akhirnya menampilkannya. Saya suka memegang semuanya sekaligus, entah datanya bermula dari formulir, aplikasi, atau sensor.',
      'Dari November 2025 sampai Mei 2026 saya melakukannya di R&D PT Global Tani Solution: situs perusahaan, aplikasi Flutter, firmware di belakangnya, dan dokumentasi untuk semuanya. Sejak Juli 2026 saya menjadi Web Developer di Kembar Futa Group, membangun situs perusahaan dari basis data sampai halamannya. Yang ingin saya kuasai berikutnya adalah bagian yang harus tetap hidup saat tidak ada yang mengawasi: arsitektur backend dan desain sistem.',
    ],
  },
  facts: [
    { k: { en: 'Degree', id: 'Pendidikan' }, v: { en: 'B.Eng. Computer Engineering, UTY', id: 'S1 Teknik Komputer, UTY' } },
    { k: { en: 'GPA', id: 'IPK' }, v: { en: '3.74 / 4.00', id: '3,74 / 4,00' } },
    { k: { en: 'Based in', id: 'Domisili' }, v: { en: 'Klaten, Central Java', id: 'Klaten, Jawa Tengah' } },
    { k: { en: 'Languages', id: 'Bahasa' }, v: { en: 'Indonesian (native), English (working proficiency)', id: 'Indonesia (ibu), Inggris (kemampuan kerja)' } },
  ],
};

/* ------------------------------------------------------------------ *
 * 03 — CAPABILITIES
 * Level ditulis sebagai kata, bukan persentase — persentase kemampuan
 * tidak punya satuan yang jujur.
 * ------------------------------------------------------------------ */
export const capabilitiesNote: T = {
  en: 'Grouped by the layer of a system each one lives in. The number is how many projects on this site use it — counted from their stacks, not estimated.',
  id: 'Dikelompokkan menurut lapisan sistem tempat masing-masing bekerja. Angkanya adalah jumlah proyek di situs ini yang memakainya — dihitung dari stack-nya, bukan perkiraan.',
}

/**
 * `match` = nama di `stack` proyek yang dihitung sebagai pemakaian teknologi ini.
 * Kosongkan bila tidak ada proyek di situs yang memakainya; angkanya lalu disembunyikan.
 */
export const capabilities: { layer: T; items: { name: string; core?: boolean; match: string[] }[] }[] = [
  {
    layer: { en: 'Interface — web & mobile', id: 'Antarmuka — web & mobile' },
    items: [
      { name: 'Flutter', match: ['Flutter'] },
      { name: 'Kotlin / Jetpack Compose', match: ['Kotlin', 'Jetpack Compose'] },
      { name: 'React / Next.js', match: ['Next.js'] },
      { name: 'Vue / Nuxt', match: ['Vue', 'Nuxt 3', 'Nuxt 4'] },
      { name: 'TypeScript', match: ['TypeScript'] },
      { name: 'JavaScript', match: ['JavaScript', 'Alpine.js'] },
      { name: 'Tailwind CSS', match: ['Tailwind CSS'] },
      { name: 'HTML / CSS', match: [] },
      { name: 'WordPress', match: ['WordPress', 'Elementor Pro', 'WooCommerce'] },
    ]
  },
  {
    layer: { en: 'Logic — services & models', id: 'Logika — layanan & model' },
    items: [
      { name: 'PHP / Laravel', match: ['Laravel', 'Laravel 12', 'PHP', 'PHP 8.2'] },
      { name: 'Python / Flask', match: ['Python', 'Flask'] },
      { name: 'OpenCV / scikit-learn', match: ['OpenCV', 'scikit-learn', 'dlib'] },
      { name: 'Node.js', match: [] },
      { name: 'RapidMiner', match: [] },
    ]
  },
  {
    layer: { en: 'Data & storage', id: 'Data & penyimpanan' },
    items: [
      { name: 'MySQL', match: ['MySQL'] },
      { name: 'PostgreSQL / Supabase', match: ['PostgreSQL', 'Supabase'] },
      { name: 'MongoDB', match: [] },
    ]
  },
  {
    layer: { en: 'Devices & firmware', id: 'Perangkat & firmware' },
    items: [
      { name: 'ESP32 / Arduino', match: ['ESP32', 'ESP8266', 'ESP32-CAM', 'Arduino C++'] },
      { name: 'MQTT', match: ['MQTT', 'Firebase RTDB'] },
      { name: 'Sensors & wiring', match: ['HC-SR04', 'MFRC522', 'Buzzer'] },
      { name: 'C++', match: ['C++', 'Arduino C++'] },
    ]
  },
  {
    layer: { en: 'Tools', id: 'Perkakas' },
    items: [
      { name: 'Git & GitHub', match: [] },
      { name: 'Postman', match: [] },
      { name: 'Figma', match: [] },
      { name: 'CorelDRAW', match: [] },
    ],
  },
];

/* ------------------------------------------------------------------ *
 * 05 — EXPERIENCE
 * ------------------------------------------------------------------ */
export const experience: {
  /** `work` = pekerjaan, `internship` = kerja praktik, `organization` = organisasi kampus. */
  kind: 'work' | 'internship' | 'organization'; role: T; org: string; period: T; current?: boolean; points: TL;
  /** Akhir periode sebagai YYYYMM (masih berjalan = 999999) — urutan garis waktu di Profil. */
  end: number;
  /** Slug proyek yang dikerjakan dalam peran ini. */
  projects?: string[];
}[] = [
  {
    kind: 'work',
    role: { en: 'Web Developer', id: 'Web Developer' },
    org: 'Kembar Futa Group',
    period: { en: 'Jul 2026 — present', id: 'Jul 2026 — sekarang' },
    end: 999999,
    projects: ['kembar-futagroup-site', 'jasa-cor-logam-site', 'futastone-site'],
    current: true,
    points: {
      en: [
        'Build and maintain the group’s websites, from the database to the published page.',
        'Laravel APIs with Filament admin panels, rendered server-side in Nuxt, so staff edit every word without a developer.',
        'Integrate with the systems the group already runs, such as Odoo for vacancies and applications.',
        'Carry features from requirement through testing to deployment.',
      ],
      id: [
        'Membangun dan merawat situs web grup, dari basis data sampai halaman yang terbit.',
        'API Laravel dengan panel admin Filament, dirender di server oleh Nuxt, sehingga staf bisa menyunting setiap kata tanpa developer.',
        'Mengintegrasikan dengan sistem yang sudah dipakai grup, seperti Odoo untuk lowongan dan lamaran.',
        'Membawa fitur dari kebutuhan, pengujian, sampai penerapan.',
      ],
    },
  },
  {
    kind: 'work',
    role: { en: 'Research & Development', id: 'Research & Development' },
    org: 'PT Global Tani Solution',
    period: { en: 'Nov 2025 — May 2026', id: 'Nov 2025 — Mei 2026' },
    end: 202605,
    projects: ['tani-solution-web', 'ferticore-presisi', 'pestzone-spray'],
    points: {
      en: [
        'Wrote and tested the firmware behind the company’s IoT devices.',
        'Assembled and soldered hardware, then took it through to a working unit.',
        'Built the Flutter dashboards and the admin console the field devices report into.',
        'Kept the technical documentation current so the next person did not start from zero.',
        'Coordinated with the team across the hardware and software halves of a build.',
      ],
      id: [
        'Menulis dan menguji firmware untuk perangkat IoT perusahaan.',
        'Merakit dan menyolder perangkat keras sampai menjadi unit yang berfungsi.',
        'Membangun dasbor Flutter dan konsol admin tempat perangkat lapangan melapor.',
        'Menjaga dokumentasi teknis tetap mutakhir agar orang berikutnya tidak mulai dari nol.',
        'Berkoordinasi dengan tim pada sisi perangkat keras maupun perangkat lunak.',
      ],
    },
  },
  {
    kind: 'internship',
    role: { en: 'Internship — Attendance System', id: 'Kerja Praktik — Sistem Presensi' },
    org: 'SMK Negeri 1 Trucuk',
    period: { en: 'Oct — Dec 2024', id: 'Okt — Des 2024' },
    end: 202412,
    projects: ['rfid-esp32cam-attendance'],
    points: {
      en: [
        'Built the school’s RFID + ESP32-CAM attendance terminal, from wiring to both firmwares.',
        'Built the web dashboard behind it: attendance records, student data, class data and the lesson timetable.',
      ],
      id: [
        'Membangun terminal presensi RFID + ESP32-CAM untuk sekolah, dari perakitan sampai kedua firmware-nya.',
        'Membangun dasbor web di belakangnya: rekap presensi, data siswa, data kelas, dan jadwal pelajaran.',
      ],
    },
  },
  {
    kind: 'organization',
    role: { en: 'Media & Public Relations Staff', id: 'Staf Media dan Humas' },
    org: 'PPK ORMAWA DIKTI — UKM Olahraga UTY',
    period: { en: '2024', id: '2024' },
    end: 202412,
    points: {
      en: [
        'Ran the programme’s social media during the grant period.',
        'Documented events and produced the accompanying publication material.',
        'Handled official correspondence for the team.',
      ],
      id: [
        'Mengelola media sosial program selama masa pendanaan.',
        'Mendokumentasikan kegiatan dan menyiapkan materi publikasinya.',
        'Menangani surat-menyurat resmi tim.',
      ],
    },
  },
  {
    kind: 'organization',
    role: { en: 'Administration & Public Relations Staff', id: 'Staf Administrasi dan Humas' },
    org: 'UKM Olahraga, Universitas Teknologi Yogyakarta',
    period: { en: '2021 — 2024', id: '2021 — 2024' },
    end: 202411,
    points: {
      en: [
        'Planned and published social media content for the organisation.',
        'Maintained the document archive across three years of activity.',
        'Kept inventory records for shared equipment.',
      ],
      id: [
        'Merencanakan dan menerbitkan konten media sosial organisasi.',
        'Merawat arsip dokumen selama tiga tahun kepengurusan.',
        'Mengelola data inventaris peralatan bersama.',
      ],
    },
  },
];

/* ------------------------------------------------------------------ *
 * 06 — CREDENTIALS
 * ------------------------------------------------------------------ */
export const education = {
  degree: { en: 'Bachelor of Computer Engineering', id: 'S1 Teknik Komputer' } as T,
  institution: 'Universitas Teknologi Yogyakarta',
  period: { en: 'Graduated 2025 · GPA 3.74', id: 'Lulus 2025 · IPK 3,74' } as T,
  note: {
    en: 'Concentration in Internet of Things. The coursework went straight into the flood-warning and attendance systems built during the degree.',
    id: 'Konsentrasi Internet of Things. Materi kuliahnya langsung dibawa ke sistem peringatan banjir dan presensi yang dibangun selama kuliah.',
  } as T,
  /** Urutan di garis waktu Profil (YYYYMM; bulan kelulusan tidak dicatat, cukup untuk mengurutkan). */
  end: 202506,
  projects: ['flood-early-warning', 'face-attendance-knn', 'geo-attendance'],
};

/** Proyek di luar peran mana pun — eksplorasi sendiri dan pekerjaan klien/freelance. Diisi otomatis. */
export const independent: { role: T; note: T } = {
  role: { en: 'Own explorations & client work', id: 'Eksplorasi sendiri & proyek klien' },
  note: {
    en: 'Built outside any role: systems I wanted to exist, and freelance projects for clients.',
    id: 'Dibangun di luar peran mana pun: sistem yang ingin saya wujudkan sendiri, dan proyek freelance untuk klien.',
  },
};

export const certifications: { title: T; issuer: string }[] = [
  { title: { en: 'Junior Web Developer', id: 'Asisten Pengembang Web' }, issuer: 'BNSP' },
  { title: { en: 'Data Engineering', id: 'Data Engineering' }, issuer: 'Altair RapidMiner' },
  { title: { en: 'Machine Learning', id: 'Machine Learning' }, issuer: 'Altair RapidMiner' },
];

/* ------------------------------------------------------------------ *
 * 07 — CONTACT
 * ------------------------------------------------------------------ */
export const contact: {
  lead: T; body: T; note: T;
  paths: { who: T; line: T }[];
  briefTitle: T; brief: TL;
} = {
  lead: { en: 'Let’s talk', id: 'Mari berbicara' },
  body: {
    en: 'Two kinds of message land here. One is a role — ideally one where the data, the system around it and the people reading it are treated as a single problem. The other is something you need built. Either way, a short description is enough to start — one address, no form to fill in.',
    id: 'Ada dua jenis pesan yang sampai ke sini. Yang pertama tawaran posisi — idealnya yang memperlakukan data, sistem di sekitarnya, dan orang yang membacanya sebagai satu persoalan. Yang kedua sesuatu yang perlu Anda bangun. Apa pun itu, deskripsi singkat sudah cukup untuk memulai — satu alamat, tanpa formulir.',
  },
  note: {
    en: 'Usually replies within a day.',
    id: 'Biasanya dibalas dalam sehari.',
  },
  paths: [
    {
      who: { en: 'Hiring', id: 'Merekrut' },
      line: {
        en: 'Send the role and what the team is stuck on. I will tell you honestly whether I am the right fit.',
        id: 'Kirimkan posisinya dan apa yang sedang menyulitkan tim. Saya akan jujur menilai apakah saya cocok.',
      },
    },
    {
      who: { en: 'Commissioning work', id: 'Memesan pekerjaan' },
      line: {
        en: 'Describe the problem in your own words. You get a written scope and a price back before anything begins.',
        id: 'Ceritakan persoalannya dengan kalimat Anda sendiri. Anda akan menerima lingkup tertulis dan harganya sebelum apa pun dimulai.',
      },
    },
  ],
  briefTitle: { en: 'Helpful to include', id: 'Baik untuk disertakan' },
  brief: {
    en: [
      'What the system should do, in one or two sentences.',
      'Who will use it, and on what device.',
      'Whether hardware is involved, and whether it already exists.',
      'When you need it, and roughly what you have set aside for it.',
    ],
    id: [
      'Apa yang harus dilakukan sistemnya, dalam satu dua kalimat.',
      'Siapa yang akan memakainya, dan lewat perangkat apa.',
      'Apakah ada perangkat kerasnya, dan apakah sudah tersedia.',
      'Kapan Anda membutuhkannya, dan kira-kira berapa yang sudah dialokasikan.',
    ],
  },
};

/* ------------------------------------------------------------------ *
 * PROFIL — prinsip kerja, angka, garis waktu
 * Prinsip diturunkan dari hal yang memang ada di proyek & layanan:
 * kontrak tertulis, antrean offline, dokumentasi serah-terima.
 * ------------------------------------------------------------------ */
export const principles: { title: T; body: T }[] = [
  {
    title: { en: 'One owner, start to finish', id: 'Satu penanggung jawab, awal sampai akhir' },
    body: {
      en: 'From schema to screen, one person answers for the data arriving intact. No gap between back end and front end to argue about.',
      id: 'Dari skema sampai layar, satu orang menjawab untuk data yang tiba utuh. Tidak ada celah antara back end dan front end yang perlu diperdebatkan.',
    },
  },
  {
    title: { en: 'Agree the contract first', id: 'Sepakati kontraknya dulu' },
    body: {
      en: 'Data model, roles and API endpoints are written down before either side is built, so the back end and the screens meet in the middle.',
      id: 'Model data, peran, dan endpoint API ditulis sebelum salah satu sisi dibangun, sehingga back end dan layarnya bertemu di tengah.',
    },
  },
  {
    title: { en: 'Built for bad conditions', id: 'Dibangun untuk kondisi buruk' },
    body: {
      en: 'Weak signal, a cheap phone, an app closed mid-sync: offline queues, retries and clear error states are part of the scope, not an afterthought.',
      id: 'Sinyal lemah, ponsel murah, aplikasi tertutup saat sinkron: antrean offline, percobaan ulang, dan pesan galat yang jelas masuk lingkup kerja, bukan tambahan belakangan.',
    },
  },
  {
    title: { en: 'Leave it documented', id: 'Tinggalkan dokumentasinya' },
    body: {
      en: 'A README that actually runs, the API contract, and a short guide for whoever administers it — so the next person, or you, does not start from zero.',
      id: 'README yang benar-benar bisa dijalankan, kontrak API, dan panduan singkat untuk pengelolanya — supaya orang berikutnya, atau Anda, tidak mulai dari nol.',
    },
  },
];

export const aboutUi: Record<string, T> = {
  principles: { en: 'How I work', id: 'Cara saya bekerja' },
  journey: { en: 'Journey', id: 'Perjalanan' },
  journeyNote: {
    en: 'Where I worked and studied, and the systems built in each place. Each project code opens its sheet.',
    id: 'Tempat saya bekerja dan belajar, beserta sistem yang dibangun di masing-masing. Setiap kode proyek membuka lembarnya.',
  },
  nameplate: { en: 'Nameplate', id: 'Pelat nama' },
  now: { en: 'Now', id: 'Sekarang' },
  status: { en: 'Available', id: 'Tersedia' },
  kindWork: { en: 'Work', id: 'Kerja' },
  kindOrg: { en: 'Organisation', id: 'Organisasi' },
  kindIntern: { en: 'Internship', id: 'Kerja praktik' },
  kindOwn: { en: 'Independent', id: 'Mandiri' },
  nowYear: { en: 'Now', id: 'Kini' },
  built: { en: 'Built here', id: 'Dibangun di sini' },
  kindStudy: { en: 'Study', id: 'Studi' },
  kindShipped: { en: 'Shipped', id: 'Selesai' },
  statSystems: { en: 'Systems shipped', id: 'Sistem selesai' },
  statLive: { en: 'Live on the web', id: 'Tayang di web' },
  statLayers: { en: 'System layers covered', id: 'Lapisan sistem dikuasai' },
  statOpen: { en: 'Open-source repositories', id: 'Repositori terbuka' },
  closing: { en: 'What I hold on to', id: 'Yang saya pegang' },
};

export const quote: T = {
  en: '“Do’akan usahamu, usahakan do’amu.” — Pray over your effort; put effort into your prayer.',
  id: '“Do’akan usahamu, usahakan do’amu.”',
};

/* ------------------------------------------------------------------ *
 * NAV
 * ------------------------------------------------------------------ */
/** Menu utama: empat halaman, masing-masing dengan pasangan EN/ID. */
export const nav: { key: 'projects' | 'services' | 'about' | 'contact'; label: T }[] = [
  { key: 'projects', label: { en: 'Work', id: 'Karya' } },
  { key: 'services', label: { en: 'Services', id: 'Layanan' } },
  { key: 'about', label: { en: 'About', id: 'Profil' } },
  { key: 'contact', label: { en: 'Contact', id: 'Kontak' } },
];

/** Proyek yang tampil di "Karya terpilih" beranda, sesuai urutan ini. Sisanya di arsip. */
export const featured: string[] = [
  'kembar-futagroup-site',
  'generus',
  'ferticore-presisi',
  'duitku-finance',
  'rfid-esp32cam-attendance',
];

/** Kepala halaman Karya, Layanan, dan Profil. */
export const pageIntro: Record<'projects' | 'services' | 'about' | 'contact', { title: T; lead: T; body: T }> = {
  projects: {
    title: { en: 'Work', id: 'Karya' },
    lead: { en: 'Every system, [one sheet each].', id: 'Setiap sistem, [satu lembar].' },
    body: {
      en: 'All {n} projects on one index. Each opens to the problem it solved, how it was built, and the spec sheet behind it.',
      id: 'Seluruh {n} proyek dalam satu indeks. Masing-masing terbuka ke persoalan yang diselesaikan, cara membangunnya, dan lembar spesifikasinya.',
    },
  },
  services: {
    title: { en: 'Services', id: 'Layanan' },
    lead: { en: 'Work I take on, [written as order sheets].', id: 'Pekerjaan yang saya terima, [ditulis sebagai lembar pesanan].' },
    body: {
      en: 'What is inside the scope, what you receive at the end, where it stops, and where I have done it before.',
      id: 'Apa yang ada di dalam lingkup, apa yang Anda terima di akhir, di mana batasnya, dan di mana saya pernah mengerjakannya.',
    },
  },
  contact: {
    title: { en: 'Contact', id: 'Kontak' },
    lead: { en: 'Tell me what has to [talk to what].', id: 'Ceritakan apa yang harus [terhubung ke apa].' },
    body: {
      en: 'Two kinds of message land here: a role, or something you need built. A short description is enough to start — one address, no form to fill in.',
      id: 'Ada dua jenis pesan yang sampai ke sini: tawaran posisi, atau sesuatu yang perlu Anda bangun. Deskripsi singkat sudah cukup untuk memulai — satu alamat, tanpa formulir.',
    },
  },
  about: {
    title: { en: 'About', id: 'Profil' },
    lead: { en: 'Responsible for [the whole build].', id: 'Bertanggung jawab atas [seluruh jalurnya].' },
    body: {
      en: 'Background, the tools I reach for, where I have worked, and what I studied.',
      id: 'Latar belakang, alat yang saya pakai, tempat saya bekerja, dan apa yang saya pelajari.',
    },
  },
};

export const sectionTitles: Record<string, T> = {
  about: { en: 'About', id: 'Profil' },
  services: { en: 'Services', id: 'Layanan' },
  capabilities: { en: 'Capabilities', id: 'Kemampuan' },
  projects: { en: 'Selected work', id: 'Karya terpilih' },
  archive: { en: 'Index', id: 'Indeks' },
  experience: { en: 'Experience', id: 'Pengalaman' },
  experienceWork: { en: 'Work', id: 'Pekerjaan' },
  experienceOrg: { en: 'Organisations', id: 'Organisasi' },
  credentials: { en: 'Education & certification', id: 'Pendidikan & sertifikasi' },
  contact: { en: 'Contact', id: 'Kontak' },
};

export const ui: Record<string, T> = {
  skipToContent: { en: 'Skip to content', id: 'Lewati ke konten' },
  menu: { en: 'Menu', id: 'Menu' },
  close: { en: 'Close', id: 'Tutup' },
  theme: { en: 'Toggle theme', id: 'Ganti tema' },
  langSwitch: { en: 'Baca dalam Bahasa Indonesia', id: 'Read in English' },
  repo: { en: 'Source', id: 'Kode sumber' },
  live: { en: 'Live', id: 'Daring' },
  privateSource: { en: 'Source private — client project', id: 'Kode sumber privat — proyek klien' },
  stack: { en: 'Stack', id: 'Teknologi' },
  email: { en: 'Email', id: 'Surel' },
  phone: { en: 'Phone', id: 'Telepon' },
  whatsapp: { en: 'WhatsApp', id: 'WhatsApp' },
  elsewhere: { en: 'Elsewhere', id: 'Tautan lain' },
  rights: { en: 'All rights reserved.', id: 'Hak cipta dilindungi.' },
  builtWith: { en: 'Built with Astro. Typeset in IBM Plex.', id: 'Dibangun dengan Astro. Tipografi IBM Plex.' },
  revision: { en: 'Revision', id: 'Revisi' },
  updated: { en: 'Updated', id: 'Diperbarui' },
  backToTop: { en: 'Back to top', id: 'Kembali ke atas' },

  // Klasifikasi & daftar proyek
  filterAll: { en: 'All', id: 'Semua' },
  filterLabel: { en: 'Filter by field', id: 'Saring menurut bidang' },
  showing: { en: 'Showing', id: 'Menampilkan' },
  of: { en: 'of', id: 'dari' },
  entries: { en: 'entries', id: 'entri' },
  readEntry: { en: 'Open the full entry', id: 'Buka entri lengkap' },

  // Halaman detail
  backToIndex: { en: 'All projects', id: 'Semua proyek' },
  overview: { en: 'Overview', id: 'Tinjauan' },
  functionBlock: { en: 'Function', id: 'Fungsi' },
  featuresBlock: { en: 'What it does', id: 'Yang dikerjakan' },
  notesBlock: { en: 'Technical notes', id: 'Catatan teknis' },
  mediaBlock: { en: 'In pictures', id: 'Dalam gambar' },
  roleLabel: { en: 'My role', id: 'Peran saya' },
  yearLabel: { en: 'Year', id: 'Tahun' },
  fieldLabel: { en: 'Field', id: 'Bidang' },
  prevProject: { en: 'Previous', id: 'Sebelumnya' },
  nextProject: { en: 'Next', id: 'Berikutnya' },
  moreIn: { en: 'More in this field', id: 'Lainnya di bidang ini' },

  // Layanan
  scopeBlock: { en: 'Scope of work', id: 'Lingkup kerja' },
  deliverablesBlock: { en: 'You receive', id: 'Yang Anda terima' },
  proof: { en: 'Proven in', id: 'Terbukti pada' },
  howItWorks: { en: 'How working together goes', id: 'Bagaimana kerja samanya berjalan' },
  startBrief: { en: 'Describe your problem', id: 'Ceritakan persoalan Anda' },

  // Beranda & halaman baru
  moreAbout: { en: 'More about me', id: 'Selengkapnya tentang saya' },
  allWork: { en: 'All work', id: 'Semua karya' },
  allServices: { en: 'All services in detail', id: 'Rincian semua layanan' },
  selectedNote: { en: '{k} of {n}. The rest are in the index.', id: '{k} dari {n}. Sisanya ada di indeks.' },
  openSpec: { en: 'Open spec', id: 'Buka spec' },
  liveSite: { en: 'Live site', id: 'Situs' },

  // Studi kasus
  problem: { en: 'Problem', id: 'Masalah' },
  goals: { en: 'Goals', id: 'Tujuan' },
  challenge: { en: 'Challenge', id: 'Tantangan' },
  solution: { en: 'Solution', id: 'Solusi' },
  result: { en: 'Result', id: 'Hasil' },
  status: { en: 'Status', id: 'Status' },
  specSheet: { en: 'Spec sheet', id: 'Lembar spesifikasi' },
  caseStudy: { en: 'Case study', id: 'Studi kasus' },
  core: { en: 'Core', id: 'Inti' },
  projectsUsing: { en: 'projects', id: 'proyek' },
  ctaHeadline: { en: 'Have a system [in mind]?', id: 'Punya sistem [dalam bayangan]?' },
  ctaBody: {
    en: 'A short description is enough to start. You get a written scope and a number back.',
    id: 'Deskripsi singkat sudah cukup untuk memulai. Anda akan menerima lingkup tertulis dan angkanya.',
  },
  ctaButton: { en: 'Start a conversation', id: 'Mulai percakapan' },
  references: {
    en: 'References from past clients are available on request.',
    id: 'Referensi dari klien sebelumnya tersedia atas permintaan.',
  },
};

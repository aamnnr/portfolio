import type { Lang } from './site';

type T = Record<Lang, string>;
type TL = Record<Lang, string[]>;

/* ------------------------------------------------------------------ *
 * LAYANAN
 * Ditulis sebagai lembar pesanan kerja, bukan paket berlangganan:
 * lingkup, hasil serah-terima, estimasi waktu, dan bukti pekerjaan
 * sejenis yang sudah pernah selesai. Harga menyusul percakapan.
 * ------------------------------------------------------------------ */
export type Service = {
  code: string;
  title: T;
  summary: T;
  /** Yang dikerjakan di dalam lingkup. */
  scope: TL;
  /** Yang benar-benar diserahkan pada akhir pekerjaan. */
  deliverables: TL;
  timeline: T;
  /** Batas jujur — kapan sebaiknya mencari orang lain. */
  notFor: T;
  /** Slug proyek yang membuktikan layanan ini pernah dikerjakan. */
  proof: string[];
};

export const services: Service[] = [
  {
    code: 'S-01',
    title: { en: 'End-to-end IoT systems', id: 'Sistem IoT ujung-ke-ujung' },
    summary: {
      en: 'A device that reads something real, a link that carries the reading out, and a screen where someone can act on it — built as one system rather than three subcontracts.',
      id: 'Perangkat yang membaca sesuatu yang nyata, jalur yang membawa bacaannya keluar, dan layar tempat seseorang bisa menindaklanjutinya — dibangun sebagai satu sistem, bukan tiga pekerjaan terpisah.',
    },
    scope: {
      en: [
        'Sensor selection and wiring for the quantity you actually need measured.',
        'ESP32 / Arduino firmware, including Wi-Fi provisioning and recovery from power loss.',
        'MQTT topic and payload design, agreed in writing before either side is built.',
        'A dashboard — web or mobile — showing live state, history, and manual control.',
        'Threshold and alerting logic, so the system speaks up instead of waiting to be checked.',
      ],
      id: [
        'Pemilihan sensor dan perkabelan untuk besaran yang memang perlu Anda ukur.',
        'Firmware ESP32 / Arduino, termasuk penyiapan Wi-Fi dan pemulihan setelah listrik padam.',
        'Perancangan topik dan muatan MQTT, disepakati tertulis sebelum kedua sisi dibangun.',
        'Dasbor — web atau mobile — berisi status langsung, riwayat, dan kendali manual.',
        'Logika ambang dan peringatan, agar sistem bersuara alih-alih menunggu diperiksa.',
      ],
    },
    deliverables: {
      en: [
        'Working hardware unit, assembled and tested.',
        'Firmware source with build and flashing instructions.',
        'Dashboard application and its source.',
        'A wiring diagram and an MQTT contract document.',
        'A short operator guide in Indonesian.',
      ],
      id: [
        'Unit perangkat keras yang berfungsi, sudah dirakit dan diuji.',
        'Sumber firmware beserta petunjuk build dan flashing.',
        'Aplikasi dasbor dan kode sumbernya.',
        'Diagram perkabelan dan dokumen kontrak MQTT.',
        'Panduan operator ringkas dalam Bahasa Indonesia.',
      ],
    },
    timeline: { en: 'Typically 3–8 weeks', id: 'Umumnya 3–8 minggu' },
    notFor: {
      en: 'Not the right fit for mass production runs or certified safety-critical equipment — I build working units and prototypes, not manufacturing lines.',
      id: 'Kurang cocok untuk produksi massal atau peralatan keselamatan bersertifikasi — saya membangun unit kerja dan purwarupa, bukan lini manufaktur.',
    },
    proof: ['ferticore-presisi', 'flood-early-warning', 'rfid-esp32cam-attendance'],
  },

  {
    code: 'S-02',
    title: { en: 'Web applications & company sites', id: 'Aplikasi web & situs perusahaan' },
    summary: {
      en: 'Information systems, admin dashboards and company profiles — built so your own staff can change the content afterwards without calling a developer.',
      id: 'Sistem informasi, dasbor admin, dan company profile — dibangun agar staf Anda sendiri bisa mengubah kontennya tanpa menelepon pengembang.',
    },
    scope: {
      en: [
        'Data model and user roles worked out before any screen is drawn.',
        'Back end in Laravel, Next.js or Express, whichever fits the hosting you already pay for.',
        'Admin panel for the content and records that will actually change over time.',
        'Authentication with password hashing, session handling and rate limiting.',
        'Responsive layouts, tested on the phones your users actually hold.',
        'Reports and exports to Excel or PDF where the work demands paperwork.',
        'Integration with what you already run — an ERP such as Odoo, a messaging bot, or a device feed if there is one.',
      ],
      id: [
        'Model data dan peran pengguna diselesaikan sebelum satu layar pun digambar.',
        'Back end dengan Laravel, Next.js, atau Express, mana yang cocok dengan hosting yang sudah Anda bayar.',
        'Panel admin untuk konten dan catatan yang memang akan berubah seiring waktu.',
        'Autentikasi dengan hashing kata sandi, penanganan sesi, dan pembatasan laju.',
        'Tata letak responsif, diuji pada ponsel yang benar-benar dipegang pengguna Anda.',
        'Laporan dan ekspor ke Excel atau PDF bila pekerjaannya menuntut berkas.',
        'Integrasi dengan sistem yang sudah Anda pakai — ERP seperti Odoo, bot pesan, atau data perangkat bila memang ada.',
      ],
    },
    deliverables: {
      en: [
        'Deployed application on your hosting or mine, your choice.',
        'Full source code in a repository you own.',
        'Database schema and seed data.',
        'Admin handover session plus a written guide.',
      ],
      id: [
        'Aplikasi yang sudah diterapkan di hosting Anda atau saya, terserah Anda.',
        'Seluruh kode sumber dalam repositori milik Anda.',
        'Skema basis data dan data awal.',
        'Sesi serah-terima admin plus panduan tertulis.',
      ],
    },
    timeline: { en: 'Typically 2–6 weeks', id: 'Umumnya 2–6 minggu' },
    notFor: {
      en: 'Not the right fit if you need a large team moving in parallel — I work alone, which suits one clear owner and one clear scope.',
      id: 'Kurang cocok bila Anda butuh tim besar yang bergerak paralel — saya bekerja sendiri, dan itu cocok untuk satu pemilik dan satu lingkup yang jelas.',
    },
    proof: ['kembar-futagroup-site', 'generus', 'geo-attendance'],
  },

  {
    code: 'S-03',
    title: { en: 'Mobile applications', id: 'Aplikasi mobile' },
    summary: {
      en: 'Android and iOS apps in Flutter, or native Android in Kotlin when the app needs the platform itself. Offline-first by default, because people open apps where the signal is weak. Hardware is optional — when there is a device on the other side, I can write its firmware too.',
      id: 'Aplikasi Android dan iOS dengan Flutter, atau Android native dengan Kotlin bila aplikasinya butuh platformnya langsung. Offline-first sejak awal, karena orang membuka aplikasi di tempat bersinyal lemah. Perangkat keras opsional — bila ada perangkat di seberangnya, firmware-nya pun bisa saya tulis.',
    },
    scope: {
      en: [
        'Choosing Flutter or native Kotlin (Jetpack Compose) based on what the app has to do.',
        'Offline-first data on the phone, synced to Supabase or your API when there is signal.',
        'Background work that finishes after the app is closed — sync, uploads, reminders.',
        'On-device camera features: QR scanning and receipt capture.',
        'Charts, notifications and home-screen widgets.',
        'When there is hardware: companion apps for ESP32 devices over MQTT or BLE, with an offline command queue.',
      ],
      id: [
        'Memilih Flutter atau Kotlin native (Jetpack Compose) sesuai kebutuhan aplikasinya.',
        'Data offline-first di HP, disinkronkan ke Supabase atau API Anda saat ada sinyal.',
        'Proses latar yang tetap selesai setelah aplikasi ditutup — sinkron, unggah, pengingat.',
        'Fitur kamera di perangkat: pemindai QR dan foto struk.',
        'Grafik, notifikasi, dan widget layar utama.',
        'Bila ada perangkat keras: aplikasi pendamping ESP32 lewat MQTT atau BLE, dengan antrean perintah luring.',
      ],
    },
    deliverables: {
      en: [
        'Signed Android build, plus an iOS build if you hold a developer account.',
        'Full source code — Flutter or Kotlin.',
        'The API or device contract the app expects, written down.',
        'Play Store submission assistance if you want it published.',
      ],
      id: [
        'Build Android tertanda tangan, plus build iOS bila Anda punya akun developer.',
        'Seluruh kode sumber — Flutter atau Kotlin.',
        'Kontrak API atau perangkat yang diharapkan aplikasi, tertulis.',
        'Pendampingan pengiriman ke Play Store bila ingin dipublikasikan.',
      ],
    },
    timeline: { en: 'Typically 3–6 weeks', id: 'Umumnya 3–6 minggu' },
    notFor: {
      en: 'Not the right fit for games or 3D-heavy apps.',
      id: 'Kurang cocok untuk gim atau aplikasi yang berat di grafis 3D.',
    },
    proof: ['pestzone-spray', 'duitku-finance', 'generus-mobile'],
  },

];

/* ------------------------------------------------------------------ *
 * CARA KERJA
 * Empat langkah yang sama untuk semua layanan di atas.
 * ------------------------------------------------------------------ */
export const workflow: { step: T; detail: T }[] = [
  {
    step: { en: 'Brief', id: 'Penjelasan awal' },
    detail: {
      en: 'You describe the problem. A message is enough to start — no form, no meeting yet.',
      id: 'Anda menjelaskan persoalannya. Satu pesan sudah cukup untuk memulai — belum perlu formulir atau rapat.',
    },
  },
  {
    step: { en: 'Scope & quote', id: 'Lingkup & penawaran' },
    detail: {
      en: 'I write down what will be built, what will not, and what it costs. You approve it before anything starts.',
      id: 'Saya menuliskan apa yang akan dibangun, apa yang tidak, dan berapa biayanya. Anda menyetujuinya sebelum apa pun dimulai.',
    },
  },
  {
    step: { en: 'Build', id: 'Pengerjaan' },
    detail: {
      en: 'Weekly progress you can see and try, not a silent month ending in a surprise.',
      id: 'Kemajuan mingguan yang bisa Anda lihat dan coba, bukan sebulan senyap yang berakhir dengan kejutan.',
    },
  },
  {
    step: { en: 'Handover', id: 'Serah terima' },
    detail: {
      en: 'Source code, documentation and a walkthrough. The system stays yours to run without me.',
      id: 'Kode sumber, dokumentasi, dan penelusuran bersama. Sistemnya tetap milik Anda dan bisa jalan tanpa saya.',
    },
  },
];

export const servicesNote: Record<Lang, string> = {
  en: 'Pricing follows the scope rather than a package. Send a description of the problem and you get a written scope and a number back — no obligation, no sales call.',
  id: 'Harga mengikuti lingkup kerja, bukan paket. Kirimkan deskripsi persoalannya dan Anda akan menerima lingkup tertulis beserta angkanya — tanpa kewajiban, tanpa telepon penjualan.',
};

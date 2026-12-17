import { FeatureItem, SecurityStep } from '@/types/showcase';

export const BRAND_CONFIG = {
  brandName: 'WUS',
  subtitle: 'Website Ujian Sekolah',
  logoSrc: '/logo-wus.png',
  tagline: 'Sistem Ujian Berbasis Web Anti-Kecurangan untuk Sekolah Modern',
  whatsappNumber: '6285179735451', // Ganti dengan nomor WhatsApp Anda (awalan 62)
  whatsappMessage:
    'Halo, saya tertarik melihat Live Demo aplikasi Website Ujian Sekolah (WUS) untuk sekolah kami.',
  email: 'dwisepta135@gmail.com',
};

export const getWhatsAppLink = (customMessage?: string) => {
  const text = encodeURIComponent(customMessage || BRAND_CONFIG.whatsappMessage);
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${text}`;
};

export const HERO_PREVIEW = {
  src: '/screenshots/hero-dashboard.png',
  alt: 'Tampilan Utama Sistem Ujian CBT',
  urlLabel: 'ujian.sekolah.sch.id/siswa/kerjakan',
};

export const SHOWCASE_FEATURES: FeatureItem[] = [
  {
    id: 'portal-siswa',
    badge: '01 • Akses & Verifikasi',
    title: 'Portal Masuk Siswa dengan Pengunci Perangkat & PIN Ujian',
    description:
      'Siswa cukup membuka browser HP atau Chromebook tanpa instalasi aplikasi. Sistem memvalidasi PIN mata pelajaran, batas waktu ujian, dan mengunci sesi pada perangkat untuk mencegah duplikasi peserta.',
    highlights: [
      'Validasi PIN ujian otomatis per mata pelajaran & batas jam selesai',
      'Pengunci sesi perangkat (anti-duplikasi nama & anti-ganti akun di 1 HP)',
      'Ringan diakses ratusan siswa secara bersamaan',
    ],
    screenshotSrc: '/screenshots/1-portal-siswa.png',
    screenshotAlt: 'Screenshot Portal Masuk Siswa',
    urlLabel: 'ujian.sekolah.sch.id/siswa',
    deviceType: 'mobile',
  },
  {
    id: 'lembar-ujian',
    badge: '02 • Pengalaman Mengerjakan',
    title: 'Lembar Soal Interaktif, Timer Real-Time & Navigasi Nomor',
    description:
      'Antarmuka bersih dan fokus dengan penghitung waktu mundur melayang (sticky timer) serta peta nomor soal berwarna agar siswa mudah memantau progres pengerjaan.',
    highlights: [
      'Mendukung Pilihan Ganda, Pilihan Ganda Kompleks, dan Mencocokkan Gambar',
      'Navigasi nomor instan: hijau (sudah dijawab) & abu-abu (belum dijawab)',
      'Auto-submit otomatis saat waktu ujian habis',
    ],
    screenshotSrc: '/screenshots/2-lembar-soal.png',
    screenshotAlt: 'Screenshot Lembar Pengerjaan Soal',
    urlLabel: 'ujian.sekolah.sch.id/siswa/kerjakan',
    deviceType: 'desktop',
  },
  {
    id: 'anti-cheat',
    badge: '03 • Keamanan Berlapis',
    title: 'Layar Peringatan Pelanggaran & Kunci Otomatis',
    description:
      'Begitu siswa berpindah tab, membuka aplikasi pencarian, menekan tombol Back, atau mengetik ulang URL login, layar ujian seketika dibekukan hingga pengawas memberikan izin.',
    highlights: [
      'Deteksi pindah tab, minimize layar, tombol Back, & bypass URL',
      'Jawaban terakhir otomatis diamankan sebelum layar terkunci',
      'Tidak bisa membuat akun baru selama status masih terkunci',
    ],
    screenshotSrc: '/screenshots/3-ujian-terkunci.png',
    screenshotAlt: 'Screenshot Layar Ujian Terkunci',
    urlLabel: 'ujian.sekolah.sch.id/locked',
    deviceType: 'mobile',
  },
  {
    id: 'dashboard-pengawas',
    badge: '04 • Kontrol Pengawas',
    title: 'Dashboard Pengawas Real-Time per Kelas & Ruang Ujian',
    description:
      'Panitia dan pengawas ruangan dapat memantau status seluruh peserta secara langsung dan membuka kunci siswa yang terkendala cukup dengan satu klik.',
    highlights: [
      'Filter pemantauan berdasarkan mata pelajaran, kelas, dan ruang ujian',
      'Indikator status jelas: Sedang Mengerjakan, Terkunci, dan Selesai',
      'Buka kunci instan tanpa menghapus jawaban yang sudah diisi siswa',
    ],
    screenshotSrc: '/screenshots/4-dashboard-pengawas.png',
    screenshotAlt: 'Screenshot Dashboard Pengawas',
    urlLabel: 'ujian.sekolah.sch.id/pengawas',
    deviceType: 'desktop',
  },
  {
    id: 'bank-soal-rekap',
    badge: '05 • Manajemen & Penilaian',
    title: 'Manajemen Bank Soal, Bobot Poin & Rekap Nilai Otomatis',
    description:
      'Guru dapat menyusun soal bergambar, mengatur bobot nilai tiap butir soal, menjadwalkan batas akhir ujian, serta mengunduh hasil nilai tanpa koreksi manual.',
    highlights: [
      'Koreksi nilai otomatis begitu siswa mengumpulkan jawaban',
      'Pengaturan durasi, jam tutup ujian, dan kode PIN fleksibel',
      'Siap ekspor rekapitulasi nilai per kelas',
    ],
    screenshotSrc: '/screenshots/5-admin-rekap.png',
    screenshotAlt: 'Screenshot Manajemen Soal dan Rekap Nilai',
    urlLabel: 'ujian.sekolah.sch.id/admin',
    deviceType: 'desktop',
  },
];

export const SECURITY_STEPS: SecurityStep[] = [
  {
    step: '01',
    title: 'Deteksi Pelanggaran Instan',
    detail: 'Pindah tab, menekan tombol Back, atau mengetik URL /siswa saat ujian berlangsung langsung terdeteksi.',
    statusTag: 'TRIGGERED',
  },
  {
    step: '02',
    title: 'Pembekuan Layar & Pengamanan Jawaban',
    detail: 'Status sesi berubah menjadi Terkunci di database sekaligus menyimpan jawaban terakhir siswa.',
    statusTag: 'LOCKED',
  },
  {
    step: '03',
    title: 'Verifikasi & Buka Kunci Pengawas',
    detail: 'Siswa melapor ke pengawas ruangan. Pengawas membuka kunci sesi melalui dashboard pemantauan.',
    statusTag: 'VERIFIED',
  },
  {
    step: '04',
    title: 'Lanjut Ujian Tanpa Kehilangan Progres',
    detail: 'Siswa menekan Cek Status Kunci dan seluruh jawaban sebelumnya otomatis pulih kembali.',
    statusTag: 'RESTORED',
  },
];
/* ==========================================================================
   SMA Negeri Pakusari (SMAN Pakusari) — Interactive Multi-Page Application
   Pure Vanilla JS ES6 • Zero External Dependencies • Defensive Mobile-First
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Core Constants ---------- */
  const SCHOOL = {
    name: 'SMA Negeri Pakusari',
    shortName: 'SMAN Pakusari',
    npsn: '20549350',
    accreditation: 'A',
    status: 'Negeri',
    founded: 2005,
    address: 'Jl. PB. Sudirman No. 120, Sumber Suko, Kec. Pakusari, Kab. Jember, Jawa Timur 68181',
    phone: '0331-4355227',
    email: 'sman_pakusari@yahoo.co.id',
    website: 'www.smanpakusari.sch.id',
    semester: 'Semester Gasal 2026/2027',
    updated: 'Desember 2026',
    logoDefault: 'assets/logo-sman-pakusari.png',
    stats: {
      students: 856,
      teachers: 42,
      rombel: 24,
      ekskul: 15,
      categories: 4,
      years: 21
    }
  };

  // Ubah closed: false ketika periode pendaftaran SPMB baru resmi dibuka oleh sekolah.
  const SPMB_STATUS = {
    closed: true,
    label: 'DITUTUP',
    closedSince: 'Juni 2026',
    cycle: 'SPMB 2026/2027',
    note: 'Pendaftaran SPMB Tahun Ajaran 2026/2027 telah resmi ditutup sejak Juni 2026 dan akan dibuka kembali pada periode pembukaan pendaftaran tahun ajaran berikutnya.'
  };

  const NAV_ITEMS = [
    { id: 'beranda', label: 'Beranda', icon: '🏠' },
    { id: 'sejarah', label: 'Sejarah', icon: '🏛️' },
    { id: 'profil', label: 'Profil', icon: '🏫' },
    { id: 'akademik', label: 'Akademik', icon: '📚' },
    { id: 'osis-mpk', label: 'OSIS & MPK', icon: '🧭' },
    { id: 'ekstrakurikuler', label: 'Ekstrakurikuler', icon: '⭐', badge: '15' },
    { id: 'berita', label: 'Berita', icon: '📰' },
    { id: 'kontak', label: 'Kontak', icon: '📞' },
    { id: 'spmb', label: 'SPMB Tutup', icon: '🔒', isDanger: true }
  ];

  /* ---------- Exact 15 Official Extracurriculars (4 Categories) ---------- */
  const EKSKUL_CATEGORIES = [
    { id: 'kepemimpinan', name: 'Kepemimpinan dan Kepedulian', short: 'Kepemimpinan', icon: '🎖️', color: '#16489c', count: 3, desc: 'Membentuk karakter disiplin, jiwa sosial, tanggung jawab kebangsaan, dan kesiapsiagaan kemanusiaan.' },
    { id: 'olahraga', name: 'Olahraga', short: 'Olahraga', icon: '🏅', color: '#0f766e', count: 6, desc: 'Mengasah kebugaran jasmani, sportivitas, kerja sama tim, dan pembinaan prestasi cabang olahraga.' },
    { id: 'seni', name: 'Seni', short: 'Seni', icon: '🎭', color: '#9a3412', count: 3, desc: 'Menyalurkan ekspresi estetika, kreativitas panggung, serta pelestarian seni tradisi dan modern.' },
    { id: 'akademik-media', name: 'Akademik, Bahasa, dan Media', short: 'Akademik & Media', icon: '🔬', color: '#6d28d9', count: 3, desc: 'Menumbuhkan nalar ilmiah, kecakapan komunikasi global, literasi kritis, dan jurnalisme pelajar.' }
  ];

  const EKSKUL_LIST = [
    // Kepemimpinan dan Kepedulian (3)
    { id: 'pramuka', name: 'Pramuka', cat: 'kepemimpinan', day: 'Jumat', time: '14.30–16.30', place: 'Lapangan Utama', focus: 'Kepramukaan, survival ringan, tali-temali, kepemimpinan regu, dan bakti sosial.', skills: ['Disiplin', 'Kerja Sama', 'Navigasi'], scheduleNote: 'Contoh jadwal latihan rutin' },
    { id: 'paskibra', name: 'Paskibra', cat: 'kepemimpinan', day: 'Selasa & Kamis', time: '15.00–17.00', place: 'Lapangan Upacara', focus: 'Peraturan baris-berbaris (PBB), tata upacara bendera, ketahanan fisik, dan wawasan kebangsaan.', skills: ['PBB', 'Ketegasan', 'Kekompakan'], scheduleNote: 'Contoh jadwal latihan rutin' },
    { id: 'pmr', name: 'PMR (Palang Merah Remaja)', cat: 'kepemimpinan', day: 'Rabu', time: '15.00–16.45', place: 'Ruang UKS & Aula', focus: 'Pertolongan pertama dasar, kesehatan remaja, kesiapsiagaan bencana, dan aksi kepedulian sosial.', skills: ['P3K Dasar', 'Empati', 'Triage Ringan'], scheduleNote: 'Contoh jadwal latihan rutin' },

    // Olahraga (6)
    { id: 'sepak-bola', name: 'Sepak Bola', cat: 'olahraga', day: 'Senin & Kamis', time: '15.15–17.00', place: 'Lapangan Sepak Bola', focus: 'Teknik dasar passing, dribbling, finishing, kebugaran aerobik, serta strategi permainan tim 11 lawan 11.', skills: ['Stamina', 'Taktik Tim', 'Sportivitas'], scheduleNote: 'Contoh jadwal latihan rutin' },
    { id: 'futsal', name: 'Futsal', cat: 'olahraga', day: 'Selasa & Jumat', time: '15.15–17.00', place: 'Lapangan Futsal', focus: 'Kontrol bola cepat, rotasi formasi, transisi menyerang-bertahan, dan persiapan turnamen antarpelajar.', skills: ['Kelincahan', 'Akurasi', 'Rotasi'], scheduleNote: 'Contoh jadwal latihan rutin' },
    { id: 'basket', name: 'Basket', cat: 'olahraga', day: 'Rabu & Sabtu', time: '15.00–17.00', place: 'Lapangan Basket', focus: 'Fundamental dribble, shooting, rebound, defense man-to-man maupun zone, dan chemistry skuad.', skills: ['Koordinasi', 'Fokus', 'Defense'], scheduleNote: 'Contoh jadwal latihan rutin' },
    { id: 'bola-voli', name: 'Bola Voli', cat: 'olahraga', day: 'Senin & Rabu', time: '15.15–17.00', place: 'Lapangan Voli', focus: 'Servis, passing bawah/atas, smash, blocking, komunikasi lapangan, serta pola rotasi resmi.', skills: ['Refleks', 'Komunikasi', 'Loncatan'], scheduleNote: 'Contoh jadwal latihan rutin' },
    { id: 'pencak-silat', name: 'Pencak Silat', cat: 'olahraga', day: 'Kamis & Sabtu', time: '15.00–17.00', place: 'Pelataran Aula', focus: 'Seni bela diri warisan budaya Nusantara: kuda-kuda, jurus baku, tanding sportif, dan pengendalian diri.', skills: ['Ketangkasan', 'Etika', 'Konsentrasi'], scheduleNote: 'Contoh jadwal latihan rutin' },
    { id: 'taekwondo', name: 'Taekwondo', cat: 'olahraga', day: 'Selasa & Jumat', time: '15.15–17.00', place: 'Aula Serbaguna', focus: 'Teknik tendangan, poomsae, sparring berpelindung, kelenturan tubuh, dan penguatan karakter pantang menyerah.', skills: ['Fleksibilitas', 'Disiplin', 'Fokus'], scheduleNote: 'Contoh jadwal latihan rutin' },

    // Seni (3)
    { id: 'musik-band', name: 'Musik / Band', cat: 'seni', day: 'Rabu & Jumat', time: '15.00–17.00', place: 'Studio Musik Sekolah', focus: 'Vokal, instrumen band, aransemen lagu, tata panggung, dan kolaborasi akustik pada pentas sekolah.', skills: ['Musikalitas', 'Improvisasi', 'Harmoni'], scheduleNote: 'Contoh jadwal latihan rutin' },
    { id: 'tari', name: 'Tari', cat: 'seni', day: 'Selasa & Kamis', time: '15.00–16.45', place: 'Ruang Seni / Aula', focus: 'Tari tradisional Jawa Timur, tari kreasi Nusantara, olah wiraga-wirama-wirasa, dan koreografi acara resmi.', skills: ['Keluwesan', 'Irama', 'Ekspresi'], scheduleNote: 'Contoh jadwal latihan rutin' },
    { id: 'teater', name: 'Teater', cat: 'seni', day: 'Kamis & Sabtu', time: '15.00–17.00', place: 'Ruang Teater / Aula', focus: 'Olah vokal, gerak tubuh, penulisan naskah pendek, akting panggung, tata artistik, dan produksi pementasan.', skills: ['Public Speaking', 'Imajinasi', 'Kolaborasi'], scheduleNote: 'Contoh jadwal latihan rutin' },

    // Akademik, Bahasa, dan Media (3)
    { id: 'kir', name: 'KIR (Karya Ilmiah Remaja)', cat: 'akademik-media', day: 'Rabu', time: '15.00–16.30', place: 'Lab IPA & Perpustakaan', focus: 'Metodologi penelitian sederhana, literatur, eksperimen aplikatif, penulisan karya tulis, dan presentasi ilmiah.', skills: ['Riset', 'Analisis', 'Penulisan'], scheduleNote: 'Contoh jadwal latihan rutin' },
    { id: 'ecc', name: 'ECC (English Conversation Club)', cat: 'akademik-media', day: 'Selasa', time: '15.00–16.30', place: 'Lab Bahasa / Kelas X', focus: 'Praktik percakapan bahasa Inggris, debate ringan, storytelling, speech, dan kepercayaan diri berbahasa global.', skills: ['Speaking', 'Listening', 'Debate'], scheduleNote: 'Contoh jadwal latihan rutin' },
    { id: 'jurnalistik', name: 'Jurnalistik', cat: 'akademik-media', day: 'Jumat', time: '14.30–16.30', place: 'Ruang Literasi / Mading', focus: 'Peliputan berita sekolah, penulisan artikel, fotografi dasar, tata letak mading, dan etika bermedia digital.', skills: ['Reportase', 'Fotografi', 'Editing'], scheduleNote: 'Contoh jadwal latihan rutin' }
  ];

  /* ---------- History, Leadership & Emblem Philosophy ---------- */
  const TIMELINE_ITEMS = [
    { year: '2005', era: 'pendirian', title: 'Berdirinya SMA Negeri Pakusari', body: 'SMA Negeri Pakusari didirikan pada tahun 2005 untuk memperluas akses pendidikan menengah atas negeri yang bermutu bagi masyarakat Kecamatan Pakusari dan wilayah timur Kabupaten Jember.' },
    { year: '2007–2010', era: 'pengembangan', title: 'Penataan Sarana & Identitas Sekolah', body: 'Tahap penguatan ruang belajar, pengembangan budaya disiplin, serta pengaktifan organisasi kesiswaan OSIS dan kegiatan ekstrakurikuler dasar.' },
    { year: '2011–2015', era: 'pengembangan', title: 'Peningkatan Mutu & Perluasan Fasilitas', body: 'Pemantapan laboratorium IPA, perpustakaan, serta partisipasi siswa dalam ajang olahraga, seni, dan akademik tingkat kabupaten.' },
    { year: '2016–2020', era: 'transformasi', title: 'Penguatan Akreditasi A & Tradisi Prestasi', body: 'Konsistensi tata kelola mutu sekolah, digitalisasi administrasi bertahap, serta perluasan pembinaan 15 bidang ekstrakurikuler dan literasi sekolah.' },
    { year: '2021–2024', era: 'transformasi', title: 'Adaptasi Pembelajaran & Kurikulum Merdeka', body: 'Implementasi pembelajaran berbasis proyek (P5), diferensiasi minat Fase E & F, serta penguatan sinergi OSIS–MPK dalam ruang aspirasi pelajar.' },
    { year: '2025–2026', era: 'modern', title: 'Era Digital & Semester Gasal 2026/2027', body: 'Melayani 856 peserta didik dalam 24 rombel bersama 42 pendidik serta 15 ekstrakurikuler resmi. Siklus SPMB 2026/2027 telah ditutup sejak Juni 2026.' }
  ];

  const PRINCIPALS = [
    { name: 'Drs. I Wayan Wesa Atmaja, M.Si', period: 'Arsip Periodisasi Kepemimpinan', note: 'Tercatat dalam dokumentasi riwayat kepemimpinan sekolah. Detail tahun masa tugas dapat diperbarui oleh operator arsip resmi.' },
    { name: 'Drs. Pudji Juwono', period: 'Arsip Periodisasi Kepemimpinan', note: 'Tercatat dalam dokumentasi riwayat kepemimpinan sekolah. Detail tahun masa tugas dapat diperbarui oleh operator arsip resmi.' },
    { name: 'Drs. Subari', period: 'Arsip Periodisasi Kepemimpinan', note: 'Tercatat dalam dokumentasi riwayat kepemimpinan sekolah. Detail tahun masa tugas dapat diperbarui oleh operator arsip resmi.' },
    { name: 'Suryadi', period: 'Arsip Periodisasi Kepemimpinan', note: 'Tercatat dalam dokumentasi riwayat kepemimpinan sekolah. Detail tahun masa tugas dapat diperbarui oleh operator arsip resmi.' }
  ];

  const EMBLEM_HOTSPOTS = [
    { id: 'perisai', label: 'Perisai Biru', title: 'Perisai Biru Tua', meaning: 'Melambangkan keteguhan hati, perlindungan terhadap nilai luhur pendidikan, serta suasana belajar yang aman, tertib, dan berwibawa.' },
    { id: 'bintang', label: 'Bintang Emas', title: 'Bintang Bersudut Lima Emas', meaning: 'Simbol ketuhanan Yang Maha Esa dan cita-cita mulia warga sekolah untuk senantiasa menuntun langkah pada nilai kebenaran dan prestasi.' },
    { id: 'obor', label: 'Obor Menyala', title: 'Obor Merah dengan Api Emas', meaning: 'Menggambarkan semangat belajar yang tak pernah padam, keberanian mencari kebenaran ilmiah, dan peran pendidikan sebagai penerang masyarakat.' },
    { id: 'sayap', label: 'Sepasang Sayap', title: 'Sepasang Sayap Emas Mengembang', meaning: 'Melambangkan cita-cita tinggi, kesiapan peserta didik terbang meraih masa depan, serta keseimbangan kecerdasan intelektual dan karakter.' },
    { id: 'rumah', label: 'Gedung / Rumah', title: 'Ikon Rumah / Gedung Sekolah', meaning: 'Menegaskan sekolah sebagai rumah kedua tempat tumbuh kembangnya kebersamaan, etika, budaya literasi, dan kekeluargaan seluruh warga.' },
    { id: 'buku', label: 'Buku Terbuka', title: 'Buku Terbuka Putih', meaning: 'Sumber ilmu pengetahuan, keterbukaan terhadap perkembangan zaman, dan kebiasaan belajar sepanjang hayat bagi guru maupun siswa.' },
    { id: 'pita', label: 'Pita PAKUSARI', title: 'Pita Putih Bertuliskan PAKUSARI', meaning: 'Identitas kebanggaan lokasi dan akar pengabdian SMA Negeri Pakusari bagi masyarakat Kecamatan Pakusari dan Kabupaten Jember.' },
    { id: 'cincin', label: 'Tiga Lingkaran', title: 'Tiga Lingkaran Emas Saling Bertautan', meaning: 'Melambangkan sinergi erat tiga unsur utama pendidikan: sekolah, keluarga, dan masyarakat — serta kesatuan ilmu, iman, dan amal.' }
  ];

  /* ---------- Gallery Items ---------- */
  const GALLERY_ITEMS = [
    { id: 'g1', title: 'Gerbang & Halaman Depan Kampus', cat: 'Lingkungan', scene: 'campus', note: 'Ilustrasi arsitektural — dapat diganti foto asli sekolah' },
    { id: 'g2', title: 'Perpustakaan & Sudut Literasi', cat: 'Akademik', scene: 'library', note: 'Ilustrasi editorial — dapat diganti foto asli sekolah' },
    { id: 'g3', title: 'Laboratorium Sains & Riset KIR', cat: 'Akademik', scene: 'lab', note: 'Ilustrasi editorial — dapat diganti foto asli sekolah' },
    { id: 'g4', title: 'Lapangan Olahraga Multifungsi', cat: 'Ekskul', scene: 'sports', note: 'Ilustrasi editorial — dapat diganti foto asli sekolah' },
    { id: 'g5', title: 'Panggung Seni & Kreativitas Pelajar', cat: 'Kesiswaan', scene: 'arts', note: 'Ilustrasi editorial — dapat diganti foto asli sekolah' },
    { id: 'g6', title: 'Forum Sinergi OSIS & MPK', cat: 'Kesiswaan', scene: 'osis', note: 'Ilustrasi editorial — dapat diganti foto asli sekolah' }
  ];

  /* ---------- News Articles (Featured: SPMB Closed June 2026) ---------- */
  const NEWS_ITEMS = [
    {
      id: 'spmb-tutup-2026',
      featured: true,
      category: 'Pengumuman',
      date: 'Juni 2026',
      title: 'Pengumuman Resmi: SPMB 2026/2027 SMA Negeri Pakusari Ditutup Sejak Juni 2026',
      excerpt: 'Seluruh tahapan pendaftaran SPMB Tahun Ajaran 2026/2027 telah ditutup sejak Juni 2026. Calon peserta didik baru dapat memantau jadwal pembukaan periode berikutnya melalui kanal resmi sekolah.',
      scene: 'notice',
      content: [
        'SMA Negeri Pakusari menginformasikan kepada masyarakat, orang tua/wali, serta calon peserta didik bahwa rangkaian Sistem Penerimaan Murid Baru (SPMB) Tahun Ajaran 2026/2027 telah resmi ditutup sejak bulan Juni 2026.',
        'Selama masa penutupan ini, seluruh tombol pendaftaran pada portal web dinonaktifkan guna menjaga keakuratan informasi. Calon pendaftar tahun berikutnya tetap dapat memanfaatkan fitur Checklist Dokumen Persiapan di halaman SPMB sebagai panduan awal.',
        'Pembukaan kembali pendaftaran akan diumumkan melalui kanal resmi sekolah dan dinas pendidikan terkait saat jadwal periode baru ditetapkan. Untuk konfirmasi administratif, silakan menghubungi layanan tata usaha sekolah pada jam kerja.'
      ]
    },
    {
      id: 'gasal-2026',
      category: 'Akademik',
      date: 'Desember 2026',
      title: 'Refleksi Akhir Semester Gasal 2026/2027 untuk 24 Rombongan Belajar',
      excerpt: 'Evaluasi capaian belajar, penguatan literasi-numerasi, dan penutupan proyek P5 menjelang persiapan semester genap.',
      scene: 'library',
      content: [
        'Menjelang penghujung Desember 2026, seluruh 24 rombongan belajar SMA Negeri Pakusari menuntaskan rangkaian evaluasi Semester Gasal 2026/2027 (contoh berita editorial — dapat disesuaikan pihak sekolah).',
        'Fokus pembinaan mencakup asesmen berbasis kompetensi Kurikulum Merdeka, refleksi proyek penguatan profil pelajar, serta persiapan layanan bimbingan karier bagi peserta didik kelas akhir.'
      ]
    },
    {
      id: 'ekskul-15-showcase',
      category: 'Kesiswaan',
      date: 'November 2026',
      title: 'Mengenal Lebih Dekat 15 Ekstrakurikuler Resmi dalam 4 Kategori Pembinaan',
      excerpt: 'Mulai dari Kepemimpinan & Kepedulian, Olahraga, Seni, hingga Akademik, Bahasa, dan Media sebagai wadah tumbuh kembang bakat siswa.',
      scene: 'sports',
      content: [
        'SMA Negeri Pakusari memfasilitasi tepat 15 kegiatan ekstrakurikuler resmi yang dikelompokkan dalam 4 kategori besar: Kepemimpinan & Kepedulian (3), Olahraga (6), Seni (3), serta Akademik, Bahasa, dan Media (3).',
        'Peserta didik didorong memilih kegiatan sesuai minat dan manajemen waktu agar prestasi non-akademik berjalan selaras dengan tanggung jawab belajar di kelas.'
      ]
    },
    {
      id: 'pemilos-2026',
      category: 'OSIS & MPK',
      date: 'Oktober 2026',
      title: 'Pendidikan Demokrasi Pelajar Melalui Rangkaian PEMILOS & Forum MPK',
      excerpt: 'Sinergi OSIS dan MPK melatih kepemimpinan, transparansi aspirasi, serta etika berorganisasi sejak bangku SMA.',
      scene: 'osis',
      content: [
        'Pemilihan Ketua dan Wakil Ketua OSIS (PEMILOS) bersama pengawasan MPK menjadi laboratorium demokrasi tahunan bagi 856 peserta didik (contoh berita editorial — dapat disesuaikan panitia sekolah).',
        'Proses mencakup penjaringan bakal calon, verifikasi, penyampaian visi-misi, debat terbuka, pemungutan suara tertib, hingga pelantikan pengurus.'
      ]
    },
    {
      id: 'pentas-seni',
      category: 'Seni & Budaya',
      date: 'September 2026',
      title: 'Semarak Gelar Seni Musik/Band, Tari Nusantara, dan Teater Pelajar',
      excerpt: 'Kolaborasi tiga ekstrakurikuler seni menghadirkan ruang ekspresi positif sekaligus apresiasi budaya daerah di lingkungan sekolah.',
      scene: 'arts',
      content: [
        'Tiga wadah seni resmi — Musik/Band, Tari, dan Teater — berkolaborasi menampilkan karya kreatif dalam suasana hangat dan tertib (contoh berita editorial — dapat disesuaikan pembina seni).',
        'Kegiatan ini melatih kerja tim di balik panggung, kepercayaan diri berbicara di hadapan publik, serta rasa bangga terhadap seni budaya lokal Jawa Timur.'
      ]
    },
    {
      id: 'riset-kir',
      category: 'Akademik',
      date: 'Agustus 2026',
      title: 'Penguatan Budaya Riset, Literasi Bahasa Inggris & Jurnalisme Pelajar',
      excerpt: 'Sinergi KIR, ECC, dan Jurnalistik membangun kecakapan abad ke-21 mulai dari berpikir kritis hingga etika bermedia digital.',
      scene: 'lab',
      content: [
        'Klub KIR, English Conversation Club (ECC), dan Jurnalistik rutin membuka ruang diskusi lintas minat untuk melatih kepekaan ilmiah, kelancaran berbahasa Inggris, serta penulisan berita yang bertanggung jawab (contoh berita editorial).'
      ]
    },
    {
      id: 'hut-ri-paskibra',
      category: 'Kesiswaan',
      date: 'Agustus 2026',
      title: 'Pembinaan Karakter Kebangsaan Bersama Paskibra, Pramuka, dan PMR',
      excerpt: 'Tiga ekstrakurikuler Kepemimpinan dan Kepedulian bersinergi menumbuhkan kedisiplinan, kesiapsiagaan P3K, dan semangat gotong royong.',
      scene: 'campus',
      content: [
        'Melalui latihan tata upacara, kepramukaan, serta kesiapsiagaan pertolongan pertama, peserta didik belajar menjadi teladan kedisiplinan sekaligus pribadi yang sigap membantu sesama (contoh berita editorial).'
      ]
    },
    {
      id: 'persiapan-web',
      category: 'Pengumuman',
      date: 'Desember 2026',
      title: 'Pembaruan Portal Informasi Profil SMA Negeri Pakusari Versi Responsif',
      excerpt: 'Tampilan baru lebih ringan dan ramah perangkat ponsel maupun desktop dengan 9 halaman informasi terstruktur.',
      scene: 'campus',
      content: [
        'Portal profil web ini dirancang agar informasi identitas sekolah, sejarah pendirian sejak 2005, kurikulum, OSIS & MPK, daftar tepat 15 ekstrakurikuler, serta status penutupan SPMB sejak Juni 2026 mudah diakses oleh siapa saja baik dari HP maupun komputer.'
      ]
    }
  ];

  /* ---------- Org Chart Nodes ---------- */
  const ORG_NODES = [
    { id: 'kepsek', role: 'Kepala Sekolah', group: 'Pimpinan Utama', desc: 'Memimpin penyelenggaraan pendidikan, perencanaan strategis sekolah, supervisi mutu pembelajaran, dan pembinaan hubungan kemitraan dengan komite serta masyarakat.' },
    { id: 'komite', role: 'Komite Sekolah', group: 'Mitra Pertimbangan', desc: 'Memberikan pertimbangan, dukungan, serta pengawasan partisipatif dalam peningkatan mutu layanan pendidikan bersama sekolah.' },
    { id: 'tu', role: 'Tata Usaha & Administrasi', group: 'Layanan Teknis', desc: 'Mengelola persuratan, data pokok kependidikan (NPSN 20549350), arsip kepegawaian, kesiswaan, dan layanan informasi pengunjung.' },
    { id: 'kurikulum', role: 'Waka Kurikulum', group: 'Bidang Akademik', desc: 'Menyusun jadwal pelajaran 24 rombel, koordinasi Kurikulum Merdeka Fase E & F, supervisi asesmen, serta pengembangan P5.' },
    { id: 'kesiswaan', role: 'Waka Kesiswaan', group: 'Bidang Kesiswaan', desc: 'Membina OSIS, MPK, tepat 15 kegiatan ekstrakurikuler resmi, tata tertib siswa, dan pembinaan prestasi non-akademik.' },
    { id: 'sarpras', role: 'Waka Sarana & Prasarana', group: 'Bidang Fasilitas', desc: 'Merawat ruang kelas, laboratorium, perpustakaan, lapangan olahraga, aula, jaringan, serta kebersihan lingkungan kampus.' },
    { id: 'humas', role: 'Waka Humas', group: 'Bidang Kemasyarakatan', desc: 'Menjaga komunikasi publik, publikasi berita/dokumentasi, kemitraan lintas instansi, serta koordinasi informasi SPMB.' },
    { id: 'bk', role: 'Bimbingan & Konseling (BK)', group: 'Layanan Siswa', desc: 'Mendampingi perkembangan pribadi-sosial, belajar, pemilihan mata pelajaran pilihan Fase F, dan perencanaan studi lanjut/karier.' }
  ];

  /* ---------- OSIS & MPK Data ---------- */
  const SEKBID_LIST = [
    { num: '01', name: 'Keimanan & Ketakwaan', links: 'PHBI, Pembinaan Rohani', desc: 'Menumbuhkan nilai religius, toleransi, dan kegiatan peringatan hari besar keagamaan.' },
    { num: '02', name: 'Budi Pekerti & Akhlak Mulia', links: 'Gerakan 5S, Bakti Sosial', desc: 'Membangun etika pergaulan, kesopanan, dan kepedulian sosial warga sekolah.' },
    { num: '03', name: 'Kepribadian & Bela Negara', links: 'Pramuka, Paskibra', desc: 'Menyelenggarakan upacara bendera, wawasan kebangsaan, dan disiplin baris-berbaris.' },
    { num: '04', name: 'Prestasi Akademik, Seni & Olahraga', links: 'KIR, 6 Ekskul Olahraga, 3 Ekskul Seni', desc: 'Mendorong class meeting, apresiasi prestasi, dan festival olahraga maupun seni pelajar.' },
    { num: '05', name: 'Demokrasi, HAM & Kepemimpinan', links: 'PEMILOS, LDK', desc: 'Menguatkan edukasi demokrasi pelajar, diskusi kepemimpinan, dan tata kelola rapat.' },
    { num: '06', name: 'Kreativitas & Kewirausahaan', links: 'Bazar Proyek, P5', desc: 'Melatih kemandirian usaha kecil pelajar dan kreativitas berbasis karya nyata.' },
    { num: '07', name: 'Kesehatan Jasmani & Gizi', links: 'PMR, Kampanye Sehat', desc: 'Menggerakkan pola hidup bersih sehat, pertolongan pertama, dan lingkungan bebas asap rokok.' },
    { num: '08', name: 'Sastra & Budaya', links: 'Tari, Teater, Musik/Band, Jurnalistik', desc: 'Menjaga kelestarian seni budaya daerah serta menggiatkan majalah dinding dan literasi.' },
    { num: '09', name: 'TIK & Literasi Digital', links: 'Jurnalistik, Dokumentasi', desc: 'Mengelola publikasi media siswa, etika digital, dan dokumentasi kegiatan sekolah.' },
    { num: '10', name: 'Komunikasi Bahasa Asing', links: 'ECC (English Conversation Club)', desc: 'Menciptakan lingkungan latihan bahasa asing yang ramah melalui speech, debate, dan storytelling.' }
  ];

  const KOMISI_MPK = [
    { name: 'Komisi A — Legislasi & Konstitusi', desc: 'Menyusun, menelaah, dan menyosialisasikan AD/ART OSIS–MPK serta pedoman tata tertib organisasi siswa.' },
    { name: 'Komisi B — Pengawasan & Evaluasi', desc: 'Memantau pelaksanaan program kerja 10 Sekbid OSIS, memberi catatan evaluasi objektif, dan menerima LPJ berkala.' },
    { name: 'Komisi C — Aspirasi & Komunikasi', desc: 'Menjaring, menyaring, dan menyampaikan aspirasi konstruktif dari seluruh perwakilan kelas kepada pihak sekolah.' }
  ];

  const PEMILOS_STEPS = [
    { step: '1', title: 'Penjaringan Bakal Calon', desc: 'Perwakilan kelas dan ekskul mengusulkan kandidat berdedikasi.' },
    { step: '2', title: 'Verifikasi & Seleksi', desc: 'Panitia MPK memeriksa kelengkapan syarat dan kesiapan calon.' },
    { step: '3', title: 'Kampanye & Orasi Visi-Misi', desc: 'Pemaparan gagasan program kerja secara sehat dan edukatif.' },
    { step: '4', title: 'Debat Terbuka', desc: 'Panel tanya jawab dari siswa, pengurus lama, dan pembina.' },
    { step: '5', title: 'Pemungutan & Penghitungan Suara', desc: 'Pemilihan langsung, umum, bebas, rahasia, jujur, dan adil.' },
    { step: '6', title: 'Penetapan & Pelantikan', desc: 'Pengukuhan resmi pengurus baru OSIS dan MPK.' }
  ];

  /* ---------- SPMB Checklist Items ---------- */
  const SPMB_CHECKLIST = [
    { id: 'kk', label: 'Kartu Keluarga (KK) terbaru (asli/salinan sesuai ketentuan dinas)' },
    { id: 'akta', label: 'Akta Kelahiran calon peserta didik' },
    { id: 'skl', label: 'Surat Keterangan Lulus (SKL) / Ijazah SMP/MTs sederajat' },
    { id: 'rapor', label: 'Nilai Rapor semester 1–5 (untuk jalur prestasi/verifikasi)' },
    { id: 'foto', label: 'Pas foto resmi terbaru sesuai format panitia' },
    { id: 'sehat', label: 'Surat keterangan sehat / dokumen pendukung jalur khusus bila disyaratkan' },
    { id: 'kip', label: 'Dokumen Afirmasi (KIP/PKH/SKTM terverifikasi) khusus pendaftar jalur afirmasi' },
    { id: 'pantau', label: 'Pantau pengumuman resmi juknis SPMB Jawa Timur periode berikutnya' }
  ];

  /* ---------- Safe Storage & Utilities ---------- */
  const memoryStore = {};
  const safeStorage = {
    get(key, fallback = null) {
      try {
        const raw = window.localStorage.getItem('smanp_' + key);
        if (raw === null) return fallback;
        return JSON.parse(raw);
      } catch (e) {
        return key in memoryStore ? memoryStore[key] : fallback;
      }
    },
    set(key, val) {
      memoryStore[key] = val;
      try { window.localStorage.setItem('smanp_' + key, JSON.stringify(val)); } catch (e) { /* quota or privacy mode */ }
    },
    remove(key) {
      delete memoryStore[key];
      try { window.localStorage.removeItem('smanp_' + key); } catch (e) { /* ignore */ }
    }
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function getFallbackLogoSvg() {
    return `<svg viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Logo Perisai SMAN Pakusari">
      <path d="M18 14 H102 L94 26 Q106 38 112 52 L96 62 V88 Q96 112 60 126 Q24 112 24 88 V62 L8 52 Q14 38 26 26 Z" fill="#1b4d9c" stroke="#10203a" stroke-width="3.5"/>
      <path d="M26 22 H94 L87 31 Q96 42 100 50 L89 57 V86 Q89 106 60 118 Q31 106 31 86 V57 L20 50 Q24 42 33 31 Z" fill="#ffffff"/>
      <circle cx="60" cy="68" r="26" fill="#8bc34a" stroke="#d32f2f" stroke-width="5"/>
      <polygon points="60,12 64,22 75,22 66,28 69,38 60,32 51,38 54,28 45,22 56,22" fill="#f5b301" stroke="#b45309" stroke-width="1"/>
      <rect x="54" y="54" width="12" height="50" rx="2" fill="#991b1b" stroke="#10203a" stroke-width="1.5"/>
      <path d="M60 35 Q70 46 66 55 Q60 58 54 55 Q50 46 60 35 Z" fill="#fb923c" stroke="#dc2626" stroke-width="1.2"/>
      <path d="M28 54 Q40 46 51 64 Q42 74 30 68 Z" fill="#fbbf24" stroke="#10203a" stroke-width="1.5"/>
      <path d="M92 54 Q80 46 69 64 Q78 74 90 68 Z" fill="#fbbf24" stroke="#10203a" stroke-width="1.5"/>
      <rect x="34" y="84" width="52" height="14" rx="3" fill="#fff" stroke="#10203a" stroke-width="1.5"/>
      <text x="60" y="94" font-size="8.5" font-family="Arial,sans-serif" font-weight="800" text-anchor="middle" fill="#10203a">PAKUSARI</text>
      <g fill="none" stroke="#eab308" stroke-width="2">
        <circle cx="60" cy="100" r="6"/><circle cx="55" cy="106" r="6"/><circle cx="65" cy="106" r="6"/>
      </g>
    </svg>`;
  }

  function getActiveLogoSrc() {
    return safeStorage.get('custom_logo', null) || SCHOOL.logoDefault;
  }

  function refreshAllLogos() {
    const src = getActiveLogoSrc();
    document.querySelectorAll('[data-logo-slot]').forEach(slot => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = 'Logo Resmi SMA Negeri Pakusari';
      img.decoding = 'async';
      img.onerror = function () {
        slot.innerHTML = getFallbackLogoSvg();
      };
      slot.innerHTML = '';
      slot.appendChild(img);
    });
  }

  /* ---------- Editorial Inline SVG Illustrations ---------- */
  function getSceneSvg(scene) {
    const scenes = {
      campus: `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Kampus SMA Negeri Pakusari">
        <defs><linearGradient id="skyC" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#93c5fd"/></linearGradient></defs>
        <rect width="640" height="400" fill="url(#skyC)"/>
        <circle cx="520" cy="82" r="42" fill="#fde047" opacity="0.9"/>
        <ellipse cx="140" cy="95" rx="68" ry="22" fill="#fff" opacity="0.55"/>
        <ellipse cx="260" cy="70" rx="52" ry="18" fill="#fff" opacity="0.45"/>
        <rect y="292" width="640" height="108" fill="#15803d"/>
        <polygon points="240,292 400,292 490,400 150,400" fill="#cbd5e1"/>
        <rect x="92" y="176" width="456" height="122" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>
        <polygon points="74,178 320,108 566,178" fill="#16489c" stroke="#0e2d68" stroke-width="3"/>
        <polygon points="260,180 320,136 380,180" fill="#f5b301"/>
        <rect x="284" y="218" width="72" height="80" fill="#0e2d68"/>
        <rect x="234" y="196" width="172" height="18" rx="4" fill="#16489c"/>
        <text x="320" y="209" font-family="Arial,sans-serif" font-size="11" font-weight="800" text-anchor="middle" fill="#fde047">SMAN PAKUSARI</text>
        ${[124, 174, 416, 466].map(x => `<rect x="${x}" y="212" width="38" height="44" rx="4" fill="#bae6fd" stroke="#1e3a8a" stroke-width="2"/>`).join('')}
        <line x1="66" y1="120" x2="66" y2="296" stroke="#e2e8f0" stroke-width="5"/>
        <rect x="68" y="122" width="52" height="17" fill="#dc2626"/><rect x="68" y="139" width="52" height="17" fill="#fff"/>
        <circle cx="578" cy="248" r="36" fill="#166534"/><rect x="572" y="274" width="12" height="32" fill="#78350f"/>
      </svg>`,
      library: `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Perpustakaan">
        <rect width="640" height="400" fill="#eef2f8"/>
        <rect x="0" y="290" width="640" height="110" fill="#cbd5e1"/>
        ${[42, 224, 406].map(x => `<rect x="${x}" y="58" width="166" height="232" rx="6" fill="#78350f" stroke="#451a03" stroke-width="3"/>
          <rect x="${x+12}" y="82" width="142" height="10" fill="#451a03"/>
          <rect x="${x+12}" y="142" width="142" height="10" fill="#451a03"/>
          <rect x="${x+12}" y="202" width="142" height="10" fill="#451a03"/>`).join('')}
        <rect x="64" y="92" width="18" height="50" fill="#2563eb"/><rect x="85" y="98" width="16" height="44" fill="#dc2626"/><rect x="104" y="90" width="20" height="52" fill="#eab308"/><rect x="128" y="102" width="18" height="40" fill="#0f766e"/>
        <rect x="246" y="152" width="18" height="50" fill="#eab308"/><rect x="268" y="158" width="22" height="44" fill="#16489c"/><rect x="294" y="150" width="16" height="52" fill="#15803d"/><rect x="316" y="156" width="20" height="46" fill="#b91c1c"/>
        <rect x="428" y="94" width="20" height="48" fill="#7c3aed"/><rect x="452" y="98" width="18" height="44" fill="#0284c7"/><rect x="474" y="90" width="22" height="52" fill="#f59e0b"/>
        <rect x="160" y="290" width="320" height="22" rx="6" fill="#92400e"/>
        <path d="M262 288 Q290 272 320 286 Q350 272 378 288 L378 294 L262 294 Z" fill="#fff" stroke="#1e293b" stroke-width="2"/>
        <circle cx="320" cy="36" r="14" fill="#fde047"/>
      </svg>`,
      lab: `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Laboratorium Sains">
        <rect width="640" height="400" fill="#e0f2fe"/>
        <rect x="0" y="256" width="640" height="144" fill="#0f172a"/>
        <rect x="36" y="248" width="568" height="18" rx="4" fill="#cbd5e1"/>
        <rect x="96" y="120" width="110" height="128" rx="8" fill="#fff" stroke="#0284c7" stroke-width="3"/>
        <circle cx="151" cy="184" r="32" fill="#38bdf8" opacity="0.45"/>
        <polygon points="274,248 318,136 334,136 378,248" fill="#fff" stroke="#0e7490" stroke-width="3"/>
        <polygon points="288,242 308,194 344,194 364,242" fill="#22c55e" opacity="0.78"/>
        <circle cx="322" cy="112" r="8" fill="#38bdf8"/><circle cx="338" cy="94" r="6" fill="#0ea5e9"/>
        <rect x="444" y="114" width="110" height="134" rx="10" fill="#1e293b"/>
        <circle cx="499" cy="182" r="30" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <ellipse cx="499" cy="182" rx="42" ry="14" transform="rotate(35 499 182)" fill="none" stroke="#fde047" stroke-width="2.5"/>
        <ellipse cx="499" cy="182" rx="42" ry="14" transform="rotate(-35 499 182)" fill="none" stroke="#f472b6" stroke-width="2.5"/>
        <circle cx="499" cy="182" r="6" fill="#fff"/>
      </svg>`,
      sports: `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Lapangan Olahraga">
        <rect width="640" height="400" fill="#0f766e"/>
        <rect x="34" y="34" width="572" height="332" rx="10" fill="#15803d" stroke="#fff" stroke-width="5"/>
        <line x1="320" y1="34" x2="320" y2="366" stroke="#fff" stroke-width="4"/>
        <circle cx="320" cy="200" r="58" fill="none" stroke="#fff" stroke-width="4"/>
        <rect x="34" y="110" width="90" height="180" fill="none" stroke="#fff" stroke-width="4"/>
        <rect x="516" y="110" width="90" height="180" fill="none" stroke="#fff" stroke-width="4"/>
        <circle cx="220" cy="160" r="24" fill="#f97316" stroke="#431407" stroke-width="2.5"/>
        <circle cx="430" cy="242" r="26" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
        <polygon points="430,224 442,234 438,248 422,248 418,234" fill="#0f172a"/>
        <rect x="190" y="310" width="260" height="38" rx="19" fill="#0e2d68" opacity="0.88"/>
        <text x="320" y="334" font-family="Arial,sans-serif" font-size="14" font-weight="800" text-anchor="middle" fill="#fde047">6 EKSKUL OLAHRAGA RESMI</text>
      </svg>`,
      arts: `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Panggung Seni">
        <defs><linearGradient id="stg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3b0764"/><stop offset="100%" stop-color="#9a3412"/></linearGradient></defs>
        <rect width="640" height="400" fill="url(#stg)"/>
        <polygon points="180,0 260,0 310,320 120,320" fill="#fde047" opacity="0.16"/>
        <polygon points="380,0 460,0 520,320 330,320" fill="#38bdf8" opacity="0.16"/>
        <rect y="300" width="640" height="100" fill="#1e1b4b"/>
        <path d="M0,0 Q80,140 0,290 Z" fill="#991b1b"/><path d="M640,0 Q560,140 640,290 Z" fill="#991b1b"/>
        <circle cx="205" cy="196" r="46" fill="#fde047" opacity="0.9"/>
        <text x="205" y="210" font-size="44" text-anchor="middle">🎭</text>
        <circle cx="320" cy="166" r="52" fill="#f97316" opacity="0.9"/>
        <text x="320" y="182" font-size="48" text-anchor="middle">🎸</text>
        <circle cx="435" cy="196" r="46" fill="#38bdf8" opacity="0.9"/>
        <text x="435" y="210" font-size="44" text-anchor="middle">💃</text>
        <text x="320" y="356" font-family="Arial,sans-serif" font-size="16" font-weight="800" text-anchor="middle" fill="#fff">MUSIK / BAND • TARI • TEATER</text>
      </svg>`,
      osis: `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Sinergi OSIS dan MPK">
        <rect width="640" height="400" fill="#0e2d68"/>
        <circle cx="220" cy="190" r="105" fill="#16489c" stroke="#fde047" stroke-width="5"/>
        <circle cx="420" cy="190" r="105" fill="#0f766e" stroke="#99f6e4" stroke-width="5" opacity="0.92"/>
        <text x="210" y="185" font-family="Arial,sans-serif" font-size="34" font-weight="900" text-anchor="middle" fill="#fff">OSIS</text>
        <text x="210" y="214" font-family="Arial,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#fde047">10 Sekbid Pelaksana</text>
        <text x="430" y="185" font-family="Arial,sans-serif" font-size="34" font-weight="900" text-anchor="middle" fill="#fff">MPK</text>
        <text x="430" y="214" font-family="Arial,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#ccfbf1">3 Komisi Pengawas</text>
        <rect x="200" y="324" width="240" height="38" rx="19" fill="#fde047"/>
        <text x="320" y="348" font-family="Arial,sans-serif" font-size="13" font-weight="900" text-anchor="middle" fill="#0f172a">SINERGI • ASPIRASI • AKSI</text>
      </svg>`,
      notice: `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Pengumuman Penutupan SPMB">
        <rect width="640" height="400" fill="#7f1d1d"/>
        <circle cx="540" cy="60" r="130" fill="#b91c1c" opacity="0.5"/>
        <rect x="86" y="72" width="468" height="256" rx="22" fill="#fff" opacity="0.96"/>
        <rect x="220" y="106" width="200" height="36" rx="18" fill="#dc2626"/>
        <text x="320" y="129" font-family="Arial,sans-serif" font-size="13" font-weight="900" text-anchor="middle" fill="#fff">STATUS RESMI SPMB</text>
        <text x="320" y="196" font-family="Arial,sans-serif" font-size="38" font-weight="900" text-anchor="middle" fill="#991b1b">DITUTUP</text>
        <text x="320" y="236" font-family="Arial,sans-serif" font-size="19" font-weight="700" text-anchor="middle" fill="#334155">Sejak Bulan Juni 2026</text>
        <text x="320" y="278" font-family="Arial,sans-serif" font-size="14" font-weight="600" text-anchor="middle" fill="#64748b">Dibuka kembali pada periode pendaftaran berikutnya</text>
      </svg>`
    };
    return scenes[scene] || scenes.campus;
  }

  function getGalleryVisual(item) {
    const customPhotos = safeStorage.get('gallery_photos', {});
    if (customPhotos && customPhotos[item.id]) {
      return `<img src="${escapeHtml(customPhotos[item.id])}" alt="${escapeHtml(item.title)}" loading="lazy" />`;
    }
    return getSceneSvg(item.scene);
  }

  /* ---------- UI State ---------- */
  const state = {
    page: 'beranda',
    tickerPaused: false,
    sejarahEra: 'all',
    activeHotspot: 'perisai',
    activeOrg: 'kepsek',
    fasilitasCat: 'all',
    akadTab: 'fase-e',
    osisTab: 'sekbid',
    ekskulCat: 'all',
    ekskulView: 'grouped', // grouped | grid | table
    ekskulQuery: '',
    newsCat: 'all',
    newsQuery: '',
    homeEkskulCat: 'all'
  };

  /* ---------- Page Banner Helper ---------- */
  function pageBanner(eyebrow, title, desc, danger = false, actionsHtml = '') {
    return `
      <section class="page-banner ${danger ? 'danger-banner' : ''}">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="#beranda" data-nav="beranda">Beranda</a>
            <span>›</span>
            <span>${escapeHtml(eyebrow)}</span>
          </nav>
          <h1>${escapeHtml(title)}</h1>
          <p>${escapeHtml(desc)}</p>
          ${actionsHtml ? `<div class="banner-actions">${actionsHtml}</div>` : ''}
        </div>
      </section>`;
  }

  /* ---------- Reusable SPMB Banner ---------- */
  function renderSpmbAlertBox(compact = false) {
    return `
      <div class="spmb-alert">
        <div>
          <span class="eyebrow danger">🔒 Status Resmi • ${escapeHtml(SPMB_STATUS.cycle)}</span>
          <h3>Pendaftaran SPMB Ditutup Sejak ${escapeHtml(SPMB_STATUS.closedSince)}</h3>
          <p class="text-sm" style="margin-bottom:0">${escapeHtml(SPMB_STATUS.note)}</p>
        </div>
        <div class="flex-wrap" style="justify-content:flex-start;">
          <button type="button" class="btn btn-danger-locked" disabled aria-disabled="true">🔒 Daftar Ditutup</button>
          ${compact ? `<a href="#spmb" data-nav="spmb" class="btn btn-outline">Info &amp; Checklist</a>` : ''}
        </div>
      </div>`;
  }

  /* ---------- PAGE 1: BERANDA (16 Rich Sections) ---------- */
  function renderBeranda() {
    const tickerText = `🔒 PENGUMUMAN: SPMB 2026/2027 resmi ditutup sejak Juni 2026 & dibuka kembali pada periode pendaftaran berikutnya  •  🏫 Selamat datang di Portal Profil SMA Negeri Pakusari (NPSN 20549350, Akreditasi A)  •  ⭐ 15 Ekstrakurikuler Resmi dalam 4 Kategori Pembinaan  •  📊 Data Semester Gasal 2026/2027: 856 Peserta Didik, 42 Guru, 24 Rombel`;
    const homeEkskul = state.homeEkskulCat === 'all'
      ? EKSKUL_LIST.slice(0, 6)
      : EKSKUL_LIST.filter(e => e.cat === state.homeEkskulCat);

    return `
      <!-- 1. Hero -->
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <div class="hero-badge">✦ Akreditasi A • NPSN 20549350 • Berdiri 2005</div>
            <h1>Wujudkan Generasi <span>Cerdas, Berkarakter</span> &amp; Berdaya Saing</h1>
            <p class="hero-lead">Portal informasi resmi <strong>SMA Negeri Pakusari (SMAN Pakusari)</strong>, Jl. PB. Sudirman No. 120, Sumber Suko, Kec. Pakusari, Kab. Jember, Jawa Timur. Menyelenggarakan pendidikan bermutu dengan 15 ekstrakurikuler resmi.</p>
            <div class="hero-actions">
              <a href="#profil" data-nav="profil" class="btn btn-gold">🏫 Jelajahi Profil Sekolah</a>
              <a href="#ekstrakurikuler" data-nav="ekstrakurikuler" class="btn btn-white">⭐ Lihat 15 Ekskul</a>
              <a href="#sejarah" data-nav="sejarah" class="btn btn-outline-light">🏛️ Baca Sejarah Lengkap</a>
            </div>
            <div class="hero-pills">
              <span class="hero-pill">📅 ${escapeHtml(SCHOOL.semester)}</span>
              <span class="hero-pill">📍 Pakusari, Jember</span>
              <span class="hero-pill" style="background:rgba(185,28,28,0.55)">🔒 SPMB Tutup Sejak Juni 2026</span>
            </div>
          </div>

          <div class="hero-card">
            <div class="hero-shield-box" data-logo-slot></div>
            <h2>SMA Negeri Pakusari</h2>
            <p>Sekolah Menengah Atas Negeri • Kab. Jember</p>
            <div class="hero-meta-grid">
              <div class="hero-meta-item"><strong>856</strong><span>Peserta Didik</span></div>
              <div class="hero-meta-item"><strong>42</strong><span>Guru / Pendidik</span></div>
              <div class="hero-meta-item"><strong>24</strong><span>Rombel</span></div>
              <div class="hero-meta-item"><strong>15</strong><span>Ekstrakurikuler</span></div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Ticker Informasi -->
      <div class="ticker">
        <div class="container ticker-inner">
          <span class="ticker-label">Info Terkini</span>
          <div class="ticker-viewport">
            <div class="ticker-track ${state.tickerPaused ? 'paused' : ''}" id="tickerTrack">
              <span>${escapeHtml(tickerText)}</span>
              <span>${escapeHtml(tickerText)}</span>
            </div>
          </div>
          <button type="button" class="ticker-btn" id="tickerToggleBtn" aria-label="Jeda atau jalankan teks berjalan">${state.tickerPaused ? '▶' : '⏸'}</button>
        </div>
      </div>

      <!-- 3. Quick Jump Shortcuts -->
      <section class="page-section-sm">
        <div class="container">
          <div class="shortcut-grid">
            <a href="#sejarah" data-nav="sejarah" class="shortcut-btn"><span>🏛️</span><strong>Sejarah &amp; Lambang</strong><span>Asal usul sejak 2005</span></a>
            <a href="#profil" data-nav="profil" class="shortcut-btn"><span>🏫</span><strong>Profil Lengkap</strong><span>Visi, Misi &amp; Fasilitas</span></a>
            <a href="#akademik" data-nav="akademik" class="shortcut-btn"><span>📚</span><strong>Akademik</strong><span>Kurikulum Merdeka</span></a>
            <a href="#osis-mpk" data-nav="osis-mpk" class="shortcut-btn"><span>🧭</span><strong>OSIS &amp; MPK</strong><span>10 Sekbid &amp; 3 Komisi</span></a>
            <a href="#ekstrakurikuler" data-nav="ekstrakurikuler" class="shortcut-btn"><span>⭐</span><strong>15 Ekstrakurikuler</strong><span>4 kategori pembinaan</span></a>
            <a href="#spmb" data-nav="spmb" class="shortcut-btn"><span>🔒</span><strong>Status SPMB</strong><span>Ditutup Juni 2026</span></a>
          </div>
        </div>
      </section>

      <!-- 4. Statistik Utama (6 Kartu) -->
      <section class="page-section-sm section-alt">
        <div class="container">
          <div class="section-head center">
            <span class="eyebrow">Data Ringkas Sekolah</span>
            <h2 class="section-title">SMAN Pakusari dalam Angka</h2>
            <p class="section-desc">Gambaran ringkas data utama sekolah pada ${escapeHtml(SCHOOL.semester)}.</p>
          </div>
          <div class="grid grid-6">
            <div class="stat-card"><div class="stat-num">856</div><div class="stat-label">Peserta Didik</div></div>
            <div class="stat-card"><div class="stat-num">42</div><div class="stat-label">Guru / Pendidik</div></div>
            <div class="stat-card"><div class="stat-num">24</div><div class="stat-label">Rombongan Belajar</div></div>
            <div class="stat-card"><div class="stat-num">15</div><div class="stat-label">Ekstrakurikuler Resmi</div></div>
            <div class="stat-card"><div class="stat-num">A</div><div class="stat-label">Akreditasi Sekolah</div></div>
            <div class="stat-card"><div class="stat-num">2005</div><div class="stat-label">Tahun Berdiri</div></div>
          </div>
        </div>
      </section>

      <!-- 5. Banner Pengumuman SPMB Ditutup -->
      <section class="page-section-sm">
        <div class="container">
          ${renderSpmbAlertBox(true)}
        </div>
      </section>

      <!-- 6. Sambutan Kepala Sekolah -->
      <section class="page-section section-alt">
        <div class="container split">
          <div>
            <span class="eyebrow">Sambutan</span>
            <h2 class="section-title">Bertumbuh Bersama dalam Ilmu, Budi Pekerti &amp; Kebersamaan</h2>
            <p class="text-muted">Assalamu’alaikum warahmatullahi wabarakatuh. Salam sejahtera bagi kita semua. SMA Negeri Pakusari hadir sebagai ruang belajar yang nyaman, disiplin, dan ramah bagi seluruh peserta didik untuk menumbuhkan potensi akademik maupun non-akademik.</p>
            <p class="text-muted">Melalui sinergi 42 pendidik, orang tua, masyarakat, organisasi OSIS–MPK, serta 15 ekstrakurikuler resmi, kami terus berupaya melahirkan lulusan yang jujur, tangguh, peduli sesama, dan siap menghadapi tantangan masa depan.</p>
            <div class="note-box mt-2 text-xs">Catatan: Naskah sambutan ini adalah teks pengantar umum (template) yang dapat disesuaikan langsung dengan nama &amp; sambutan resmi Kepala Sekolah aktif.</div>
            <div class="mt-2"><a href="#profil" data-nav="profil" class="btn btn-primary btn-sm">Baca Profil &amp; Visi Misi →</a></div>
          </div>
          <div class="card card-flush">
            <div class="illus-box">${getSceneSvg('campus')}</div>
            <div class="card-body">
              <strong>Pimpinan &amp; Keluarga Besar SMAN Pakusari</strong>
              <p class="text-sm text-soft mt-1">Jl. PB. Sudirman No. 120, Sumber Suko, Pakusari, Jember</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 7. Highlight Sejarah 2005–2026 -->
      <section class="page-section">
        <div class="container split">
          <div class="card card-flush">
            <div class="illus-box">${getSceneSvg('library')}</div>
            <div class="card-body">
              <div class="badge badge-brand mb-1">2005 – 2026 • Lebih dari Dua Dekade</div>
              <p class="text-sm text-muted">Menjaga semangat pengabdian pendidikan menengah atas negeri di timur Kabupaten Jember.</p>
            </div>
          </div>
          <div>
            <span class="eyebrow gold">Sejarah &amp; Asal Usul</span>
            <h2 class="section-title">Perjalanan Sejak Tahun 2005 &amp; Makna Lambang Perisai</h2>
            <p class="text-muted">Didirikan pada tahun 2005, SMA Negeri Pakusari terus tumbuh dari masa perintisan menuju sekolah berakreditasi A yang menjadi rumah belajar ratusan generasi muda di Kecamatan Pakusari dan sekitarnya.</p>
            <div class="grid grid-2 mt-2 mb-3">
              <div class="card" style="padding:14px"><strong>2005</strong><p class="text-xs text-soft">Awal pendirian &amp; akses pendidikan negeri</p></div>
              <div class="card" style="padding:14px"><strong>8 Elemen Lambang</strong><p class="text-xs text-soft">Bintang, obor, sayap, buku &amp; 3 lingkaran</p></div>
            </div>
            <a href="#sejarah" data-nav="sejarah" class="btn btn-primary">🏛️ Baca Sejarah Lengkap &amp; Filosofi Logo →</a>
          </div>
        </div>
      </section>

      <!-- 8. Pilar Akademik Kurikulum Merdeka -->
      <section class="page-section section-alt">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Akademik</span>
            <h2 class="section-title">Kurikulum Merdeka yang Adaptif &amp; Berpusat pada Siswa</h2>
            <p class="section-desc">Menyediakan pembelajaran terarah bagi Fase E (Kelas X) dan Fase F (Kelas XI–XII) dengan penguatan karakter P5 serta bimbingan studi lanjut.</p>
          </div>
          <div class="grid grid-3">
            <div class="card card-hover"><div class="icon-box">📘</div><h3>Fase E (Kelas X)</h3><p class="text-sm text-muted">Penguatan fondasi mata pelajaran inti, adaptasi lingkungan SMA, eksplorasi bakat, dan pemetaan minat studi lanjut.</p></div>
            <div class="card card-hover"><div class="icon-box gold">🎯</div><h3>Fase F (Kelas XI–XII)</h3><p class="text-sm text-muted">Pemilihan mata pelajaran pilihan sesuai potensi akademik dan rencana karier perguruan tinggi maupun dunia kerja.</p></div>
            <div class="card card-hover"><div class="icon-box green">🌱</div><h3>Proyek Karakter (P5)</h3><p class="text-sm text-muted">Pembelajaran lintas disiplin berbasis proyek nyata yang menumbuhkan gotong royong, kreativitas, dan nalar kritis.</p></div>
          </div>
          <div class="mt-3"><a href="#akademik" data-nav="akademik" class="btn btn-outline">Lihat Kurikulum &amp; Kalender Akademik →</a></div>
        </div>
      </section>

      <!-- 9. Fasilitas Kampus -->
      <section class="page-section">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Sarana &amp; Prasarana</span>
            <h2 class="section-title">Ruang Belajar &amp; Ekspresi yang Mendukung</h2>
          </div>
          <div class="grid grid-4">
            <div class="card card-hover"><div class="icon-box">🏫</div><h3>24 Ruang Kelas</h3><p class="text-sm text-muted">Ruang belajar tertata rapi untuk kenyamanan 24 rombongan belajar.</p></div>
            <div class="card card-hover"><div class="icon-box gold">📚</div><h3>Perpustakaan</h3><p class="text-sm text-muted">Pusat koleksi buku pelajaran, bacaan literasi, dan ruang belajar tenang.</p></div>
            <div class="card card-hover"><div class="icon-box green">🧪</div><h3>Lab Sains &amp; Bahasa</h3><p class="text-sm text-muted">Mendukung praktikum IPA, riset KIR, dan latihan komunikasi ECC.</p></div>
            <div class="card card-hover"><div class="icon-box red">🏟️</div><h3>Lapangan &amp; Aula</h3><p class="text-sm text-muted">Area pembinaan olahraga, upacara, latihan seni, dan kegiatan OSIS–MPK.</p></div>
          </div>
        </div>
      </section>

      <!-- 10. Spotlight OSIS & MPK -->
      <section class="page-section section-alt">
        <div class="container split">
          <div>
            <span class="eyebrow">Kesiswaan &amp; Demokrasi</span>
            <h2 class="section-title">Sinergi OSIS &amp; MPK: Wadah Kepemimpinan &amp; Aspirasi Pelajar</h2>
            <p class="text-muted">OSIS menjalankan 10 Seksi Bidang (Sekbid) program kerja nyata yang terhubung langsung dengan 15 ekstrakurikuler, sementara MPK berperan dalam legislasi, pengawasan, dan penyerapan aspirasi seluruh kelas melalui 3 Komisi.</p>
            <div class="pill-list mt-2 mb-3">
              <span class="badge badge-brand">10 Sekbid OSIS</span>
              <span class="badge badge-brand">3 Komisi MPK</span>
              <span class="badge badge-warn">6 Tahap PEMILOS</span>
              <span class="badge badge-success">Kotak Aspirasi Lokal</span>
            </div>
            <a href="#osis-mpk" data-nav="osis-mpk" class="btn btn-primary">🧭 Jelajahi OSIS &amp; MPK Lengkap →</a>
          </div>
          <div class="card card-flush">
            <div class="illus-box">${getSceneSvg('osis')}</div>
          </div>
        </div>
      </section>

      <!-- 11. Eksplorasi Interaktif 15 Ekskul -->
      <section class="page-section">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Bakat &amp; Minat</span>
            <h2 class="section-title">Tepat 15 Ekstrakurikuler Resmi dalam 4 Kategori</h2>
            <p class="section-desc">Filter cepat berdasarkan kategori pembinaan atau buka halaman khusus untuk pencarian, tabel jadwal, dan fitur Ekskul Minat Saya.</p>
          </div>
          <div class="tabs">
            <button type="button" class="tab-btn ${state.homeEkskulCat === 'all' ? 'active' : ''}" data-home-ekskul-cat="all">Sorotan <span class="tab-pill-num">15</span></button>
            ${EKSKUL_CATEGORIES.map(c => `
              <button type="button" class="tab-btn ${state.homeEkskulCat === c.id ? 'active' : ''}" data-home-ekskul-cat="${c.id}">${c.icon} ${escapeHtml(c.short)} <span class="tab-pill-num">${c.count}</span></button>
            `).join('')}
          </div>
          <div class="grid grid-3">
            ${homeEkskul.map(e => renderEkskulMiniCard(e)).join('')}
          </div>
          <div class="mt-3 flex-wrap">
            <a href="#ekstrakurikuler" data-nav="ekstrakurikuler" class="btn btn-primary">⭐ Lihat Semua 15 Ekstrakurikuler Lengkap →</a>
            <span class="text-sm text-soft">Kepemimpinan (3) • Olahraga (6) • Seni (3) • Akademik, Bahasa &amp; Media (3)</span>
          </div>
        </div>
      </section>

      <!-- 12. Agenda Sekolah Desember 2026–2027 -->
      <section class="page-section section-alt">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Agenda Tahunan</span>
            <h2 class="section-title">Linimasa Kegiatan 2026/2027 (Gambaran Umum)</h2>
          </div>
          <div class="grid grid-4">
            <div class="card"><span class="badge badge-danger mb-1">Juni 2026</span><h3>Penutupan SPMB</h3><p class="text-sm text-muted">Seluruh tahapan pendaftaran SPMB 2026/2027 resmi berakhir.</p></div>
            <div class="card"><span class="badge badge-brand mb-1">Jul–Sep 2026</span><h3>Awal Semester Gasal</h3><p class="text-sm text-muted">MPLS, pengenalan 15 ekskul, dan pembelajaran Fase E–F.</p></div>
            <div class="card"><span class="badge badge-warn mb-1">Desember 2026</span><h3>Akhir Semester Gasal</h3><p class="text-sm text-muted">Evaluasi belajar, refleksi P5, dan persiapan semester genap.</p></div>
            <div class="card"><span class="badge badge-success mb-1">Jan–Mei 2027</span><h3>Semester Genap</h3><p class="text-sm text-muted">Pembelajaran aktif, bimbingan studi lanjut, dan persiapan kelulusan.</p></div>
          </div>
        </div>
      </section>

      <!-- 13. Budaya & Karakter -->
      <section class="page-section">
        <div class="container">
          <div class="section-head center">
            <span class="eyebrow gold">Budaya Sekolah</span>
            <h2 class="section-title">6 Nilai Kebiasaan Warga SMAN Pakusari</h2>
          </div>
          <div class="grid grid-3">
            ${[
              ['🙏', '5S (Senyum, Sapa, Salam, Sopan, Santun)', 'Membangun iklim sekolah yang hangat, menghormati guru dan sesama teman.'],
              ['⏰', 'Disiplin & Tanggung Jawab', 'Hadir tepat waktu, menjaga kerapian seragam, dan menuntaskan tugas belajar.'],
              ['📖', 'Gemar Literasi', 'Membiasakan membaca, mencatat, berdiskusi kritis, dan menulis dengan jujur.'],
              ['🤝', 'Gotong Royong & Peduli', 'Saling membantu dalam kebersihan kelas, kegiatan sosial, dan kerja tim ekskul.'],
              ['🌿', 'Lingkungan Bersih & Sehat', 'Merawat taman, ruang belajar, serta membiasakan pola hidup bersih sehat.'],
              ['🏆', 'Sportif & Berintegritas', 'Menghargai proses, menjauhi kecurangan, serta menerima hasil secara lapang dada.']
            ].map(v => `<div class="card"><div class="icon-box">${v[0]}</div><h3>${escapeHtml(v[1])}</h3><p class="text-sm text-muted">${escapeHtml(v[2])}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <!-- 14. Galeri Kehidupan Sekolah -->
      <section class="page-section section-alt">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Galeri</span>
            <h2 class="section-title">Ruang Visual &amp; Ilustrasi Sekolah</h2>
            <p class="section-desc">Klik gambar untuk memperbesar atau menggantinya sementara dengan foto asli dokumentasi sekolah (tersimpan lokal di browser).</p>
          </div>
          <div class="grid grid-3">
            ${GALLERY_ITEMS.map(item => `
              <article class="card card-flush gallery-card card-hover" data-open-gallery="${item.id}" tabindex="0" role="button" aria-label="Buka galeri ${escapeHtml(item.title)}">
                <div class="illus-box">${getGalleryVisual(item)}</div>
                <div class="gallery-meta">
                  <strong>${escapeHtml(item.title)}</strong>
                  <span>${escapeHtml(item.cat)} • ${escapeHtml(item.note)}</span>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 15. Berita Terbaru -->
      <section class="page-section">
        <div class="container">
          <div class="toolbar">
            <div>
              <span class="eyebrow">Berita &amp; Pengumuman</span>
              <h2 class="section-title" style="margin-bottom:0">Kabar Terbaru Sekolah</h2>
            </div>
            <a href="#berita" data-nav="berita" class="btn btn-outline btn-sm">Semua Berita (8) →</a>
          </div>
          <div class="grid grid-3">
            ${NEWS_ITEMS.slice(0, 3).map(n => renderNewsCard(n)).join('')}
          </div>
        </div>
      </section>

      <!-- 16. FAQ Singkat & Hub Kontak -->
      <section class="page-section section-alt">
        <div class="container split">
          <div>
            <span class="eyebrow">FAQ Cepat</span>
            <h2 class="section-title">Pertanyaan yang Sering Diajukan</h2>
            <div class="faq-list">
              <details class="faq-item" open>
                <summary>Apakah pendaftaran SPMB 2026/2027 masih dibuka?</summary>
                <div class="faq-body">Tidak. Pendaftaran SPMB 2026/2027 telah resmi <strong>ditutup sejak Juni 2026</strong> dan akan dibuka kembali pada periode pembukaan pendaftaran tahun ajaran berikutnya.</div>
              </details>
              <details class="faq-item">
                <summary>Berapa jumlah ekstrakurikuler resmi di SMA Negeri Pakusari?</summary>
                <div class="faq-body">Ada tepat <strong>15 ekstrakurikuler resmi</strong> yang terbagi dalam 4 kategori: Kepemimpinan &amp; Kepedulian (3), Olahraga (6), Seni (3), serta Akademik, Bahasa, dan Media (3).</div>
              </details>
              <details class="faq-item">
                <summary>Di mana alamat lengkap SMA Negeri Pakusari?</summary>
                <div class="faq-body">${escapeHtml(SCHOOL.address)}. Telepon: ${escapeHtml(SCHOOL.phone)}.</div>
              </details>
            </div>
          </div>
          <div class="card">
            <span class="eyebrow">Hubungi Kami</span>
            <h3>Layanan Informasi Sekolah</h3>
            <p class="text-sm text-muted">Untuk informasi administrasi, legalisir, atau jadwal kegiatan resmi, silakan hubungi kanal layanan berikut.</p>
            <ul class="text-sm" style="display:flex;flex-direction:column;gap:8px;padding-left:1.1em;margin:14px 0;">
              <li><strong>Alamat:</strong> ${escapeHtml(SCHOOL.address)}</li>
              <li><strong>Telepon:</strong> ${escapeHtml(SCHOOL.phone)}</li>
              <li><strong>Email:</strong> ${escapeHtml(SCHOOL.email)}</li>
              <li><strong>Website:</strong> ${escapeHtml(SCHOOL.website)}</li>
            </ul>
            <a href="#kontak" data-nav="kontak" class="btn btn-primary btn-block">Buka Halaman Kontak &amp; Peta →</a>
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- PAGE 2: SEJARAH ---------- */
  function renderSejarah() {
    const filteredTimeline = state.sejarahEra === 'all'
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter(t => t.era === state.sejarahEra);
    const activeSpot = EMBLEM_HOTSPOTS.find(h => h.id === state.activeHotspot) || EMBLEM_HOTSPOTS[0];

    return `
      ${pageBanner(
        'Sejarah & Asal Usul',
        'Sejarah Panjang & Filosofi Lambang SMAN Pakusari',
        'Menelusuri awal pendirian tahun 2005, perkembangan fasilitas, arsip periodisasi kepemimpinan, serta makna mendalam setiap elemen pada perisai SMA Negeri Pakusari.',
        false,
        `<a href="#beranda" data-nav="beranda" class="btn btn-outline-light btn-sm">← Kembali ke Beranda</a>
         <a href="#profil" data-nav="profil" class="btn btn-white btn-sm">Lihat Profil Lengkap</a>`
      )}

      <section class="page-section">
        <div class="container split">
          <div>
            <span class="eyebrow gold">Awal Pendirian • 2005</span>
            <h2 class="section-title">Dari Semangat Akses Pendidikan Menuju Sekolah Berakreditasi A</h2>
            <p class="text-muted">SMA Negeri Pakusari didirikan pada tahun <strong>2005</strong> di Jalan PB. Sudirman No. 120, Sumber Suko, Kecamatan Pakusari, Kabupaten Jember. Kehadirannya menjawab kebutuhan masyarakat akan lembaga pendidikan menengah atas negeri yang dekat, terjangkau, dan berstandar mutu baik.</p>
            <p class="text-muted">Dalam perjalanan lebih dari dua dekade, sekolah terus bertumbuh dari fase perintisan sarana hingga kini melayani <strong>856 peserta didik</strong> dalam <strong>24 rombongan belajar</strong> dengan dukungan <strong>42 pendidik</strong> serta <strong>15 ekstrakurikuler resmi</strong>.</p>
            <div class="note-box mt-2">Catatan arsip: Beberapa detail narasi tahun peralihan merupakan rangkuman umum. Operator arsip sekolah dapat menyempurnakan nomor SK pendirian, tanggal peresmian, dan foto dokumentasi lawas langsung dari galeri lokal di bawah ini.</div>
          </div>
          <div class="card card-flush">
            <div class="illus-box">${getSceneSvg('campus')}</div>
            <div class="card-body"><strong>Kampus Jl. PB. Sudirman No. 120</strong><p class="text-xs text-soft mt-1">Sumber Suko, Kec. Pakusari, Kab. Jember, Jawa Timur 68181</p></div>
          </div>
        </div>
      </section>

      <section class="page-section section-alt">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Linimasa Interaktif</span>
            <h2 class="section-title">Jejak Langkah 2005 – 2026</h2>
          </div>
          <div class="tabs">
            ${[
              ['all', 'Semua Era'],
              ['pendirian', 'Pendirian'],
              ['pengembangan', 'Pengembangan'],
              ['transformasi', 'Transformasi'],
              ['modern', 'Era Modern']
            ].map(([id, lbl]) => `<button type="button" class="tab-btn ${state.sejarahEra === id ? 'active' : ''}" data-sejarah-era="${id}">${lbl}</button>`).join('')}
          </div>
          <div class="timeline">
            ${filteredTimeline.map(item => `
              <div class="timeline-item">
                <span class="timeline-dot ${item.era === 'pendirian' ? 'gold' : ''}"></span>
                <div class="card">
                  <span class="badge badge-brand mb-1">${escapeHtml(item.year)}</span>
                  <h3>${escapeHtml(item.title)}</h3>
                  <p class="text-sm text-muted">${escapeHtml(item.body)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="page-section">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow gold">Interaktif • 8 Elemen Resmi</span>
            <h2 class="section-title">Filosofi Lambang Perisai SMA Negeri Pakusari</h2>
            <p class="section-desc">Pilih salah satu elemen pada tombol di bawah untuk membaca makna simbolik yang tercantum pada logo asli sekolah.</p>
          </div>
          <div class="emblem-layout">
            <div class="emblem-stage">
              <div data-logo-slot style="width:220px;height:220px;margin:0 auto 12px;display:flex;align-items:center;justify-content:center;"></div>
              <strong style="display:block">Logo Resmi SMAN Pakusari</strong>
              <span class="text-xs text-soft">Klik tombol elemen di samping</span>
            </div>
            <div class="card">
              <div class="hotspot-chips">
                ${EMBLEM_HOTSPOTS.map(h => `
                  <button type="button" class="tab-btn ${state.activeHotspot === h.id ? 'active' : ''}" data-hotspot="${h.id}">${escapeHtml(h.label)}</button>
                `).join('')}
              </div>
              <div class="note-box" style="border-left-width:5px;padding:18px;">
                <div class="eyebrow gold" style="margin-bottom:6px">Makna Elemen</div>
                <h3 style="margin-bottom:8px">${escapeHtml(activeSpot.title)}</h3>
                <p style="margin-bottom:0">${escapeHtml(activeSpot.meaning)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="page-section section-alt">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Periodisasi Kepemimpinan</span>
            <h2 class="section-title">Arsip Kepala Sekolah yang Pernah Memimpin</h2>
            <p class="section-desc">Daftar nama yang tercatat dalam riwayat dokumentasi sekolah. Urutan dan rentang tahun menjabat dapat dilengkapi oleh administrator arsip resmi.</p>
          </div>
          <div class="grid grid-2">
            ${PRINCIPALS.map((p, idx) => `
              <div class="card">
                <div class="badge badge-brand mb-1">Arsip #${idx + 1} • ${escapeHtml(p.period)}</div>
                <h3>${escapeHtml(p.name)}</h3>
                <p class="text-sm text-muted">${escapeHtml(p.note)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="page-section">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Galeri Arsip Visual</span>
            <h2 class="section-title">Dokumentasi Lingkungan &amp; Kegiatan Sekolah</h2>
            <p class="section-desc">Klik kartu untuk membuka tampilan penuh atau mengunggah foto asli sekolah (tersimpan lokal di browser).</p>
          </div>
          <div class="grid grid-3">
            ${GALLERY_ITEMS.map(item => `
              <article class="card card-flush gallery-card card-hover" data-open-gallery="${item.id}" tabindex="0" role="button">
                <div class="illus-box">${getGalleryVisual(item)}</div>
                <div class="gallery-meta">
                  <strong>${escapeHtml(item.title)}</strong>
                  <span>${escapeHtml(item.cat)} • Klik perbesar / ganti foto</span>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- PAGE 3: PROFIL ---------- */
  function renderProfil() {
    const activeOrg = ORG_NODES.find(n => n.id === state.activeOrg) || ORG_NODES[0];
    const fasData = [
      { cat: 'belajar', name: '24 Ruang Kelas', desc: 'Ruang belajar kondusif untuk seluruh rombongan belajar Kelas X, XI, dan XII.' },
      { cat: 'belajar', name: 'Perpustakaan Sekolah', desc: 'Koleksi buku pelajaran, referensi, fiksi, dan area baca tenang.' },
      { cat: 'lab', name: 'Laboratorium IPA', desc: 'Mendukung eksperimen Fisika, Kimia, Biologi, dan kegiatan KIR.' },
      { cat: 'lab', name: 'Laboratorium Bahasa / Komputer', desc: 'Sarana literasi digital, ujian berbasis komputer, dan latihan ECC.' },
      { cat: 'olahraga', name: 'Lapangan Utama & Olahraga', desc: 'Digunakan untuk upacara bendera, Sepak Bola, Futsal, Basket, dan Bola Voli.' },
      { cat: 'pendukung', name: 'Aula Serbaguna & Ruang UKS', desc: 'Area pementasan Tari/Teater, bela diri, rapat OSIS–MPK, serta layanan PMR.' }
    ];
    const shownFas = state.fasilitasCat === 'all' ? fasData : fasData.filter(f => f.cat === state.fasilitasCat);

    return `
      ${pageBanner(
        'Profil Sekolah',
        'Profil Lengkap SMA Negeri Pakusari',
        'Identitas resmi satuan pendidikan, visi dan misi, struktur organisasi interaktif, ringkasan statistik visual, fasilitas kampus, dan lokasi di Kabupaten Jember.',
        false,
        `<a href="#beranda" data-nav="beranda" class="btn btn-outline-light btn-sm">← Beranda</a>
         <a href="#akademik" data-nav="akademik" class="btn btn-white btn-sm">Lihat Akademik</a>`
      )}

      <div class="section-alt" style="border-top:none">
        <div class="container">
          <div class="subnav-strip">
            <a href="javascript:void(0)" data-scroll-to="p-identitas">Identitas Resmi</a>
            <a href="javascript:void(0)" data-scroll-to="p-visi">Visi &amp; Misi</a>
            <a href="javascript:void(0)" data-scroll-to="p-struktur">Struktur Organisasi</a>
            <a href="javascript:void(0)" data-scroll-to="p-statistik">Statistik Visual</a>
            <a href="javascript:void(0)" data-scroll-to="p-fasilitas">Fasilitas Kampus</a>
          </div>
        </div>
      </div>

      <section class="page-section" id="p-identitas">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Identitas Satuan Pendidikan</span>
            <h2 class="section-title">Data Resmi SMA Negeri Pakusari</h2>
          </div>
          <div class="table-wrap">
            <table>
              <tbody>
                <tr><th style="width:260px">Nama Sekolah</th><td><strong>${escapeHtml(SCHOOL.name)}</strong> (${escapeHtml(SCHOOL.shortName)})</td></tr>
                <tr><th>NPSN</th><td><strong>${escapeHtml(SCHOOL.npsn)}</strong></td></tr>
                <tr><th>Status &amp; Akreditasi</th><td>${escapeHtml(SCHOOL.status)} • <strong>Akreditasi ${escapeHtml(SCHOOL.accreditation)}</strong></td></tr>
                <tr><th>Tahun Berdiri</th><td>${SCHOOL.founded}</td></tr>
                <tr><th>Alamat Lengkap</th><td>${escapeHtml(SCHOOL.address)}</td></tr>
                <tr><th>Telepon</th><td>${escapeHtml(SCHOOL.phone)}</td></tr>
                <tr><th>Email Resmi</th><td>${escapeHtml(SCHOOL.email)}</td></tr>
                <tr><th>Website</th><td>${escapeHtml(SCHOOL.website)}</td></tr>
                <tr><th>Data Semester</th><td>${escapeHtml(SCHOOL.semester)}: 856 Peserta Didik • 42 Guru • 24 Rombel • 15 Ekstrakurikuler</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="page-section section-alt" id="p-visi">
        <div class="container split split-eq">
          <div class="card">
            <span class="eyebrow gold">Visi Sekolah</span>
            <h3>Rumusan Visi</h3>
            <p style="font-size:1.05rem;font-weight:650">“Terwujudnya peserta didik yang beriman, berakhlak mulia, unggul dalam prestasi akademik dan non-akademik, berwawasan lingkungan, serta adaptif terhadap perkembangan zaman.”</p>
            <p class="text-xs text-soft mt-2">Catatan: Redaksi visi &amp; misi ini merupakan ringkasan profil representatif — dapat diselaraskan persis dengan dokumen KOSP terbaru sekolah.</p>
          </div>
          <div class="card">
            <span class="eyebrow">Misi Sekolah</span>
            <ul style="display:flex;flex-direction:column;gap:8px;font-size:14.5px;color:var(--text-muted)">
              <li>Menumbuhkan penghayatan nilai ketuhanan, budi pekerti, dan budaya 5S dalam keseharian.</li>
              <li>Melaksanakan pembelajaran Kurikulum Merdeka yang aktif, menyenangkan, dan berpihak pada murid.</li>
              <li>Mengembangkan bakat melalui 15 ekstrakurikuler resmi serta pembinaan organisasi OSIS dan MPK.</li>
              <li>Mewujudkan lingkungan sekolah yang bersih, aman, tertib, sehat, dan bebas perundungan.</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="page-section" id="p-struktur">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Tata Kelola Interaktif</span>
            <h2 class="section-title">Bagan Struktur Organisasi Sekolah</h2>
            <p class="section-desc">Klik salah satu unit di bawah untuk melihat ringkasan tugas pokok dan fungsi (TUPOKSI).</p>
          </div>
          <div class="org-grid">
            <button type="button" class="org-node org-root ${state.activeOrg === 'kepsek' ? 'active' : ''}" data-org="kepsek">
              <strong>Kepala Sekolah</strong><span>Pimpinan Satuan Pendidikan</span>
            </button>
            <div class="grid grid-4">
              ${ORG_NODES.filter(n => n.id !== 'kepsek').map(n => `
                <button type="button" class="org-node ${state.activeOrg === n.id ? 'active' : ''}" data-org="${n.id}">
                  <strong>${escapeHtml(n.role)}</strong><span>${escapeHtml(n.group)}</span>
                </button>
              `).join('')}
            </div>
            <div class="note-box mt-2" style="padding:18px">
              <div class="badge badge-brand mb-1">${escapeHtml(activeOrg.group)}</div>
              <h3>${escapeHtml(activeOrg.role)}</h3>
              <p style="margin-bottom:0">${escapeHtml(activeOrg.desc)}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="page-section section-alt" id="p-statistik">
        <div class="container split split-eq">
          <div class="card">
            <span class="eyebrow">Visualisasi Data • ${escapeHtml(SCHOOL.semester)}</span>
            <h3>Perbandingan Skala Sumber Daya Sekolah</h3>
            <div class="bar-row mt-2"><div class="bar-head"><span>Peserta Didik</span><span>856 Siswa</span></div><div class="bar-track"><div class="bar-fill" style="width:100%"></div></div></div>
            <div class="bar-row"><div class="bar-head"><span>Guru / Pendidik</span><span>42 Orang</span></div><div class="bar-track"><div class="bar-fill gold" style="width:45%"></div></div></div>
            <div class="bar-row"><div class="bar-head"><span>Rombongan Belajar</span><span>24 Rombel</span></div><div class="bar-track"><div class="bar-fill green" style="width:35%"></div></div></div>
            <div class="bar-row"><div class="bar-head"><span>Ekstrakurikuler Resmi</span><span>15 Ekskul</span></div><div class="bar-track"><div class="bar-fill red" style="width:28%"></div></div></div>
          </div>
          <div class="card">
            <span class="eyebrow gold">Distribusi 15 Ekstrakurikuler</span>
            <h3>Proporsi 4 Kategori Pembinaan</h3>
            ${EKSKUL_CATEGORIES.map(c => `
              <div class="bar-row">
                <div class="bar-head"><span>${c.icon} ${escapeHtml(c.name)}</span><span>${c.count} / 15 (${Math.round(c.count / 15 * 100)}%)</span></div>
                <div class="bar-track"><div class="bar-fill" style="width:${c.count / 15 * 100}%;background:${c.color}"></div></div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="page-section" id="p-fasilitas">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Sarana Sekolah</span>
            <h2 class="section-title">Fasilitas Pendukung Kegiatan Belajar</h2>
          </div>
          <div class="tabs">
            ${[['all', 'Semua'], ['belajar', 'Ruang Belajar'], ['lab', 'Laboratorium'], ['olahraga', 'Olahraga'], ['pendukung', 'Pendukung']].map(([id, lbl]) => `
              <button type="button" class="tab-btn ${state.fasilitasCat === id ? 'active' : ''}" data-fas-cat="${id}">${lbl}</button>
            `).join('')}
          </div>
          <div class="grid grid-3">
            ${shownFas.map(f => `<div class="card card-hover"><div class="badge badge-brand mb-1">${escapeHtml(f.cat)}</div><h3>${escapeHtml(f.name)}</h3><p class="text-sm text-muted">${escapeHtml(f.desc)}</p></div>`).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- PAGE 4: AKADEMIK ---------- */
  function renderAkademik() {
    const tabData = {
      'fase-e': {
        title: 'Fase E — Kelas X (Fondasi & Eksplorasi)',
        desc: 'Peserta didik mempelajari mata pelajaran umum secara seimbang sambil memetakan minat untuk Fase F dan aktif pada proyek P5.',
        items: ['Pendidikan Agama & Budi Pekerti', 'Pendidikan Pancasila', 'Bahasa Indonesia & Bahasa Inggris', 'Matematika', 'IPA (Fisika, Kimia, Biologi)', 'IPS (Sejarah, Geografi, Ekonomi, Sosiologi)', 'Informatika, PJOK, Seni Budaya & Muatan Lokal']
      },
      'fase-f': {
        title: 'Fase F — Kelas XI & XII (Pendalaman & Arah Karier)',
        desc: 'Peserta didik memfokuskan pilihan mata pelajaran sesuai minat studi lanjut ke perguruan tinggi, vokasi, atau rencana karier.',
        items: ['Kelompok Mata Pelajaran Wajib', 'Pilihan MIPA Terarah (Matematika Lanjut, Fisika, Kimia, Biologi)', 'Pilihan Soshum Terarah (Ekonomi, Geografi, Sosiologi, Sejarah Lanjut)', 'Pilihan Bahasa & Informatika sesuai ketersediaan sekolah', 'Penguatan Proyek P5 & Bimbingan Karier SNBP/SNBT']
      },
      'p5': {
        title: 'Proyek Penguatan Profil Pelajar (P5)',
        desc: 'Pembelajaran kolaboratif lintas mata pelajaran untuk mengasah 6 dimensi karakter utama peserta didik.',
        items: ['Beriman, Bertakwa & Berakhlak Mulia', 'Berkebinekaan Global', 'Bergotong Royong', 'Mandiri', 'Bernalar Kritis', 'Kreatif']
      }
    };
    const active = tabData[state.akadTab] || tabData['fase-e'];

    return `
      ${pageBanner(
        'Akademik',
        'Kurikulum Merdeka, Kalender & Layanan Belajar',
        'Informasi menyeluruh struktur pembelajaran Fase E & Fase F, proyek P5, gambaran kalender akademik 2026/2027, pola harian, serta pendampingan BK.',
        false,
        `<a href="#beranda" data-nav="beranda" class="btn btn-outline-light btn-sm">← Beranda</a>
         <a href="#ekstrakurikuler" data-nav="ekstrakurikuler" class="btn btn-white btn-sm">Lihat 15 Ekskul</a>`
      )}

      <section class="page-section">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Struktur Pembelajaran</span>
            <h2 class="section-title">Rumpun Mata Pelajaran &amp; Proyek Karakter</h2>
          </div>
          <div class="tabs">
            <button type="button" class="tab-btn ${state.akadTab === 'fase-e' ? 'active' : ''}" data-akad-tab="fase-e">Fase E (Kelas X)</button>
            <button type="button" class="tab-btn ${state.akadTab === 'fase-f' ? 'active' : ''}" data-akad-tab="fase-f">Fase F (Kelas XI–XII)</button>
            <button type="button" class="tab-btn ${state.akadTab === 'p5' ? 'active' : ''}" data-akad-tab="p5">Dimensi P5</button>
          </div>
          <div class="card">
            <h3>${escapeHtml(active.title)}</h3>
            <p class="text-muted">${escapeHtml(active.desc)}</p>
            <div class="grid grid-2 mt-2">
              ${active.items.map(i => `<div class="note-box">${escapeHtml(i)}</div>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="page-section section-alt">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Kalender Akademik 2026/2027</span>
            <h2 class="section-title">Tonggak Waktu Utama (Ilustrasi Umum)</h2>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Periode</th><th>Agenda</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td>Juni 2026</td><td>Penutupan pendaftaran SPMB 2026/2027</td><td><span class="badge badge-danger">Selesai / Ditutup</span></td></tr>
                <tr><td>Juli 2026</td><td>Awal Tahun Ajaran 2026/2027 &amp; MPLS</td><td><span class="badge badge-success">Selesai</span></td></tr>
                <tr><td>Agustus – November 2026</td><td>Pembelajaran aktif Semester Gasal &amp; kegiatan 15 Ekskul</td><td><span class="badge badge-success">Selesai</span></td></tr>
                <tr><td><strong>Desember 2026</strong></td><td>Evaluasi &amp; penutupan Semester Gasal 2026/2027</td><td><span class="badge badge-warn">Periode Saat Ini</span></td></tr>
                <tr><td>Januari – Mei 2027</td><td>Semester Genap 2026/2027 &amp; pendampingan studi lanjut</td><td><span class="badge badge-brand">Akan Datang</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="page-section">
        <div class="container split split-eq">
          <div class="card">
            <span class="eyebrow gold">Pola Harian Belajar</span>
            <h3>Ritme Kegiatan Sehari-hari (Contoh)</h3>
            <ul style="display:flex;flex-direction:column;gap:8px;font-size:14.5px;color:var(--text-muted);margin-top:10px">
              <li><strong>Pagi:</strong> Penyambutan 5S, doa bersama, literasi singkat, dan jam pelajaran inti.</li>
              <li><strong>Siang:</strong> Istirahat, ibadah, makan siang, serta lanjutan pembelajaran aktif.</li>
              <li><strong>Sore:</strong> Pembinaan 15 ekstrakurikuler resmi (sekitar 14.30–17.00 sesuai hari jadwal).</li>
            </ul>
            <p class="text-xs text-soft mt-2">Jam bel persis mengikuti ketetapan resmi Waka Kurikulum tiap semester.</p>
          </div>
          <div class="card">
            <span class="eyebrow">Layanan BK &amp; Studi Lanjut</span>
            <h3>Pendampingan SNBP, SNBT &amp; Perencanaan Karier</h3>
            <p class="text-sm text-muted">Guru Bimbingan &amp; Konseling mendampingi peserta didik mengenali gaya belajar, menata pilihan mata pelajaran Fase F, mempersiapkan jalur seleksi perguruan tinggi negeri/swasta, maupun pilihan vokasi dan kewirausahaan secara realistis.</p>
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- PAGE 5: OSIS & MPK ---------- */
  function renderOsisMpk() {
    const aspirations = safeStorage.get('aspirations', []);
    let tabBody = '';
    if (state.osisTab === 'pengurus') {
      tabBody = `
        <div class="grid grid-3">
          ${[
            ['Ketua & Wakil Ketua OSIS', 'Memimpin koordinasi seluruh 10 Sekbid serta menjadi penggerak utama program kesiswaan.'],
            ['Sekretaris & Bendahara OSIS', 'Menata persuratan, notulen rapat, proposal kegiatan, serta laporan keuangan yang transparan.'],
            ['Pimpinan MPK (Ketua, Wakil, Sek., Bend.)', 'Memimpin sidang pleno, pengawasan program OSIS, dan koordinasi 3 Komisi perwakilan kelas.']
          ].map(x => `<div class="card"><div class="badge badge-brand mb-1">Struktur Inti</div><h3>${escapeHtml(x[0])}</h3><p class="text-sm text-muted">${escapeHtml(x[1])}</p></div>`).join('')}
        </div>`;
    } else if (state.osisTab === 'sekbid') {
      tabBody = `
        <div class="grid grid-2">
          ${SEKBID_LIST.map(s => `
            <div class="card card-hover">
              <div class="flex-wrap" style="justify-content:space-between;margin-bottom:6px">
                <span class="badge badge-brand">Sekbid ${escapeHtml(s.num)}</span>
                <span class="text-xs text-soft">${escapeHtml(s.links)}</span>
              </div>
              <h3>${escapeHtml(s.name)}</h3>
              <p class="text-sm text-muted">${escapeHtml(s.desc)}</p>
            </div>
          `).join('')}
        </div>`;
    } else if (state.osisTab === 'komisi') {
      tabBody = `
        <div class="grid grid-3">
          ${KOMISI_MPK.map(k => `<div class="card"><div class="badge badge-warn mb-1">Legislatif Siswa</div><h3>${escapeHtml(k.name)}</h3><p class="text-sm text-muted">${escapeHtml(k.desc)}</p></div>`).join('')}
        </div>`;
    } else {
      tabBody = `
        <div class="grid grid-3">
          ${PEMILOS_STEPS.map(st => `<div class="card"><div class="icon-box">${st.step}</div><h3>${escapeHtml(st.title)}</h3><p class="text-sm text-muted">${escapeHtml(st.desc)}</p></div>`).join('')}
        </div>`;
    }

    return `
      ${pageBanner(
        'OSIS & MPK',
        'Sinergi Kepemimpinan OSIS & Pengawasan MPK',
        'Wadah resmi pembentukan karakter pemimpin pelajar melalui 10 Sekbid OSIS, 3 Komisi MPK, rangkaian PEMILOS 6 tahap, dan kotak aspirasi siswa.',
        false,
        `<a href="#beranda" data-nav="beranda" class="btn btn-outline-light btn-sm">← Beranda</a>
         <a href="#ekstrakurikuler" data-nav="ekstrakurikuler" class="btn btn-white btn-sm">15 Ekskul Terkait</a>`
      )}

      <section class="page-section">
        <div class="container split split-eq">
          <div class="card" style="border-top:5px solid var(--brand)">
            <span class="eyebrow">Eksekutif Pelajar</span>
            <h3>OSIS (Organisasi Siswa Intra Sekolah)</h3>
            <p class="text-sm text-muted">Menjalankan program kerja kesiswaan melalui <strong>10 Seksi Bidang (Sekbid)</strong> yang berkolaborasi erat dengan <strong>15 ekstrakurikuler resmi</strong> sekolah.</p>
          </div>
          <div class="card" style="border-top:5px solid #0f766e">
            <span class="eyebrow" style="background:rgba(15,118,110,0.14);color:#0f766e">Legislatif &amp; Pengawas</span>
            <h3>MPK (Majelis Perwakilan Kelas)</h3>
            <p class="text-sm text-muted">Menyalurkan suara seluruh <strong>24 rombongan belajar</strong>, mengawasi jalannya program OSIS, serta menumbuhkan budaya transparansi melalui <strong>3 Komisi</strong>.</p>
          </div>
        </div>
      </section>

      <section class="page-section section-alt">
        <div class="container">
          <div class="tabs">
            <button type="button" class="tab-btn ${state.osisTab === 'sekbid' ? 'active' : ''}" data-osis-tab="sekbid">10 Sekbid OSIS</button>
            <button type="button" class="tab-btn ${state.osisTab === 'komisi' ? 'active' : ''}" data-osis-tab="komisi">3 Komisi MPK</button>
            <button type="button" class="tab-btn ${state.osisTab === 'pengurus' ? 'active' : ''}" data-osis-tab="pengurus">Pengurus Inti</button>
            <button type="button" class="tab-btn ${state.osisTab === 'pemilos' ? 'active' : ''}" data-osis-tab="pemilos">Alur PEMILOS (6 Tahap)</button>
          </div>
          ${tabBody}
        </div>
      </section>

      <section class="page-section">
        <div class="container split">
          <div class="card">
            <span class="eyebrow gold">Interaktif • Lokal Browser</span>
            <h3>Kotak Aspirasi Siswa</h3>
            <p class="text-sm text-muted">Sampaikan ide kegiatan, saran fasilitas, atau masukan positif. Karena situs ini statis, aspirasi disimpan sementara di browser perangkat ini.</p>
            <form id="aspirasiForm" class="mt-2">
              <div class="form-row form-row-2">
                <div class="form-group">
                  <label class="form-label" for="aspKategori">Kategori</label>
                  <select id="aspKategori" class="select">
                    <option value="Kegiatan & Ekskul">Kegiatan &amp; Ekskul</option>
                    <option value="Fasilitas & Kebersihan">Fasilitas &amp; Kebersihan</option>
                    <option value="Akademik & Literasi">Akademik &amp; Literasi</option>
                    <option value="Saran Umum">Saran Umum</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="aspNama">Nama / Kelas (Opsional)</label>
                  <input type="text" id="aspNama" class="input" placeholder="Boleh dikosongkan (anonim)" />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label" for="aspIsi">Isi Aspirasi <span style="color:var(--danger)">*</span></label>
                <textarea id="aspIsi" class="textarea" required placeholder="Tulis masukan yang sopan dan membangun..."></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Kirim Aspirasi (Lokal)</button>
            </form>
          </div>
          <div class="card">
            <div class="toolbar" style="margin-bottom:12px">
              <h3 style="margin:0">Catatan Aspirasi Tersimpan (${aspirations.length})</h3>
              ${aspirations.length ? `<button type="button" class="btn btn-sm btn-outline" id="clearAspBtn">Bersihkan</button>` : ''}
            </div>
            ${aspirations.length === 0
              ? `<div class="empty-state">Belum ada aspirasi tersimpan di browser ini.</div>`
              : `<div style="display:flex;flex-direction:column;gap:10px;max-height:360px;overflow-y:auto">
                  ${aspirations.slice().reverse().map(a => `
                    <div class="note-box">
                      <div class="flex-wrap" style="justify-content:space-between;margin-bottom:4px">
                        <strong>${escapeHtml(a.cat)}</strong>
                        <span class="text-xs text-soft">${escapeHtml(a.date)}</span>
                      </div>
                      <p class="text-sm" style="margin-bottom:4px">${escapeHtml(a.text)}</p>
                      <span class="text-xs text-soft">Oleh: ${escapeHtml(a.name || 'Anonim')}</span>
                    </div>
                  `).join('')}
                </div>`
            }
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- PAGE 6: EKSTRAKURIKULER (EXACT 15) ---------- */
  function renderEkskulMiniCard(e) {
    const cat = EKSKUL_CATEGORIES.find(c => c.id === e.cat);
    const saved = safeStorage.get('my_ekskul', []);
    const isSaved = saved.includes(e.id);
    return `
      <article class="card card-hover" style="display:flex;flex-direction:column;gap:10px;border-top:4px solid ${cat.color}">
        <div class="flex-wrap" style="justify-content:space-between">
          <span class="badge" style="background:${cat.color}18;color:${cat.color}">${cat.icon} ${escapeHtml(cat.short)}</span>
          ${isSaved ? `<span class="badge badge-success">✓ Minat Saya</span>` : ''}
        </div>
        <h3 style="margin-bottom:0">${escapeHtml(e.name)}</h3>
        <p class="text-sm text-muted" style="flex:1">${escapeHtml(e.focus)}</p>
        <div class="text-xs text-soft">📅 ${escapeHtml(e.day)} • ${escapeHtml(e.time)}</div>
        <div class="flex-wrap" style="margin-top:4px">
          <button type="button" class="btn btn-sm btn-primary" data-open-ekskul="${e.id}">Lihat Detail</button>
          <button type="button" class="btn btn-sm btn-outline" data-toggle-ekskul="${e.id}">${isSaved ? 'Hapus Minat' : '+ Pilih Minat'}</button>
        </div>
      </article>`;
  }

  function findScheduleConflicts(selectedIds) {
    const items = EKSKUL_LIST.filter(e => selectedIds.includes(e.id));
    const daysMap = {};
    items.forEach(item => {
      item.day.split('&').map(s => s.trim()).forEach(d => {
        if (!daysMap[d]) daysMap[d] = [];
        daysMap[d].push(item.name);
      });
    });
    return Object.entries(daysMap).filter(([, names]) => names.length > 1);
  }

  function renderEkstrakurikuler() {
    const q = state.ekskulQuery.trim().toLowerCase();
    const filtered = EKSKUL_LIST.filter(e => {
      const catOk = state.ekskulCat === 'all' || e.cat === state.ekskulCat;
      const catObj = EKSKUL_CATEGORIES.find(c => c.id === e.cat);
      const qOk = !q || e.name.toLowerCase().includes(q) || e.focus.toLowerCase().includes(q) || e.day.toLowerCase().includes(q) || catObj.name.toLowerCase().includes(q);
      return catOk && qOk;
    });
    const myIds = safeStorage.get('my_ekskul', []);
    const myItems = EKSKUL_LIST.filter(e => myIds.includes(e.id));
    const conflicts = findScheduleConflicts(myIds);

    let mainListing = '';
    if (filtered.length === 0) {
      mainListing = `<div class="empty-state">Tidak ada ekstrakurikuler yang cocok dengan pencarian "<strong>${escapeHtml(state.ekskulQuery)}</strong>".</div>`;
    } else if (state.ekskulView === 'table') {
      mainListing = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>No</th><th>Nama Ekstrakurikuler</th><th>Kategori</th><th>Hari &amp; Jam (Contoh)</th><th>Lokasi</th><th>Aksi</th></tr></thead>
            <tbody>
              ${filtered.map((e, i) => {
                const c = EKSKUL_CATEGORIES.find(x => x.id === e.cat);
                return `<tr>
                  <td>${i + 1}</td>
                  <td><strong>${escapeHtml(e.name)}</strong></td>
                  <td>${c.icon} ${escapeHtml(c.short)}</td>
                  <td>${escapeHtml(e.day)}, ${escapeHtml(e.time)}</td>
                  <td>${escapeHtml(e.place)}</td>
                  <td><button type="button" class="btn btn-sm btn-primary" data-open-ekskul="${e.id}">Detail</button></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>`;
    } else if (state.ekskulView === 'grid') {
      mainListing = `<div class="grid grid-3">${filtered.map(renderEkskulMiniCard).join('')}</div>`;
    } else {
      mainListing = EKSKUL_CATEGORIES
        .filter(c => state.ekskulCat === 'all' || c.id === state.ekskulCat)
        .map(c => {
          const group = filtered.filter(e => e.cat === c.id);
          if (!group.length) return '';
          return `
            <div class="mb-3">
              <div class="flex-wrap mb-2">
                <h2 style="margin:0;font-size:1.35rem">${c.icon} ${escapeHtml(c.name)}</h2>
                <span class="badge" style="background:${c.color}18;color:${c.color}">${group.length} Ekskul</span>
              </div>
              <p class="text-sm text-muted mb-2">${escapeHtml(c.desc)}</p>
              <div class="grid grid-3">${group.map(renderEkskulMiniCard).join('')}</div>
            </div>`;
        }).join('');
    }

    return `
      ${pageBanner(
        'Ekstrakurikuler (15 Resmi)',
        'Tepat 15 Ekstrakurikuler Resmi SMA Negeri Pakusari',
        'Terbagi rapi dalam 4 kategori: Kepemimpinan & Kepedulian (3), Olahraga (6), Seni (3), serta Akademik, Bahasa, dan Media (3).',
        false,
        `<a href="#beranda" data-nav="beranda" class="btn btn-outline-light btn-sm">← Beranda</a>
         <a href="#osis-mpk" data-nav="osis-mpk" class="btn btn-white btn-sm">Lihat OSIS &amp; MPK</a>`
      )}

      <section class="page-section">
        <div class="container">
          <!-- 5 Interactive Stat Cards -->
          <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));margin-bottom:24px">
            <button type="button" class="stat-card interactive ${state.ekskulCat === 'all' ? 'active' : ''}" data-ekskul-cat="all">
              <div class="stat-num">15</div><div class="stat-label">Semua Ekskul</div>
            </button>
            ${EKSKUL_CATEGORIES.map(c => `
              <button type="button" class="stat-card interactive ${state.ekskulCat === c.id ? 'active' : ''}" data-ekskul-cat="${c.id}">
                <div class="stat-num" style="color:${c.color}">${c.count}</div><div class="stat-label">${c.icon} ${escapeHtml(c.short)}</div>
              </button>
            `).join('')}
          </div>

          <!-- Search & View Mode Toolbar -->
          <div class="toolbar">
            <div class="search-wrap">
              <label for="ekskulSearch" class="sr-only">Cari ekstrakurikuler</label>
              <input type="search" id="ekskulSearch" class="search-input" placeholder="Cari ekskul (mis. Futsal, KIR, Tari)..." value="${escapeHtml(state.ekskulQuery)}" />
            </div>
            <div class="flex-wrap">
              <button type="button" class="btn btn-sm ${state.ekskulView === 'grouped' ? 'btn-primary' : 'btn-outline'}" data-ekskul-view="grouped">Per Kategori</button>
              <button type="button" class="btn btn-sm ${state.ekskulView === 'grid' ? 'btn-primary' : 'btn-outline'}" data-ekskul-view="grid">Grid</button>
              <button type="button" class="btn btn-sm ${state.ekskulView === 'table' ? 'btn-primary' : 'btn-outline'}" data-ekskul-view="table">Tabel Jadwal</button>
            </div>
          </div>

          ${mainListing}

          <!-- My Selected Extracurriculars Panel -->
          <div class="card mt-4" style="border-top:4px solid var(--accent)">
            <div class="toolbar" style="margin-bottom:10px">
              <h3 style="margin:0">⭐ Ekskul Minat Saya (${myItems.length})</h3>
              ${myItems.length ? `<button type="button" class="btn btn-sm btn-outline" id="clearMyEkskulBtn">Kosongkan Pilihan</button>` : ''}
            </div>
            <p class="text-sm text-muted">Pilih hingga beberapa ekskul untuk mengecek kemungkinan bentrok hari latihan (tersimpan lokal di browser ini; pendaftaran resmi dilakukan melalui pembina/OSIS di sekolah).</p>
            ${myItems.length === 0
              ? `<div class="note-box mt-2">Belum ada ekskul dipilih. Klik tombol <strong>+ Pilih Minat</strong> pada kartu mana saja di atas.</div>`
              : `<div class="pill-list mt-2">
                  ${myItems.map(i => `<span class="badge badge-brand">${escapeHtml(i.name)} (${escapeHtml(i.day)})</span>`).join('')}
                </div>
                ${conflicts.length
                  ? `<div class="note-box warn mt-2"><strong>Potensi Bentrok Hari Latihan:</strong> ${conflicts.map(([d, names]) => `${escapeHtml(d)}: ${escapeHtml(names.join(' & '))}`).join(' • ')}. Silakan konsultasikan dengan pembina ekskul.</div>`
                  : `<div class="note-box success mt-2">Bagus! Tidak ada bentrok hari latihan di antara pilihanmu saat ini.</div>`
                }`
            }
          </div>
          <p class="text-xs text-soft mt-2">Catatan: Jadwal hari, jam, dan lokasi latihan merupakan contoh ilustratif — dapat disesuaikan dengan SK pembina ekstrakurikuler terbaru.</p>
        </div>
      </section>
    `;
  }

  /* ---------- PAGE 7: BERITA ---------- */
  function renderNewsCard(n) {
    return `
      <article class="card card-flush card-hover" style="display:flex;flex-direction:column">
        <div class="illus-box">${getSceneSvg(n.scene)}</div>
        <div class="card-body" style="flex:1;display:flex;flex-direction:column;gap:8px">
          <div class="flex-wrap" style="justify-content:space-between">
            <span class="badge ${n.category === 'Pengumuman' ? 'badge-danger' : 'badge-brand'}">${escapeHtml(n.category)}</span>
            <span class="text-xs text-soft">${escapeHtml(n.date)}</span>
          </div>
          <h3 style="font-size:1.05rem;margin-bottom:0">${escapeHtml(n.title)}</h3>
          <p class="text-sm text-muted" style="flex:1">${escapeHtml(n.excerpt)}</p>
          <button type="button" class="btn btn-sm btn-outline" data-open-news="${n.id}" style="align-self:flex-start">Baca Selengkapnya →</button>
        </div>
      </article>`;
  }

  function renderBerita() {
    const q = state.newsQuery.trim().toLowerCase();
    const cats = ['all', 'Pengumuman', 'Akademik', 'Kesiswaan', 'OSIS & MPK', 'Seni & Budaya'];
    const filtered = NEWS_ITEMS.filter(n => {
      const cOk = state.newsCat === 'all' || n.category === state.newsCat;
      const qOk = !q || n.title.toLowerCase().includes(q) || n.excerpt.toLowerCase().includes(q);
      return cOk && qOk;
    });
    const feat = NEWS_ITEMS[0];

    return `
      ${pageBanner(
        'Berita & Pengumuman',
        'Kabar, Agenda & Pengumuman Resmi',
        'Ikuti perkembangan terbaru sekolah termasuk pengumuman penutupan SPMB 2026/2027 sejak Juni 2026 serta rangkuman aktivitas kesiswaan.',
        false,
        `<a href="#beranda" data-nav="beranda" class="btn btn-outline-light btn-sm">← Beranda</a>`
      )}

      <section class="page-section">
        <div class="container">
          <!-- Featured Story -->
          <div class="card card-flush mb-3">
            <div class="split" style="gap:0;align-items:stretch">
              <div class="illus-box" style="aspect-ratio:auto;min-height:220px">${getSceneSvg(feat.scene)}</div>
              <div class="card-body" style="padding:26px">
                <span class="badge badge-danger mb-1">Pengumuman Utama • ${escapeHtml(feat.date)}</span>
                <h2>${escapeHtml(feat.title)}</h2>
                <p class="text-muted">${escapeHtml(feat.excerpt)}</p>
                <button type="button" class="btn btn-primary btn-sm" data-open-news="${feat.id}">Baca Pengumuman Lengkap</button>
              </div>
            </div>
          </div>

          <div class="toolbar">
            <div class="tabs" style="margin-bottom:0">
              ${cats.map(c => `<button type="button" class="tab-btn ${state.newsCat === c ? 'active' : ''}" data-news-cat="${escapeHtml(c)}">${c === 'all' ? 'Semua' : escapeHtml(c)}</button>`).join('')}
            </div>
            <div class="search-wrap" style="max-width:300px">
              <input type="search" id="newsSearch" class="search-input" placeholder="Cari berita..." value="${escapeHtml(state.newsQuery)}" />
            </div>
          </div>

          <div class="grid grid-3 mt-2">
            ${filtered.length ? filtered.map(renderNewsCard).join('') : `<div class="empty-state">Berita tidak ditemukan.</div>`}
          </div>
          <p class="text-xs text-soft mt-3">Catatan: Sebagian berita kegiatan bertanda contoh editorial agar memudahkan admin sekolah menggantinya dengan rilis pers resmi.</p>
        </div>
      </section>
    `;
  }

  /* ---------- PAGE 8: SPMB (CLOSED JUNE 2026) ---------- */
  function renderSpmb() {
    const checked = safeStorage.get('spmb_checklist', {});
    const doneCount = SPMB_CHECKLIST.filter(i => checked[i.id]).length;
    const pct = Math.round((doneCount / SPMB_CHECKLIST.length) * 100);
    const reminders = safeStorage.get('spmb_reminder', null);

    return `
      ${pageBanner(
        'Status SPMB 2026/2027',
        'SPMB Ditutup Sejak Bulan Juni 2026',
        'Seluruh jalur pendaftaran Sistem Penerimaan Murid Baru (SPMB) Tahun Ajaran 2026/2027 telah ditutup dan akan dibuka kembali saat periode pendaftaran berikutnya dimulai.',
        true,
        `<button type="button" class="btn btn-danger-locked" style="background:#fff;color:#991b1b;border:none" disabled aria-disabled="true">🔒 Formulir Pendaftaran Terkunci</button>
         <a href="#beranda" data-nav="beranda" class="btn btn-outline-light">← Kembali ke Beranda</a>`
      )}

      <section class="page-section">
        <div class="container">
          ${renderSpmbAlertBox(false)}

          <div class="grid grid-4 mt-3">
            ${[
              ['Jalur Domisili / Zonasi', 'Berdasarkan kedekatan tempat tinggal sesuai ketentuan resmi dinas pendidikan.'],
              ['Jalur Afirmasi', 'Dikhususkan bagi calon peserta didik dari keluarga kurang mampu/disabilitas terverifikasi.'],
              ['Jalur Prestasi', 'Mempertimbangkan nilai rapor dan/atau prestasi akademik maupun non-akademik.'],
              ['Jalur Mutasi / Perpindahan', 'Mengakomodasi perpindahan tugas orang tua/wali sesuai bukti resmi.']
            ].map(j => `<div class="card"><span class="badge badge-danger mb-1">Tutup</span><h3>${escapeHtml(j[0])}</h3><p class="text-sm text-muted">${escapeHtml(j[1])}</p></div>`).join('')}
          </div>
          <p class="text-xs text-soft mt-2">Catatan: Ketentuan kuota, jadwal, dan syarat sah SPMB mengacu pada petunjuk teknis resmi Dinas Pendidikan Provinsi Jawa Timur untuk periode berjalan.</p>
        </div>
      </section>

      <section class="page-section section-alt">
        <div class="container split">
          <div class="card">
            <span class="eyebrow">Checklist Persiapan Lokal</span>
            <h3>Persiapan Dokumen untuk Periode Berikutnya</h3>
            <p class="text-sm text-muted">Centang dokumen yang sudah kamu siapkan. Progres tersimpan otomatis di browser ini.</p>
            <div class="bar-row mt-2">
              <div class="bar-head"><span>Progres Kesiapan</span><span>${doneCount} / ${SPMB_CHECKLIST.length} (${pct}%)</span></div>
              <div class="bar-track"><div class="bar-fill green" style="width:${pct}%"></div></div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">
              ${SPMB_CHECKLIST.map(item => `
                <label class="check-item ${checked[item.id] ? 'done' : ''}">
                  <input type="checkbox" data-spmb-check="${item.id}" ${checked[item.id] ? 'checked' : ''} />
                  <span class="text-sm">${escapeHtml(item.label)}</span>
                </label>
              `).join('')}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:18px">
            <div class="card">
              <span class="eyebrow gold">Siklus Tahunan</span>
              <h3>Gambaran Alur Waktu SPMB</h3>
              <div class="timeline mt-2">
                <div class="timeline-item"><span class="timeline-dot gold"></span><strong>Maret – Mei</strong><p class="text-xs text-muted">Persiapan dokumen &amp; menanti publikasi juknis resmi.</p></div>
                <div class="timeline-item"><span class="timeline-dot danger"></span><strong>Juni 2026 (DITUTUP)</strong><p class="text-xs text-muted">Pendaftaran SPMB 2026/2027 telah ditutup sejak bulan Juni 2026.</p></div>
                <div class="timeline-item"><span class="timeline-dot"></span><strong>Periode Berikutnya</strong><p class="text-xs text-muted">Pendaftaran dibuka kembali mengikuti jadwal resmi tahun ajaran baru.</p></div>
              </div>
            </div>

            <div class="card">
              <span class="eyebrow">Catatan Pengingat Browser</span>
              <h3>Simpan Pengingat Pribadi (Offline)</h3>
              <p class="text-xs text-muted">Tidak mengirim data ke server — hanya disimpan di perangkat ini agar kamu ingat mengecek pengumuman lagi.</p>
              <form id="reminderForm" class="mt-2">
                <div class="form-group">
                  <label class="form-label" for="remNote">Catatan / Bulan Cek Ulang</label>
                  <input type="text" id="remNote" class="input" placeholder="Mis. Cek web lagi Mei 2027" value="${escapeHtml(reminders ? reminders.note : '')}" required />
                </div>
                <button type="submit" class="btn btn-primary btn-sm">Simpan Pengingat Lokal</button>
              </form>
              ${reminders ? `<div class="note-box success mt-2 text-xs">Pengingat aktif di browser ini: <strong>${escapeHtml(reminders.note)}</strong> (disimpan ${escapeHtml(reminders.savedAt)})</div>` : ''}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- PAGE 9: KONTAK ---------- */
  function renderKontak() {
    const messages = safeStorage.get('contact_msgs', []);
    return `
      ${pageBanner(
        'Kontak & Lokasi',
        'Hubungi Layanan Informasi SMA Negeri Pakusari',
        'Alamat resmi, peta skematis lokasi di Jl. PB. Sudirman No. 120 Pakusari, direktori unit layanan, serta formulir pesan simulasi lokal.',
        false,
        `<a href="#beranda" data-nav="beranda" class="btn btn-outline-light btn-sm">← Beranda</a>`
      )}

      <section class="page-section">
        <div class="container split">
          <div>
            <div class="grid grid-2 mb-3">
              <div class="card"><div class="icon-box">📍</div><h3>Alamat Kampus</h3><p class="text-sm text-muted">${escapeHtml(SCHOOL.address)}</p></div>
              <div class="card"><div class="icon-box gold">☎</div><h3>Telepon &amp; Email</h3><p class="text-sm text-muted">Telp: ${escapeHtml(SCHOOL.phone)}<br/>Email: ${escapeHtml(SCHOOL.email)}<br/>Web: ${escapeHtml(SCHOOL.website)}</p></div>
            </div>

            <!-- Schematic Map SVG -->
            <div class="card card-flush">
              <div style="padding:14px 18px;border-bottom:1px solid var(--border)"><strong>Peta Skematis Akses Kampus</strong></div>
              <svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Peta skematis lokasi SMA Negeri Pakusari di Jl. PB. Sudirman No. 120 Pakusari Jember" style="width:100%;height:auto;background:#e2e8f0">
                <rect width="640" height="300" fill="#dbeafe"/>
                <path d="M0 168 L640 128" stroke="#334155" stroke-width="26"/>
                <path d="M0 168 L640 128" stroke="#fde047" stroke-width="2.5" stroke-dasharray="14 10"/>
                <path d="M312 0 L348 300" stroke="#94a3b8" stroke-width="14"/>
                <rect x="210" y="64" width="212" height="58" rx="12" fill="#16489c" stroke="#fff" stroke-width="3"/>
                <text x="316" y="88" font-family="Arial,sans-serif" font-size="13" font-weight="800" text-anchor="middle" fill="#fde047">📍 SMA NEGERI PAKUSARI</text>
                <text x="316" y="108" font-family="Arial,sans-serif" font-size="11" text-anchor="middle" fill="#fff">Jl. PB. Sudirman No. 120, Sumber Suko</text>
                <text x="110" y="200" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#1e293b">← Arah Kota Jember</text>
                <text x="480" y="168" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#1e293b">Arah Banyuwangi →</text>
                <text x="366" y="268" font-family="Arial,sans-serif" font-size="11" font-weight="600" fill="#475569">Kec. Pakusari • 68181</text>
              </svg>
            </div>

            <div class="card mt-3">
              <h3>Direktori Unit Layanan</h3>
              <ul class="text-sm text-muted" style="display:flex;flex-direction:column;gap:8px;padding-left:1.1em;margin-top:8px">
                <li><strong>Tata Usaha:</strong> Persuratan, data siswa, arsip &amp; legalisir.</li>
                <li><strong>Kesiswaan / OSIS–MPK:</strong> Informasi 15 ekstrakurikuler &amp; kegiatan siswa.</li>
                <li><strong>Panitia SPMB:</strong> <span class="badge badge-danger">🔒 Ditutup sejak Juni 2026</span></li>
              </ul>
            </div>
          </div>

          <div class="card">
            <span class="eyebrow">Formulir Pesan</span>
            <h3>Kirim Pesan (Simulasi Lokal)</h3>
            <div class="note-box warn text-xs mb-2">Catatan privasi &amp; teknis: Situs statis ini tidak memiliki server email. Hindari memasukkan data sensitif/pribadi. Pesan disimpan sementara di browser perangkat ini sebagai demonstrasi.</div>
            <form id="contactForm">
              <div class="form-group">
                <label class="form-label" for="ctName">Nama Pengirim <span style="color:var(--danger)">*</span></label>
                <input type="text" id="ctName" class="input" required placeholder="Nama lengkap atau panggilan" />
              </div>
              <div class="form-group">
                <label class="form-label" for="ctTopic">Topik Keperluan</label>
                <select id="ctTopic" class="select">
                  <option value="Informasi Umum Sekolah">Informasi Umum Sekolah</option>
                  <option value="Ekstrakurikuler & OSIS/MPK">Ekstrakurikuler &amp; OSIS/MPK</option>
                  <option value="Status SPMB (Tutup Juni 2026)">Status SPMB (Tutup Juni 2026)</option>
                  <option value="Administrasi / Kunjungan">Administrasi / Kunjungan</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="ctMsg">Pesan <span style="color:var(--danger)">*</span></label>
                <textarea id="ctMsg" class="textarea" required placeholder="Tuliskan pertanyaan atau pesan Anda..."></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-block">Simpan Pesan (Demo Lokal)</button>
            </form>
            ${messages.length ? `<div class="note-box success mt-2 text-xs">Tersimpan ${messages.length} pesan demo di browser lokal ini.</div>` : ''}
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- Routing ---------- */
  const PAGE_RENDERERS = {
    'beranda': renderBeranda,
    'sejarah': renderSejarah,
    'profil': renderProfil,
    'akademik': renderAkademik,
    'osis-mpk': renderOsisMpk,
    'ekstrakurikuler': renderEkstrakurikuler,
    'berita': renderBerita,
    'spmb': renderSpmb,
    'kontak': renderKontak
  };

  function getPageFromHash() {
    const raw = (window.location.hash || '#beranda').replace(/^#/, '').split('?')[0].toLowerCase();
    return PAGE_RENDERERS[raw] ? raw : 'beranda';
  }

  function renderApp(scrollTop = false) {
    const page = state.page;
    const app = document.getElementById('app');
    if (!app) return;
    app.innerHTML = PAGE_RENDERERS[page]();
    refreshAllLogos();

    // Sync nav active state
    document.querySelectorAll('[data-nav]').forEach(el => {
      const target = el.getAttribute('data-nav');
      el.classList.toggle('active', target === page);
    });

    // Update tab title
    const navMeta = NAV_ITEMS.find(n => n.id === page);
    document.title = page === 'beranda'
      ? 'SMA Negeri Pakusari (SMAN Pakusari) — Kab. Jember, Jawa Timur'
      : `${navMeta ? navMeta.label : page} — SMA Negeri Pakusari`;

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function navigateTo(page) {
    const target = PAGE_RENDERERS[page] ? page : 'beranda';
    state.page = target;
    if (window.location.hash !== '#' + target) {
      window.location.hash = '#' + target;
    } else {
      renderApp(true);
    }
    closeDrawer();
  }

  /* ---------- Drawer Controls ---------- */
  function buildDrawerMenu() {
    const list = document.getElementById('drawerNavList');
    if (!list) return;
    list.innerHTML = NAV_ITEMS.map(item => `
      <a href="#${item.id}" class="drawer-link" data-nav="${item.id}" style="${item.isDanger ? 'background:var(--danger-bg);color:var(--danger);border:1px solid var(--danger-border)' : ''}">
        <span class="drawer-link-left"><span>${item.icon}</span><span>${escapeHtml(item.label)}</span></span>
        ${item.badge ? `<span class="nav-count">${escapeHtml(item.badge)}</span>` : '<span>›</span>'}
      </a>
    `).join('');
  }

  function openDrawer() {
    document.getElementById('mobileDrawer').classList.add('open');
    document.getElementById('drawerBackdrop').classList.add('open');
    document.getElementById('mobileDrawer').setAttribute('aria-hidden', 'false');
    document.getElementById('openDrawerBtn').setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    document.getElementById('mobileDrawer').classList.remove('open');
    document.getElementById('drawerBackdrop').classList.remove('open');
    document.getElementById('mobileDrawer').setAttribute('aria-hidden', 'true');
    document.getElementById('openDrawerBtn').setAttribute('aria-expanded', 'false');
  }

  /* ---------- Modal Helper ---------- */
  function openModal(title, bodyHtml, footHtml = '', wide = false) {
    const bd = document.getElementById('modalBackdrop');
    const dlg = document.getElementById('modalDialog');
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    document.getElementById('modalFoot').innerHTML = footHtml || `<button type="button" class="btn btn-sm btn-outline" data-close-modal>Tutup</button>`;
    dlg.classList.toggle('wide', wide);
    bd.classList.add('open');
    bd.setAttribute('aria-hidden', 'false');
  }
  function closeModal() {
    const bd = document.getElementById('modalBackdrop');
    bd.classList.remove('open');
    bd.setAttribute('aria-hidden', 'true');
  }

  function openEkskulModal(id) {
    const e = EKSKUL_LIST.find(x => x.id === id);
    if (!e) return;
    const cat = EKSKUL_CATEGORIES.find(c => c.id === e.cat);
    const saved = safeStorage.get('my_ekskul', []).includes(e.id);
    const body = `
      <span class="badge mb-1" style="background:${cat.color}18;color:${cat.color}">${cat.icon} ${escapeHtml(cat.name)}</span>
      <p class="mt-1">${escapeHtml(e.focus)}</p>
      <div class="grid grid-2 mt-2">
        <div class="note-box"><strong>Jadwal (Contoh):</strong><br/>${escapeHtml(e.day)}, ${escapeHtml(e.time)}</div>
        <div class="note-box"><strong>Lokasi:</strong><br/>${escapeHtml(e.place)}</div>
      </div>
      <div class="mt-2">
        <strong class="text-sm">Keterampilan Utama:</strong>
        <div class="pill-list mt-1">${e.skills.map(s => `<span class="badge badge-brand">${escapeHtml(s)}</span>`).join('')}</div>
      </div>
      <p class="text-xs text-soft mt-2">Catatan: Jadwal latihan merupakan ilustrasi umum — konfirmasi jadwal aktif melalui pembina atau OSIS/MPK.</p>
    `;
    const foot = `
      <button type="button" class="btn btn-sm btn-primary" data-toggle-ekskul-modal="${e.id}">${saved ? 'Hapus dari Minat Saya' : '+ Tambahkan ke Minat Saya'}</button>
      <button type="button" class="btn btn-sm btn-outline" data-close-modal>Tutup</button>
    `;
    openModal(e.name, body, foot);
  }

  function openNewsModal(id) {
    const n = NEWS_ITEMS.find(x => x.id === id);
    if (!n) return;
    const body = `
      <div class="illus-box mb-2" style="border-radius:12px">${getSceneSvg(n.scene)}</div>
      <div class="flex-wrap mb-2">
        <span class="badge ${n.category === 'Pengumuman' ? 'badge-danger' : 'badge-brand'}">${escapeHtml(n.category)}</span>
        <span class="text-sm text-soft">${escapeHtml(n.date)}</span>
      </div>
      ${n.content.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
    `;
    const foot = `
      <button type="button" class="btn btn-sm btn-outline" id="copyNewsLinkBtn">Salin Tautan Halaman</button>
      <button type="button" class="btn btn-sm btn-primary" data-close-modal>Tutup</button>
    `;
    openModal(n.title, body, foot, true);
  }

  function openGalleryModal(id) {
    const idx = GALLERY_ITEMS.findIndex(g => g.id === id);
    if (idx < 0) return;
    const item = GALLERY_ITEMS[idx];
    const prevId = GALLERY_ITEMS[(idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length].id;
    const nextId = GALLERY_ITEMS[(idx + 1) % GALLERY_ITEMS.length].id;
    const body = `
      <div class="illus-box" style="border-radius:12px">${getGalleryVisual(item)}</div>
      <p class="text-sm text-muted mt-2">${escapeHtml(item.cat)} • ${escapeHtml(item.note)}</p>
      <div class="mt-2" style="padding-top:10px;border-top:1px solid var(--border)">
        <label class="form-label" for="galleryUploadInput">Ganti dengan Foto Asli Sekolah (Tersimpan Lokal)</label>
        <input type="file" id="galleryUploadInput" data-gallery-id="${item.id}" accept="image/*" class="input" style="padding:8px;min-height:42px;font-size:13px" />
      </div>
    `;
    const foot = `
      <button type="button" class="btn btn-sm btn-outline" data-open-gallery="${prevId}">← Sebelumnya</button>
      <button type="button" class="btn btn-sm btn-outline" data-open-gallery="${nextId}">Berikutnya →</button>
      <button type="button" class="btn btn-sm btn-outline" data-reset-gallery="${item.id}">Reset Ilustrasi</button>
      <button type="button" class="btn btn-sm btn-primary" data-close-modal>Tutup</button>
    `;
    openModal(item.title, body, foot, true);
  }

  /* ---------- Image Compression Helper ---------- */
  function compressImage(file, maxDim, callback) {
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const isPng = file.type === 'image/png';
        callback(canvas.toDataURL(isPng ? 'image/png' : 'image/jpeg', 0.86));
      };
      img.onerror = function () { showToast('Format gambar tidak dapat dibaca.'); };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  /* ---------- Theme & Customizer ---------- */
  function applyPreferences() {
    const accent = safeStorage.get('accent', 'blue');
    const theme = safeStorage.get('theme', 'light');
    const textScale = safeStorage.get('text_scale', 'normal');
    document.documentElement.setAttribute('data-accent', accent);
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-text', textScale);
    document.querySelectorAll('[data-set-accent]').forEach(s => {
      s.classList.toggle('active', s.getAttribute('data-set-accent') === accent);
    });
    const tBtn = document.getElementById('themeToggleBtn');
    if (tBtn) tBtn.textContent = theme === 'dark' ? '☀️ Mode Terang' : '🌙 Mode Gelap';
    const txBtn = document.getElementById('textSizeBtn');
    if (txBtn) txBtn.textContent = textScale === 'large' ? 'Aa Teks Besar' : 'Aa Teks Normal';
  }

  /* ---------- Delegated Event Listeners ---------- */
  function bindEvents() {
    window.addEventListener('hashchange', () => {
      state.page = getPageFromHash();
      renderApp(true);
    });

    document.getElementById('openDrawerBtn').addEventListener('click', openDrawer);
    document.getElementById('mbnMenuBtn').addEventListener('click', openDrawer);
    document.getElementById('closeDrawerBtn').addEventListener('click', closeDrawer);
    document.getElementById('drawerBackdrop').addEventListener('click', closeDrawer);

    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
    document.getElementById('modalBackdrop').addEventListener('click', e => {
      if (e.target.id === 'modalBackdrop') closeModal();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeModal();
        closeDrawer();
        document.getElementById('customizerPanel').classList.remove('open');
      }
    });

    // Customizer
    document.getElementById('customizerToggle').addEventListener('click', () => {
      const p = document.getElementById('customizerPanel');
      const open = p.classList.toggle('open');
      document.getElementById('customizerToggle').setAttribute('aria-expanded', String(open));
    });
    document.getElementById('customizerClose').addEventListener('click', () => {
      document.getElementById('customizerPanel').classList.remove('open');
    });
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      const next = safeStorage.get('theme', 'light') === 'dark' ? 'light' : 'dark';
      safeStorage.set('theme', next);
      applyPreferences();
    });
    document.getElementById('textSizeBtn').addEventListener('click', () => {
      const next = safeStorage.get('text_scale', 'normal') === 'large' ? 'normal' : 'large';
      safeStorage.set('text_scale', next);
      applyPreferences();
    });
    document.getElementById('logoUploadInput').addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      compressImage(file, 360, dataUrl => {
        safeStorage.set('custom_logo', dataUrl);
        refreshAllLogos();
        showToast('Logo berhasil diperbarui sementara di browser ini.');
      });
    });
    document.getElementById('resetLogoBtn').addEventListener('click', () => {
      safeStorage.remove('custom_logo');
      document.getElementById('logoUploadInput').value = '';
      refreshAllLogos();
      showToast('Logo resmi SMAN Pakusari dikembalikan.');
    });

    // Global delegated clicks
    document.addEventListener('click', e => {
      const nav = e.target.closest('[data-nav]');
      if (nav) {
        e.preventDefault();
        navigateTo(nav.getAttribute('data-nav'));
        return;
      }

      const accentBtn = e.target.closest('[data-set-accent]');
      if (accentBtn) {
        safeStorage.set('accent', accentBtn.getAttribute('data-set-accent'));
        applyPreferences();
        return;
      }

      if (e.target.closest('[data-close-modal]')) { closeModal(); return; }

      const scrollBtn = e.target.closest('[data-scroll-to]');
      if (scrollBtn) {
        const el = document.getElementById(scrollBtn.getAttribute('data-scroll-to'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      if (e.target.closest('#tickerToggleBtn')) {
        state.tickerPaused = !state.tickerPaused;
        const tr = document.getElementById('tickerTrack');
        if (tr) tr.classList.toggle('paused', state.tickerPaused);
        e.target.closest('#tickerToggleBtn').textContent = state.tickerPaused ? '▶' : '⏸';
        return;
      }

      const homeEk = e.target.closest('[data-home-ekskul-cat]');
      if (homeEk) { state.homeEkskulCat = homeEk.getAttribute('data-home-ekskul-cat'); renderApp(false); return; }

      const sEra = e.target.closest('[data-sejarah-era]');
      if (sEra) { state.sejarahEra = sEra.getAttribute('data-sejarah-era'); renderApp(false); return; }

      const hs = e.target.closest('[data-hotspot]');
      if (hs) { state.activeHotspot = hs.getAttribute('data-hotspot'); renderApp(false); return; }

      const org = e.target.closest('[data-org]');
      if (org) { state.activeOrg = org.getAttribute('data-org'); renderApp(false); return; }

      const fas = e.target.closest('[data-fas-cat]');
      if (fas) { state.fasilitasCat = fas.getAttribute('data-fas-cat'); renderApp(false); return; }

      const akad = e.target.closest('[data-akad-tab]');
      if (akad) { state.akadTab = akad.getAttribute('data-akad-tab'); renderApp(false); return; }

      const osis = e.target.closest('[data-osis-tab]');
      if (osis) { state.osisTab = osis.getAttribute('data-osis-tab'); renderApp(false); return; }

      const ekCat = e.target.closest('[data-ekskul-cat]');
      if (ekCat) { state.ekskulCat = ekCat.getAttribute('data-ekskul-cat'); renderApp(false); return; }

      const ekView = e.target.closest('[data-ekskul-view]');
      if (ekView) { state.ekskulView = ekView.getAttribute('data-ekskul-view'); renderApp(false); return; }

      const openEk = e.target.closest('[data-open-ekskul]');
      if (openEk) { openEkskulModal(openEk.getAttribute('data-open-ekskul')); return; }

      const togEk = e.target.closest('[data-toggle-ekskul]') || e.target.closest('[data-toggle-ekskul-modal]');
      if (togEk) {
        const id = togEk.getAttribute('data-toggle-ekskul') || togEk.getAttribute('data-toggle-ekskul-modal');
        const list = safeStorage.get('my_ekskul', []);
        const idx = list.indexOf(id);
        if (idx >= 0) { list.splice(idx, 1); showToast('Dihapus dari daftar Ekskul Minat Saya.'); }
        else { list.push(id); showToast('Ditambahkan ke daftar Ekskul Minat Saya.'); }
        safeStorage.set('my_ekskul', list);
        renderApp(false);
        if (togEk.hasAttribute('data-toggle-ekskul-modal')) openEkskulModal(id);
        return;
      }

      if (e.target.closest('#clearMyEkskulBtn')) {
        safeStorage.set('my_ekskul', []);
        renderApp(false);
        showToast('Daftar minat ekstrakurikuler dikosongkan.');
        return;
      }

      const nCat = e.target.closest('[data-news-cat]');
      if (nCat) { state.newsCat = nCat.getAttribute('data-news-cat'); renderApp(false); return; }

      const openN = e.target.closest('[data-open-news]');
      if (openN) { openNewsModal(openN.getAttribute('data-open-news')); return; }

      if (e.target.closest('#copyNewsLinkBtn')) {
        const url = window.location.href;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(url).then(() => showToast('Tautan disalin.')).catch(() => showToast('Salin tautan secara manual dari address bar.'));
        } else {
          showToast('Salin tautan dari address bar browser.');
        }
        return;
      }

      const openG = e.target.closest('[data-open-gallery]');
      if (openG) { openGalleryModal(openG.getAttribute('data-open-gallery')); return; }

      const resetG = e.target.closest('[data-reset-gallery]');
      if (resetG) {
        const gid = resetG.getAttribute('data-reset-gallery');
        const photos = safeStorage.get('gallery_photos', {});
        delete photos[gid];
        safeStorage.set('gallery_photos', photos);
        renderApp(false);
        openGalleryModal(gid);
        showToast('Gambar dikembalikan ke ilustrasi bawaan.');
        return;
      }

      if (e.target.closest('#clearAspBtn')) {
        safeStorage.set('aspirations', []);
        renderApp(false);
        showToast('Catatan aspirasi lokal dibersihkan.');
      }
    });

    // Delegated inputs (search & checkboxes)
    document.addEventListener('input', e => {
      if (e.target.id === 'ekskulSearch') {
        state.ekskulQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderApp(false);
        const nf = document.getElementById('ekskulSearch');
        if (nf) { nf.focus(); try { nf.setSelectionRange(pos, pos); } catch (_) {} }
      } else if (e.target.id === 'newsSearch') {
        state.newsQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderApp(false);
        const nf = document.getElementById('newsSearch');
        if (nf) { nf.focus(); try { nf.setSelectionRange(pos, pos); } catch (_) {} }
      }
    });

    document.addEventListener('change', e => {
      if (e.target.hasAttribute('data-spmb-check')) {
        const id = e.target.getAttribute('data-spmb-check');
        const map = safeStorage.get('spmb_checklist', {});
        map[id] = e.target.checked;
        safeStorage.set('spmb_checklist', map);
        renderApp(false);
      } else if (e.target.id === 'galleryUploadInput') {
        const file = e.target.files && e.target.files[0];
        const gid = e.target.getAttribute('data-gallery-id');
        if (!file || !gid) return;
        compressImage(file, 720, dataUrl => {
          const photos = safeStorage.get('gallery_photos', {});
          photos[gid] = dataUrl;
          safeStorage.set('gallery_photos', photos);
          renderApp(false);
          openGalleryModal(gid);
          showToast('Foto galeri diperbarui sementara di browser ini.');
        });
      }
    });

    // Delegated forms (local-only simulations)
    document.addEventListener('submit', e => {
      if (e.target.id === 'aspirasiForm') {
        e.preventDefault();
        const cat = document.getElementById('aspKategori').value;
        const name = document.getElementById('aspNama').value.trim();
        const text = document.getElementById('aspIsi').value.trim();
        if (!text) return;
        const list = safeStorage.get('aspirations', []);
        list.push({ cat, name, text, date: new Date().toLocaleDateString('id-ID') });
        safeStorage.set('aspirations', list);
        renderApp(false);
        showToast('Aspirasi disimpan lokal di browser ini.');
      } else if (e.target.id === 'reminderForm') {
        e.preventDefault();
        const note = document.getElementById('remNote').value.trim();
        if (!note) return;
        safeStorage.set('spmb_reminder', { note, savedAt: new Date().toLocaleDateString('id-ID') });
        renderApp(false);
        showToast('Pengingat lokal berhasil disimpan.');
      } else if (e.target.id === 'contactForm') {
        e.preventDefault();
        const name = document.getElementById('ctName').value.trim();
        const topic = document.getElementById('ctTopic').value;
        const msg = document.getElementById('ctMsg').value.trim();
        if (!name || !msg) return;
        const msgs = safeStorage.get('contact_msgs', []);
        msgs.push({ name, topic, msg, date: new Date().toLocaleDateString('id-ID') });
        safeStorage.set('contact_msgs', msgs);
        renderApp(false);
        showToast('Pesan demo tersimpan lokal (tidak dikirim ke server).');
      }
    });
  }

  /* ---------- Init ---------- */
  function init() {
    applyPreferences();
    buildDrawerMenu();
    bindEvents();
    state.page = getPageFromHash();
    renderApp(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

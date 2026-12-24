# Paket Deployment Cloudflare Pages — SMA Negeri Pakusari

Paket ini berisi website statis mandiri (HTML5, CSS3, Vanilla JS ES6 tanpa ketergantungan CDN eksternal) untuk **SMA Negeri Pakusari (SMAN Pakusari), Kab. Jember, Jawa Timur**, siap diunggah langsung ke **Cloudflare Pages**.

## Struktur File
- `index.html` — Struktur utama halaman, navigasi multi-halaman, dan meta SEO/Open Graph
- `styles.css` — Desain responsif mobile & desktop, 4 tema warna, mode gelap/terang, aksesibilitas
- `app.js` — Data sekolah, 9 halaman detail, 16 bagian Beranda, 15 ekstrakurikuler resmi, modal, lightbox, upload logo/foto lokal
- `assets/logo-sman-pakusari.png` — Logo resmi berlatar transparan (hasil olahan dari file yang diunggah)
- `assets/logo-original.jpg` — Salinan logo asli sebelum penghapusan latar
- `assets/og-image.jpg` — Gambar pratinjau tautan media sosial (1200×630)
- `assets/icon-192.png`, `assets/apple-touch-icon.png`, `assets/favicon-64.png`, `assets/favicon-32.png`, `favicon.ico`
- `_headers` — Header keamanan & pengaturan cache Cloudflare Pages
- `_redirects` — Aturan fallback ke `index.html`
- `manifest.webmanifest`, `robots.txt`, `sitemap.xml`

## Cara Upload ke Cloudflare Pages (Direct Upload)
1. **Ekstrak dulu file ZIP** ini di komputer/HP jika ingin mengunggah sebagai folder, **atau** unggah file `.zip` langsung bila opsi unggah ZIP tersedia di antarmuka Cloudflare Pages.
2. Masuk ke **Cloudflare Dashboard** (disarankan dikelola bersama guru pembina TIK/operator sekolah atau orang tua/wali untuk website resmi sekolah).
3. Buka menu **Workers & Pages**, pilih buat proyek baru (**Create** → tab **Pages** → opsi **Upload assets / Direct Upload**).
4. Beri nama proyek (misal `sman-pakusari`), lalu tarik & lepas folder hasil ekstrak atau file ZIP ini ke area unggahan (pastikan `index.html` berada di **level paling atas / root**, bukan terbungkus folder ganda).
5. Klik **Deploy site**. Setelah selesai, situs langsung aktif di alamat `https://<nama-proyek>.pages.dev`.

## Catatan Penting
- **Formulir lokal:** Formulir Kontak, Kotak Aspirasi OSIS/MPK, Pendaftaran Minat Ekskul, Pengingat SPMB, serta Upload Logo/Foto menyimpan data sementara di browser pengguna (`localStorage`) karena situs ini berupa HTML statis tanpa server/database. Untuk penyimpanan terpusat resmi sekolah, hubungkan ke layanan formulir/backend milik sekolah.
- **Status SPMB:** Dikonfigurasi **Ditutup sejak Juni 2026** sesuai instruksi. Ubah konstanta `SPMB_STATUS` di bagian atas `app.js` saat pendaftaran periode baru resmi dibuka.
- **Domain `.sch.id`:** Pengaturan domain resmi sekolah (`www.smanpakusari.sch.id`) hanya dapat dilakukan oleh administrator resmi sekolah melalui pengelola domain `.id` dan menu Custom Domains di Cloudflare.
- **Konten contoh:** Beberapa jadwal latihan harian, contoh agenda, contoh berita, dan sambutan diberi label agar dapat disesuaikan langsung oleh pihak sekolah sebelum publikasi resmi.

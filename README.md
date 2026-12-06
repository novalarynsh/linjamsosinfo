# Portal Informasi Pelayanan — Linjamsos (Dinas Sosial Kota Tangerang)

Website informasi layanan publik berbasis web statis yang dirancang untuk memudahkan warga Kota Tangerang memahami syarat dan alur pengurusan layanan di **Bidang Perlindungan dan Jaminan Sosial (Linjamsos), Dinas Sosial Kota Tangerang**.

Proyek ini mengubah dokumen panduan layanan yang sebelumnya berbentuk teks statis (PDF) menjadi antarmuka web yang interaktif, visual, responsif di ponsel, dan mudah dipahami oleh masyarakat umum.

🔗 **Repositori:** [github.com/novalarynsh/linjamsosinfo](https://linjamsosinfo.netlify.app)

---

## Layanan yang Tersedia di Portal

1. **Pelayanan Permohonan Cetak DTSEN** — Informasi pengajuan surat keterangan Data Tunggal Sosial Ekonomi Nasional sebagai acuan bantuan sosial.
2. **Pelayanan Penerbitan Surat Reaktivasi PBI APBN** — Panduan pengaktifan kembali kepesertaan BPJS PBI JKN yang berstatus tidak aktif (< 6 bulan) dan terdaftar di DTSEN Desil 1–5.
3. **Layanan Pengajuan Bantuan Santunan Kematian (SANKEM)** — Syarat dan tahapan pengajuan santunan duka bagi ahli waris warga kurang mampu di Kota Tangerang melalui aplikasi Tangerang Live.
4. **Layanan Bantuan Sosial Korban Bencana Alam dan Sosial** — Alur penanganan, asesmen lapangan bersama TAGANA, serta penyaluran bantuan tanggap darurat bagi warga terdampak bencana.

---

## Fitur Utama

* **Pencarian Layanan Cepat (*Real-Time Search*):** Warga dapat langsung mengetik kata kunci (misalnya *"BPJS"*, *"Kematian"*, *"Tangerang Live"*, atau *"Bencana"*) untuk menyaring layanan yang dicari tanpa perlu memuat ulang halaman.
* **Navigasi Layanan Interaktif (*Sliding Switcher*):** Perpindahan antar-empat jenis layanan dilengkapi indikator aktif yang bergeser mulus (*smooth transition*) dengan tampilan visual yang langsung menyesuaikan layanan terpilih.
* **Ringkasan & Ketentuan Penting (*Bento Overview*):** Penjelasan tiap layanan dibagi menjadi blok-blok ringkas (*Apa Itu Layanan Ini*, *Tujuan / Sasaran Penerima*, dan *Hal Penting yang Perlu Diketahui*) agar warga tidak melewatkan syarat krusial.
* **Daftar Dokumen Persyaratan Terstruktur:** Rincian berkas yang perlu dibawa disajikan dalam baris bernomor (`DOC-01`, `DOC-02`, dst.) dengan kontras yang bersih sehingga mudah dibaca lewat layar HP saat mengurus berkas.
* **Visualisasi Alur Pelayanan Interaktif:** Tahapan prosedur (mulai dari pengajuan pemohon, verifikasi petugas kelurahan/Dinsos, hingga penyerahan bantuan) ditampilkan dalam garis waktu (*timeline*) yang menyala mengikuti *scroll*, lengkap dengan penanda pihak yang memproses tiap langkah.
* **Ramah Perangkat Mobile & Aksesibilitas:** Tata letak menyesuaikan layar ponsel (`375px`) hingga desktop lebar (`1440px`), serta menghormati pengaturan *Reduced Motion* bagi pengguna yang sensitif terhadap animasi.

---

## Tech Stack & Tools yang Digunakan

Website ini sengaja dibangun tanpa *framework* berat agar ringan, cepat diakses bahkan dengan koneksi internet terbatas, dan mudah dipelihara.

### Teknologi Web (Frontend)
* **HTML5:** Struktur halaman semantik yang ringan dan ramah mesin pencari.
* **Tailwind CSS (via CDN) & Custom CSS:** Pengaturan tata letak responsif, sistem warna (Biru Royal/Sapphire, Kuning Amber, dan Putih Bersih), serta elemen dekoratif seperti pemisah gelombang (*SVG wave*) dan pola titik (*dot-matrix*).
* **Alpine.js:** Mengatur logika interaktif antarmuka (pencarian langsung, perpindahan tab layanan, dan sinkronisasi langkah aktif) dengan kode yang ringkas.
* **GSAP (*GreenSock Animation Platform*) + ScrollTrigger:** Menggerakkan animasi masuk secara bertahap (*staggered reveal*), pergeseran indikator navigasi, serta progres garis waktu alur pelayanan saat halaman di-scroll.
* **Lucide Icons & Google Fonts:** Ikon vektor minimalis serta kombinasi tipografi **Space Grotesk** (judul), **Inter** (teks bacaan), dan **JetBrains Mono** (label kode teknis).

### Tools Pengembangan
* **Google Antigravity CLI:** Agen pemrograman berbasis AI di terminal yang digunakan untuk menyusun struktur kode, gaya visual, dan integrasi animasi secara modular.
* **Design System Specification (`DESIGN.md` & `getdesign` MCP):** Acuan token warna, tipografi, dan radius komponen agar tampilan tetap konsisten dan terhindar dari gaya template generik.
* **Nginx & Git/GitHub:** Pengujian lokal melalui virtual host `.test` di lingkungan Linux (CachyOS) serta pengelolaan versi kode di GitHub.

---

## Metode & Pendekatan Pengembangan

1. **Zero-Build Static Architecture**
   Proyek ini tidak memerlukan proses kompilasi (`npm run build`) maupun folder dependensi berat (`node_modules`). Seluruh file HTML, CSS, dan JavaScript dapat langsung dijalankan oleh browser dan di-hosting secara gratis di platform statis seperti Netlify, Cloudflare Pages, atau GitHub Pages.
2. **Pemisahan Data dan Tampilan (*Data-Driven UI*)**
   Seluruh teks definisi layanan, daftar dokumen, dan urutan langkah disimpan terpisah di dalam file `js/services-data.js`, sedangkan kerangka visual berada di `index.html`. Pendekatan ini membuat pembaruan informasi layanan di kemudian hari menjadi sangat aman tanpa risiko merusak desain halaman.
3. **Motion-Guided User Experience**
   Animasi tidak sekadar dipakai sebagai hiasan, tetapi membantu mengarahkan fokus mata pembaca saat berpindah layanan dan menelusuri urutan langkah prosedur dari awal hingga selesai.

---

## Penjelasan Teknis Singkat & Struktur Folder

```text
linjamsosinfo/
├── index.html             # Kerangka utama halaman web & struktur komponen
├── icon.png               # Ikon / favicon portal
├── css/
│   └── custom.css         # Variabel warna, tipografi, gelombang SVG, & aturan animasi
└── js/
    ├── services-data.js   # Pusat data 4 layanan (judul, deskripsi, dokumen, & langkah)
    └── app.js             # Logika interaktif Alpine.js & pengendali animasi GSAP

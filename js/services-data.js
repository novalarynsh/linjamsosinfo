/**
 * Data terstruktur 4 layanan Bidang Perlindungan dan Jaminan Sosial
 * Dinas Sosial Kota Tangerang berdasarkan dokumen sumber content.pdf.
 */
window.SERVICES_DATA = [
  {
    id: "cetak-dtsen",
    title: "Pelayanan Permohonan Cetak DTSEN",
    shortTitle: "Cetak DTSEN",
    categoryTag: "Data Sosial",
    whatIsIt:
      "DTSEN atau Data Tunggal Sosial Ekonomi Nasional merupakan basis data yang memuat informasi kondisi sosial ekonomi penduduk Indonesia. Data ini digunakan sebagai salah satu dasar bagi pemerintah dalam penyaluran bantuan sosial dan perencanaan program.",
    purposeOrTarget:
      "Layanan ini bertujuan memberikan surat DTSEN sebagai dasar acuan bagi program pemerintah dalam pemberian bantuan sosial dan pemberdayaan masyarakat.",
    importantNote:
      "Jika pemohon belum terdaftar dalam DTSEN, pemohon perlu diusulkan terlebih dahulu kepada Operator Data Kelurahan di wilayah Kota Tangerang.",
    documents: [
      "Kartu Tanda Penduduk (KTP) atau Kartu Keluarga (KK).",
      "Surat Keterangan Terdaftar DTSEN"
    ],
    steps: [
      {
        stepNumber: 1,
        actor: "Pemohon",
        description: "Pemohon datang ke Dinas Sosial dengan membawa KTP atau KK."
      },
      {
        stepNumber: 2,
        actor: "Petugas",
        description: "Petugas memeriksa apakah pemohon sudah terdaftar dalam DTSEN."
      },
      {
        stepNumber: 3,
        actor: "Petugas",
        description: "Jika sudah terdaftar, petugas membuat Surat Cetak DTSEN."
      },
      {
        stepNumber: 4,
        actor: "Operator Data Kelurahan",
        description:
          "Jika belum terdaftar, pemohon perlu diusulkan kepada Operator Data Kelurahan di wilayah Kota Tangerang."
      },
      {
        stepNumber: 5,
        actor: "Pejabat Terkait",
        description: "Surat yang telah lengkap diparaf oleh pejabat terkait."
      },
      {
        stepNumber: 6,
        actor: "Kepala Dinas Sosial",
        description: "Kepala Dinas Sosial menandatangani surat DTSEN."
      },
      {
        stepNumber: 7,
        actor: "Petugas",
        description: "Petugas menyerahkan surat yang telah ditandatangani kepada pemohon."
      }
    ]
  },
  {
    id: "reaktivasi-pbi-apbn",
    title: "Pelayanan Penerbitan Surat Reaktivasi PBI APBN",
    shortTitle: "Reaktivasi PBI APBN",
    categoryTag: "Jaminan Kesehatan",
    whatIsIt:
      "Reaktivasi PBI APBN merupakan proses pengajuan pengaktifan kembali kepesertaan PBI JKN yang berstatus tidak aktif. Layanan ini ditujukan bagi penerima PBI JKN yang tidak aktif kurang dari enam bulan dan terdaftar dalam data DTSEN.",
    purposeOrTarget:
      "Membantu masyarakat yang memenuhi ketentuan agar dapat memperoleh kembali hak pelayanan kesehatan melalui kepesertaan PBI JKN.",
    importantNote:
      "Ditujukan bagi penerima PBI JKN dengan status tidak aktif kurang dari 6 bulan dan terdaftar dalam DTSEN Desil 1-5. Jika belum terdaftar dalam DTSEN, pemohon perlu diusulkan kepada Operator Data Kelurahan.",
    documents: [
      "KTP, Kartu Identitas Anak (KIA), atau Kartu Keluarga (KK).",
      "Kartu BPJS yang berstatus tidak aktif.",
      "Surat Keterangan Terdaftar DTSEN"
    ],
    steps: [
      {
        stepNumber: 1,
        actor: "Petugas",
        description:
          "Petugas memeriksa identitas kependudukan pemohon dan kartu BPJS yang tidak aktif."
      },
      {
        stepNumber: 2,
        actor: "Petugas",
        description: "Petugas memeriksa status kepesertaan pemohon dalam DTSEN."
      },
      {
        stepNumber: 3,
        actor: "Petugas",
        description:
          "Jika terdaftar dalam DTSEN Desil 1-5, petugas membuat surat permohonan Reaktivasi PBI APBN."
      },
      {
        stepNumber: 4,
        actor: "Operator Data Kelurahan",
        description:
          "Jika belum terdaftar dalam DTSEN, pemohon perlu diusulkan kepada Operator Data Kelurahan."
      },
      {
        stepNumber: 5,
        actor: "Pejabat Terkait",
        description: "Surat yang telah lengkap diparaf oleh pejabat terkait."
      },
      {
        stepNumber: 6,
        actor: "Kepala Dinas Sosial",
        description: "Kepala Dinas Sosial menandatangani surat Reaktivasi PBI APBN."
      },
      {
        stepNumber: 7,
        actor: "Petugas",
        description: "Petugas menyerahkan surat yang telah ditandatangani kepada pemohon."
      }
    ]
  },
  {
    id: "santunan-kematian-sankem",
    title: "Pelayanan Pengajuan Bantuan Santunan Kematian (SANKEM)",
    shortTitle: "Santunan Kematian (SANKEM)",
    categoryTag: "Bantuan Sosial",
    whatIsIt:
      "Santunan Kematian merupakan bantuan dari Pemerintah Kota Tangerang sebagai bentuk belasungkawa kepada keluarga atau ahli waris dari penduduk miskin yang meninggal dunia.",
    purposeOrTarget:
      "Ahli waris dari penduduk miskin yang meninggal dunia dan berdomisili serta beralamat di Kota Tangerang.",
    importantNote:
      "Pendaftaran dan pengunggahan dokumen persyaratan dilakukan oleh ahli waris melalui aplikasi Tangerang Live. Penetapan penerima diproses melalui verifikasi, validasi lapangan, rapat teknis, dan Keputusan Wali Kota.",
    documents: [
      "Kartu Tanda Penduduk (KTP) atau Kartu Keluarga (KK) pemohon.",
      "Surat Keterangan Kematian.",
      "Surat Kuasa Waris.",
      "Surat Keterangan Ahli Waris.",
      "Surat Keterangan Terdaftar DTSEN.",
      "Foto dokumentasi."
    ],
    steps: [
      {
        stepNumber: 1,
        actor: "Ahli Waris",
        description: "Ahli waris melakukan pendaftaran melalui aplikasi Tangerang Live."
      },
      {
        stepNumber: 2,
        actor: "Ahli Waris",
        description: "Ahli waris mengunggah dokumen persyaratan."
      },
      {
        stepNumber: 3,
        actor: "Petugas Dinas Sosial",
        description: "Petugas Dinas Sosial memeriksa dokumen yang diajukan."
      },
      {
        stepNumber: 4,
        actor: "Petugas",
        description:
          "Petugas melakukan survei untuk verifikasi dan validasi kelayakan calon penerima."
      },
      {
        stepNumber: 5,
        actor: "Tim Teknis / Dinas Sosial",
        description: "Hasil verifikasi dan validasi dibahas dalam rapat teknis."
      },
      {
        stepNumber: 6,
        actor: "Dinas Sosial",
        description: "Dinas Sosial memproses penetapan penerima melalui Keputusan Wali Kota."
      },
      {
        stepNumber: 7,
        actor: "Ahli Waris",
        description:
          "Ahli waris yang ditetapkan sebagai penerima dipanggil untuk menandatangani kuitansi pembayaran."
      },
      {
        stepNumber: 8,
        actor: "Dinas Sosial",
        description: "Bantuan disalurkan kepada ahli waris."
      }
    ]
  },
  {
    id: "bantuan-korban-bencana",
    title: "Pelayanan Bantuan Sosial Korban Bencana Alam dan Sosial",
    shortTitle: "Bantuan Korban Bencana",
    categoryTag: "Tanggap Darurat",
    whatIsIt:
      "Layanan ini merupakan pemberian bantuan kepada warga Kota Tangerang yang terdampak bencana alam maupun bencana sosial. Bantuan diberikan selama masa tanggap darurat untuk membantu memenuhi kebutuhan pangan, sandang, serta dukungan psikososial.",
    purposeOrTarget: "Warga Kota Tangerang yang terdampak bencana di wilayahnya.",
    importantNote:
      "Hal yang perlu diketahui: Jenis dan kebutuhan bantuan disesuaikan dengan hasil asesmen petugas di lapangan (Tim Dinas Sosial bersama TAGANA Kota Tangerang).",
    documents: [
      "Surat permohonan bantuan dari pihak kecamatan atau kelurahan.",
      "Berita Acara Serah Terima Barang Bantuan.",
      "Foto dokumentasi kegiatan.",
      "Laporan kegiatan."
    ],
    steps: [
      {
        stepNumber: 1,
        actor: "Dinas Sosial",
        description: "Dinas Sosial menerima laporan dari wilayah yang terdampak bencana."
      },
      {
        stepNumber: 2,
        actor: "Tim Dinas Sosial & TAGANA",
        description:
          "Tim Dinas Sosial bersama TAGANA Kota Tangerang melakukan asesmen atau penilaian kondisi di lokasi bencana."
      },
      {
        stepNumber: 3,
        actor: "Dinas Sosial",
        description:
          "Bantuan disalurkan sesuai hasil asesmen dan surat permohonan dari wilayah. Bantuan dapat berupa logistik, nasi bungkus, peralatan kebersihan, dan sandang."
      },
      {
        stepNumber: 4,
        actor: "Petugas",
        description:
          "Petugas merekap jumlah warga terdampak dan membuat laporan pelaksanaan kegiatan."
      }
    ]
  }
];

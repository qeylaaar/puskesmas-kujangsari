// src/data/layananData.js

const layananData = {
  // =================================================================
  // KLASTER 1: PELAYANAN DASAR (TIDAK DIUBAH)
  // =================================================================
  'klaster-1': {
    mainTitle: 'UNIT PELAYANAN PUSKESMAS KUJANGSARI KLASTER 1',
    bgClass: 'bg1',
    description: 'Layanan kesehatan dasar untuk masyarakat umum.',
    subKategoris: [
      {
        id: 'pendaftaran',
        name: 'Pendaftaran',
        bannerText: 'Pendaftaran',
        detailItems: [
          {
            id: 'pendaftaran-umum',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/registration.png`,
            title: '1. Pendaftaran Umum',
            subtitle: 'Senin - Sabtu',
            description: 'Pendaftaran: 07.30 - 12.00\nPelayanan: 07.30 - Selesai\n(Jumat pendaftaran s.d 11.00)'
          },
          {
            id: 'pendaftaran-darurat',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/emergency.png`,
            title: '2. Pendaftaran Gawat Darurat',
            subtitle: '24 Jam',
            description: 'Setiap hari, 24 jam\nUntuk kasus gawat darurat'
          }
        ]
      }
    ]
  },

  // =================================================================
  // KLASTER 2: PELAYANAN IBU DAN ANAK (DISESUAIKAN JADWAL)
  // =================================================================
  'klaster-2': {
    mainTitle: 'UNIT PELAYANAN PUSKESMAS KUJANGSARI KLASTER 2',
    bgClass: 'bg1',
    description: 'Layanan kesehatan komprehensif untuk ibu, bayi, dan anak.',
    subKategoris: [
      {
        id: 'ibu-hamil',
        name: 'Pemeriksaan Ibu Hamil',
        bannerText: 'Ibu Hamil',
        detailItems: [
          {
            id: 'pemeriksaan-ibu-hamil',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/pregnant.png`,
            title: 'Pemeriksaan Ibu Hamil',
            subtitle: 'Senin & Kamis', // Sesuai Poster
            description: 'Pendaftaran: 07.30 - 12.00\nPelayanan: 07.30 - Selesai'
          }
        ]
      },
      {
        id: 'anak-balita-prasekolah',
        name: 'Pelayanan Imunisasi Bayi',
        bannerText: 'Imunisasi',
        detailItems: [
          {
            id: 'imunisasi-bayi',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/vaccine.png`,
            title: 'Imunisasi Bayi',
            subtitle: 'Rabu & Jumat', // Sesuai Poster (BCG/MR Rabu, DPT dll Rabu/Jumat)
            description: 'Rabu: BCG (Minggu 1 & 3), MR, DPT, dll\nJumat: DPT, Polio, dll\nPendaftaran: 07.30 - 12.00'
          }
        ]
      },
      {
        id: 'usg',
        name: 'Pelayanan USG',
        bannerText: 'USG Kehamilan',
        detailItems: [
          {
            id: 'usg-kehamilan',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/ultrasound.png`,
            title: 'USG Kehamilan',
            subtitle: 'Jumat', // Sesuai Poster
            description: 'Pendaftaran: Daftar H-1\nPelayanan: 07.30 - Selesai'
          }
        ]
      },
      {
        id: 'anak-0-5-tahun',
        name: 'Pelayanan Pemeriksaan Anak 0-5 Tahun',
        bannerText: 'Anak Sehat',
        detailItems: [
          {
            id: 'balita',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/baby.png`,
            title: 'Pemeriksaan Anak 0-5 Tahun',
            subtitle: 'Senin - Sabtu', // Sesuai Poster (Balita, Anak, Remaja)
            description: 'Pendaftaran: 07.30 - 12.00\nPelayanan: 07.30 - Selesai'
          }
        ]
      },
      {
        id: 'anak-usia-sekolah-remaja',
        name: 'Pelayanan Anak dan Remaja',
        bannerText: 'Anak & Remaja',
        detailItems: [
          {
            id: 'anak-remaja',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/children.png`,
            title: 'Pelayanan Anak & Remaja',
            subtitle: 'Senin - Sabtu', // Sesuai Poster
            description: 'Pendaftaran: 07.30 - 12.00\nPelayanan: 07.30 - Selesai'
          }
        ]
      }
    ]
  },

  // =================================================================
  // KLASTER 3: PELAYANAN UMUM (DISESUAIKAN JADWAL)
  // =================================================================
  'klaster-3': {
    mainTitle: 'UNIT PELAYANAN PUSKESMAS KUJANGSARI KLASTER 3',
    bgClass: 'bg2',
    description: 'Layanan kesehatan untuk dewasa dan lansia.',
    subKategoris: [
      {
        id: 'usia-dewasa',
        name: 'Pelayanan Pemeriksaan Dewasa dan Lansia',
        bannerText: 'Dewasa & Lansia',
        detailItems: [
          {
            id: 'pemeriksaan-dewasa',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/adult.png`,
            title: 'Pemeriksaan Dewasa & Lansia',
            subtitle: 'Senin - Sabtu', // Sesuai Poster
            description: 'Pendaftaran: 07.30 - 12.00\nTermasuk Prolanis (Senin-Kamis Minggu ke-1)'
          }
        ]
      },
      {
        id: 'calon-pengantin',
        name: 'Pelayanan Pemeriksaan Calon Pengantin',
        bannerText: 'Catin',
        detailItems: [
          {
            id: 'pemeriksaan-catin',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/wedding.png`,
            title: 'Pemeriksaan Calon Pengantin',
            subtitle: 'Selasa & Sabtu', // Sesuai Poster
            description: 'Pendaftaran: 07.30 - 12.00\nPelayanan: 07.30 - Selesai'
          }
        ]
      },
      {
        id: 'kb',
        name: 'Pelayanan KB',
        bannerText: 'Keluarga Berencana',
        detailItems: [
          {
            id: 'pelayanan-kb',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/contraception.png`,
            title: 'Pelayanan KB',
            subtitle: 'Selasa & Sabtu', // Sesuai Poster
            description: 'Selasa: IUD & Implant\nSabtu: Suntik, Pil, Kondom\nPendaftaran: 07.30 - 12.00'
          }
        ]
      }
    ]
  },

  // =================================================================
  // KLASTER 4: PENCEGAHAN PENYAKIT (DISESUAIKAN JADWAL)
  // =================================================================
  'klaster-4': {
    mainTitle: 'UNIT PELAYANAN PUSKESMAS KUJANGSARI KLASTER 4',
    bgClass: 'bg3',
    description: 'Layanan pencegahan dan penanganan penyakit menular.',
    subKategoris: [
      {
        id: 'tbc',
        name: 'Pelayanan TBC',
        bannerText: 'TBC',
        detailItems: [
          {
            id: 'pengobatan-tbc',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/lungs.png`,
            title: 'Pelayanan TBC',
            subtitle: 'Rabu', // Sesuai Poster (Klaster 4 TB)
            description: 'Pendaftaran: 07.30 - 12.00\nPelayanan: 07.30 - Selesai'
          }
        ]
      },
      {
        id: 'penyakit-menular',
        name: 'Pelayanan Penanggulangan Penyakit Menular',
        bannerText: 'P2M',
        detailItems: [
          {
            id: 'penanggulangan-penyakit',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/virus.png`,
            title: 'Penanggulangan Penyakit Menular',
            subtitle: 'Senin - Sabtu',
            description: 'Pendaftaran: 07.30 - 12.00\nTermasuk pencegahan dan pengendalian'
          }
        ]
      }
    ]
  },

  // =================================================================
  // KLASTER 5: LINTAS KLASTER (DISESUAIKAN JADWAL)
  // =================================================================
  'klaster-5': {
    mainTitle: 'UNIT PELAYANAN LINTAS KLASTER',
    bgClass: 'bg4',
    description: 'Layanan penunjang.',
    subKategoris: [
      {
        id: 'tindakan',
        name: 'Pelayanan Tindakan',
        bannerText: 'Tindakan',
        detailItems: [
          {
            id: 'tindakan-medis',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/syringe.png`,
            title: 'Pelayanan Tindakan',
            subtitle: 'Setiap Hari',
            description: 'Tersedia sesuai indikasi medis'
          }
        ]
      },
      {
        id: 'gigi-mulut',
        name: 'Pelayanan Kesehatan Gigi dan Mulut',
        bannerText: 'Gigi & Mulut',
        detailItems: [
          {
            id: 'pelayanan-gigi',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/dental.png`,
            title: 'Pelayanan Kesehatan Gigi',
            subtitle: 'Senin - Sabtu', // Sesuai Poster
            description: 'Pendaftaran: 07.30 - 12.00\nPelayanan: 07.30 - Selesai'
          }
        ]
      },
      {
        id: 'kefarmasian',
        name: 'Pelayanan Kefarmasian',
        bannerText: 'Farmasi',
        detailItems: [
          {
            id: 'pelayanan-farmasi',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/pharmacy.png`,
            title: 'Pelayanan Kefarmasian',
            subtitle: 'Senin - Sabtu', // Sesuai Poster
            description: 'Pendaftaran: 07.30 - 12.00\nPelayanan: 07.30 - Selesai'
          }
        ]
      },
      {
        id: 'gizi',
        name: 'Pelayanan Gizi',
        bannerText: 'Gizi',
        detailItems: [
          {
            id: 'pelayanan-gizi',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/nutrition.png`,
            title: 'Pelayanan Gizi',
            subtitle: 'Senin - Jumat',
            description: 'Pendaftaran: 07.30 - 12.00\nKonseling gizi'
          }
        ]
      },
      {
        id: 'laboratorium',
        name: 'Pelayanan Laboratorium',
        bannerText: 'Laboratorium',
        detailItems: [
          {
            id: 'pelayanan-lab',
            imageUrl: `${process.env.PUBLIC_URL}/assets/icons/lab.png`,
            title: 'Pelayanan Laboratorium',
            subtitle: 'Senin - Sabtu', // Sesuai Poster
            description: 'Pendaftaran: 07.30 - 12.00\nPemeriksaan laboratorium rutin'
          }
        ]
      }
    ]
  }
};

export default layananData;
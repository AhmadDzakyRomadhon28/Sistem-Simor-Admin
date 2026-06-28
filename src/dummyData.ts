import { Armada, Driver, Kendaraan, Pengiriman, Notifikasi, OptimasiRute } from './types';

export const initialArmadaList: Armada[] = [
  {
    id: 'A1',
    noKendaraan: 'B 9482 UTX',
    namaDriver: 'Budi Santoso',
    lokasiSaatIni: 'Tol Jakarta-Cikampek KM 32',
    status: 'Dalam Perjalanan',
    kecepatan: 72,
    eta: '14:20 (35 mnt)',
    persentasePerjalanan: 75,
    kondisiArmada: 'Sangat Baik (Ban & Mesin OK)',
    fotoDriver: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80',
    kendaraan: 'Hino Dutro Cargo (Box)',
    lokasiTerakhir: 'Rest Area KM 19',
    riwayatPerjalanan: [
      { waktu: '12:00', lokasi: 'Pool Cakung, Jakarta Timur', aktivitas: 'Berangkat dari Pool Logistik' },
      { waktu: '12:45', lokasi: 'Tanjung Priok Port', aktivitas: 'Selesai Loading Barang Utama' },
      { waktu: '13:30', lokasi: 'Tol Lingkar Luar KM 10', aktivitas: 'Kecepatan stabil 80 km/h' },
      { waktu: '14:00', lokasi: 'Rest Area KM 19', aktivitas: 'Istirahat singkat & cek tekanan ban' },
    ],
    kendala: 'Nihil',
    catatanDriver: 'Muatan berat produk elektronik aman terkunci. Segel box utuh.'
  },
  {
    id: 'A2',
    noKendaraan: 'B 1024 SMR',
    namaDriver: 'Andi Wijaya',
    lokasiSaatIni: 'Plaza Semanggi, Jakarta Selatan',
    status: 'Mengalami Kendala',
    kecepatan: 12,
    eta: '15:10 (1 j 20 mnt)',
    persentasePerjalanan: 45,
    kondisiArmada: 'Suhu Mesin Tinggi (Overheat)',
    fotoDriver: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    kendaraan: 'Isuzu Elf Giga (Box)',
    lokasiTerakhir: 'Kuningan, Jakarta Selatan',
    riwayatPerjalanan: [
      { waktu: '13:00', lokasi: 'Pool Cakung, Jakarta Timur', aktivitas: 'Mulai Pengiriman Ritel Mall' },
      { waktu: '13:30', lokasi: 'Kuningan, Jakarta Selatan', aktivitas: 'Mengirim Paket ke Menara Cyber' },
      { waktu: '14:15', lokasi: 'Gatot Subroto', aktivitas: 'Mulai terdeteksi indikator panas radiator naik' },
    ],
    kendala: 'Kemacetan parah di Sudirman & Radiator mobil mengalami kebocoran halus',
    catatanDriver: 'Butuh rekomendasi rute alternatif menghindari kemacetan dan bengkel terdekat.'
  },
  {
    id: 'A3',
    noKendaraan: 'B 9133 FAG',
    namaDriver: 'Rudi Hermawan',
    lokasiSaatIni: 'Cikarang Barat, Bekasi',
    status: 'Normal',
    kecepatan: 65,
    eta: '14:05 (10 mnt)',
    persentasePerjalanan: 90,
    kondisiArmada: 'Sangat Baik (Kabin Bersih)',
    fotoDriver: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    kendaraan: 'Mitsubishi Fuso Canter',
    lokasiTerakhir: 'Tol Cibitung KM 24',
    riwayatPerjalanan: [
      { waktu: '10:30', lokasi: 'Gudang Sunter, Jakarta Utara', aktivitas: 'Loading Suku Cadang' },
      { waktu: '11:15', lokasi: 'Cawang Interchange', aktivitas: 'Lalu lintas lancar' },
      { waktu: '12:30', lokasi: 'Cikarang Utama', aktivitas: 'Masuk kawasan industri MM2100' },
    ],
    kendala: 'Nihil',
    catatanDriver: 'Hujan rintik-rintik, kecepatan diturunkan demi keselamatan.'
  },
  {
    id: 'A4',
    noKendaraan: 'B 8251 KPY',
    namaDriver: 'Eko Prasetyo',
    lokasiSaatIni: 'Sunter, Jakarta Utara',
    status: 'Normal',
    kecepatan: 0,
    eta: 'Selesai (Tepat Waktu)',
    persentasePerjalanan: 100,
    kondisiArmada: 'Baik (Siap Servis Rutin)',
    fotoDriver: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    kendaraan: 'Hino Ranger FL',
    lokasiTerakhir: 'Gudang Pusat Astra Sunter',
    riwayatPerjalanan: [
      { waktu: '08:00', lokasi: 'Pool Cakung', aktivitas: 'Mulai perjalanan pagi' },
      { waktu: '09:45', lokasi: 'Tanjung Priok', aktivitas: 'Bongkar muat kontainer' },
      { waktu: '11:30', lokasi: 'Sunter', aktivitas: 'Tiba di lokasi pembongkaran akhir' },
    ],
    kendala: 'Nihil',
    catatanDriver: 'Pengiriman sukses, dokumen tanda terima telah diupload.'
  },
  {
    id: 'A5',
    noKendaraan: 'B 9751 TRD',
    namaDriver: 'Hendarto Putra',
    lokasiSaatIni: 'Serpong, Tangerang Selatan',
    status: 'Dalam Perjalanan',
    kecepatan: 58,
    eta: '14:45 (40 mnt)',
    persentasePerjalanan: 60,
    kondisiArmada: 'Sangat Baik',
    fotoDriver: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    kendaraan: 'Daihatsu Gran Max Box',
    lokasiTerakhir: 'Tol Kebon Jeruk KM 8',
    riwayatPerjalanan: [
      { waktu: '12:15', lokasi: 'Hub Slipi, Jakarta Barat', aktivitas: 'Mulai pengiriman FMCG' },
      { waktu: '13:00', lokasi: 'Kebon Jeruk', aktivitas: 'Menghindari genangan air ringan' },
    ],
    kendala: 'Antrean gerbang tol sedikit padat',
    catatanDriver: 'AC mobil kurang dingin namun mesin aman terkendali.'
  }
];

export const initialDriverList: Driver[] = [
  {
    id: 'D1',
    foto: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80',
    nama: 'Budi Santoso',
    noHp: '0812-3456-7890',
    kendaraan: 'Hino Dutro (B 9482 UTX)',
    status: 'Aktif',
    totalPengiriman: 142,
    rating: 4.8
  },
  {
    id: 'D2',
    foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    nama: 'Andi Wijaya',
    noHp: '0813-9876-5432',
    kendaraan: 'Isuzu Elf (B 1024 SMR)',
    status: 'Aktif',
    totalPengiriman: 98,
    rating: 4.2
  },
  {
    id: 'D3',
    foto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    nama: 'Rudi Hermawan',
    noHp: '0856-1122-3344',
    kendaraan: 'Mitsubishi Fuso (B 9133 FAG)',
    status: 'Aktif',
    totalPengiriman: 215,
    rating: 4.9
  },
  {
    id: 'D4',
    foto: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    nama: 'Eko Prasetyo',
    noHp: '0877-4455-6677',
    kendaraan: 'Hino Ranger (B 8251 KPY)',
    status: 'Istirahat',
    totalPengiriman: 189,
    rating: 4.7
  },
  {
    id: 'D5',
    foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    nama: 'Hendarto Putra',
    noHp: '0811-2223-3344',
    kendaraan: 'Gran Max (B 9751 TRD)',
    status: 'Aktif',
    totalPengiriman: 75,
    rating: 4.5
  },
  {
    id: 'D6',
    foto: 'https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=150&auto=format&fit=crop&q=80',
    nama: 'Siti Aminah',
    noHp: '0819-8765-1234',
    kendaraan: 'Blind Van Gran Max (B 4567 POP)',
    status: 'Tidak Aktif',
    totalPengiriman: 54,
    rating: 4.6
  }
];

export const initialKendaraanList: Kendaraan[] = [
  {
    id: 'K1',
    platNomor: 'B 9482 UTX',
    jenisKendaraan: 'Hino Dutro Cargo (Box)',
    kapasitas: '4.5 Ton',
    status: 'Sedang Beroperasi',
    kondisi: 'Sangat Baik',
    jadwalServis: '15 Juli 2026'
  },
  {
    id: 'K2',
    platNomor: 'B 1024 SMR',
    jenisKendaraan: 'Isuzu Elf Giga (Box)',
    kapasitas: '3.0 Ton',
    status: 'Sedang Beroperasi',
    kondisi: 'Memerlukan Perbaikan (Radiator)',
    jadwalServis: 'Segera (Darurat)'
  },
  {
    id: 'K3',
    platNomor: 'B 9133 FAG',
    jenisKendaraan: 'Mitsubishi Fuso Canter',
    kapasitas: '8.0 Ton',
    status: 'Sedang Beroperasi',
    kondisi: 'Sangat Baik',
    jadwalServis: '28 Juli 2026'
  },
  {
    id: 'K4',
    platNomor: 'B 8251 KPY',
    jenisKendaraan: 'Hino Ranger FL',
    kapasitas: '12.0 Ton',
    status: 'Tersedia',
    kondisi: 'Baik (Siap Jalan)',
    jadwalServis: '05 Juli 2026'
  },
  {
    id: 'K5',
    platNomor: 'B 9751 TRD',
    jenisKendaraan: 'Daihatsu Gran Max Box',
    kapasitas: '1.2 Ton',
    status: 'Sedang Beroperasi',
    kondisi: 'Baik',
    jadwalServis: '20 Juli 2026'
  },
  {
    id: 'K6',
    platNomor: 'B 4567 POP',
    jenisKendaraan: 'Daihatsu Blind Van',
    kapasitas: '0.8 Ton',
    status: 'Dalam Perbaikan',
    kondisi: 'Servis Berkala & Transmisi',
    jadwalServis: 'Sedang Servis'
  }
];

export const initialPengirimanList: Pengiriman[] = [
  {
    id: 'P1',
    noResi: 'RESI-2026-001',
    driver: 'Budi Santoso',
    tujuan: 'Kawasan Industri GIIC Cikarang',
    status: 'Dalam Pengiriman',
    eta: '14:20',
    waktuBerangkat: '12:00',
    waktuSampai: '-'
  },
  {
    id: 'P2',
    noResi: 'RESI-2026-002',
    driver: 'Andi Wijaya',
    tujuan: 'Menara Mandiri Sudirman',
    status: 'Terlambat',
    eta: '15:10 (Terlambat)',
    waktuBerangkat: '13:00',
    waktuSampai: '-'
  },
  {
    id: 'P3',
    noResi: 'RESI-2026-003',
    driver: 'Rudi Hermawan',
    tujuan: 'Gudang MM2100 Blok C4',
    status: 'Dalam Pengiriman',
    eta: '14:05',
    waktuBerangkat: '10:30',
    waktuSampai: '-'
  },
  {
    id: 'P4',
    noResi: 'RESI-2026-004',
    driver: 'Eko Prasetyo',
    tujuan: 'Depot Semen Indonesia Sunter',
    status: 'Selesai',
    eta: '11:30 (Tiba)',
    waktuBerangkat: '08:00',
    waktuSampai: '11:30'
  },
  {
    id: 'P5',
    noResi: 'RESI-2026-005',
    driver: 'Hendarto Putra',
    tujuan: 'AEON Mall BSD City',
    status: 'Dalam Pengiriman',
    eta: '14:45',
    waktuBerangkat: '12:15',
    waktuSampai: '-'
  },
  {
    id: 'P6',
    noResi: 'RESI-2026-006',
    driver: 'Siti Aminah',
    tujuan: 'Terminal Cargo Bandara Soetta',
    status: 'Pending',
    eta: 'Besok 10:00',
    waktuBerangkat: '-',
    waktuSampai: '-'
  }
];

export const initialNotifikasiList: Notifikasi[] = [
  {
    id: 'N1',
    tipe: 'error',
    pesan: 'Driver Andi Wijaya melaporkan radiator bocor di Gatot Subroto.',
    waktu: '10 Menit yang lalu',
    dibaca: false
  },
  {
    id: 'N2',
    tipe: 'warning',
    pesan: 'Kendaraan Isuzu Elf (B 1024 SMR) terdeteksi mengalami overheat suhu 105C.',
    waktu: '12 Menit yang lalu',
    dibaca: false
  },
  {
    id: 'N3',
    tipe: 'success',
    pesan: 'Pengiriman RESI-2026-004 ke Sunter berhasil diselesaikan tepat waktu oleh Driver Eko Prasetyo.',
    waktu: '1 Jam yang lalu',
    dibaca: true
  },
  {
    id: 'N4',
    tipe: 'info',
    pesan: 'Jadwal servis rutin untuk Hino Ranger (B 8251 KPY) adalah 5 Juli 2026.',
    waktu: '3 Jam yang lalu',
    dibaca: true
  },
  {
    id: 'N5',
    tipe: 'success',
    pesan: 'Sistem SIMOR berhasil melakukan kalkulasi rute alternatif untuk rute Bekasi.',
    waktu: '5 Jam yang lalu',
    dibaca: true
  }
];

export const initialOptimasiRuteList: OptimasiRute[] = [
  {
    id: 'O1',
    driver: 'Andi Wijaya',
    lokasiAwal: 'Plaza Semanggi, Jakarta Selatan',
    tujuan: 'Menara Mandiri Sudirman',
    jumlahTitik: 4,
    estimasiWaktuOriginal: '1 Jam 20 Menit',
    estimasiWaktuOptimized: '32 Menit',
    estimasiJarakOriginal: '18.4 km (Macet parah)',
    estimasiJarakOptimized: '7.2 km (Jalur cepat)',
    bbmOriginal: '4.8 Liter',
    bbmOptimized: '2.1 Liter',
    teroptimasi: false
  },
  {
    id: 'O2',
    driver: 'Budi Santoso',
    lokasiAwal: 'Rest Area KM 19',
    tujuan: 'Kawasan Industri GIIC Cikarang',
    jumlahTitik: 2,
    estimasiWaktuOriginal: '55 Menit',
    estimasiWaktuOptimized: '35 Menit',
    estimasiJarakOriginal: '24.1 km',
    estimasiJarakOptimized: '21.0 km',
    bbmOriginal: '6.2 Liter',
    bbmOptimized: '5.1 Liter',
    teroptimasi: false
  },
  {
    id: 'O3',
    driver: 'Hendarto Putra',
    lokasiAwal: 'Tol Kebon Jeruk KM 8',
    tujuan: 'AEON Mall BSD City',
    jumlahTitik: 3,
    estimasiWaktuOriginal: '1 Jam 10 Menit',
    estimasiWaktuOptimized: '40 Menit',
    estimasiJarakOriginal: '32.5 km (Padat)',
    estimasiJarakOptimized: '28.1 km (Tol JORR 2)',
    bbmOriginal: '5.5 Liter',
    bbmOptimized: '4.2 Liter',
    teroptimasi: false
  }
];

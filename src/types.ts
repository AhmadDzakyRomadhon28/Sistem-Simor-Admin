export interface Armada {
  id: string;
  noKendaraan: string;
  namaDriver: string;
  lokasiSaatIni: string;
  status: 'Normal' | 'Dalam Perjalanan' | 'Mengalami Kendala';
  kecepatan: number; // km/h
  eta: string;
  persentasePerjalanan: number; // 0 - 100
  kondisiArmada: string;
  fotoDriver: string;
  kendaraan: string;
  lokasiTerakhir: string;
  riwayatPerjalanan: { waktu: string; lokasi: string; aktivitas: string }[];
  kendala: string;
  catatanDriver: string;
}

export interface Driver {
  id: string;
  foto: string;
  nama: string;
  noHp: string;
  kendaraan: string;
  status: 'Aktif' | 'Istirahat' | 'Tidak Aktif';
  totalPengiriman: number;
  rating: number;
}

export interface Kendaraan {
  id: string;
  platNomor: string;
  jenisKendaraan: string;
  kapasitas: string;
  status: 'Tersedia' | 'Sedang Beroperasi' | 'Dalam Perbaikan';
  kondisi: string;
  jadwalServis: string;
}

export interface Pengiriman {
  id: string;
  noResi: string;
  driver: string;
  tujuan: string;
  status: 'Selesai' | 'Dalam Pengiriman' | 'Pending' | 'Terlambat';
  eta: string;
  waktuBerangkat: string;
  waktuSampai: string;
}

export interface Notifikasi {
  id: string;
  tipe: 'warning' | 'info' | 'success' | 'error';
  pesan: string;
  waktu: string;
  dibaca: boolean;
}

export interface OptimasiRute {
  id: string;
  driver: string;
  lokasiAwal: string;
  tujuan: string;
  jumlahTitik: number;
  estimasiWaktuOriginal: string;
  estimasiWaktuOptimized: string;
  estimasiJarakOriginal: string;
  estimasiJarakOptimized: string;
  bbmOriginal: string;
  bbmOptimized: string;
  teroptimasi: boolean;
}

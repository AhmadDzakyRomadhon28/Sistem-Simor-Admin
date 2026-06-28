import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Star, 
  Phone, 
  Car, 
  MoreVertical, 
  CheckCircle, 
  AlertCircle, 
  Trash2, 
  Edit3, 
  Plus,
  Eye,
  ToggleLeft,
  ToggleRight,
  X
} from 'lucide-react';
import { Driver } from '../types';

interface DriverViewProps {
  driverList: Driver[];
  onToggleStatus: (driverId: string) => void;
}

export default function DriverView({ driverList, onToggleStatus }: DriverViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [editMode, setEditMode] = useState(false);

  const filteredDrivers = driverList.filter(d => 
    d.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.kendaraan.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.noHp.includes(searchTerm)
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner & Control */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Database Driver Logistik</h2>
          <p className="text-xs text-slate-500 mt-1">Kelola lisensi, status aktif, dan performa rating seluruh driver SIMOR.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative rounded-xl shadow-xs w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:bg-white text-xs transition-all"
              placeholder="Cari nama driver, plat..."
            />
          </div>

          <button 
            onClick={() => alert('Fitur tambah driver baru merupakan fungsi berbayar.')}
            className="flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md shadow-orange-500/10"
          >
            <Plus className="h-4 w-4" />
            <span>Tambah Driver</span>
          </button>
        </div>
      </div>

      {/* Driver Grid/List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Driver</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">No. Telepon</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Kendaraan Aktif</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status Tugas</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Pengiriman</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Rating Driver</th>
                <th scope="col" className="px-6 py-4 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {filteredDrivers.map((driver) => (
                <tr key={driver.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <img 
                        src={driver.foto} 
                        alt={driver.nama} 
                        className="w-10 h-10 rounded-xl object-cover ring-2 ring-slate-100"
                      />
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">{driver.nama}</span>
                        <span className="text-[10px] text-slate-400 font-mono">ID: {driver.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1 text-xs text-slate-600">
                      <Phone className="h-3.5 w-3.5 text-slate-400" />
                      <span>{driver.noHp}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1 text-xs text-slate-700 font-semibold">
                      <Car className="h-3.5 w-3.5 text-slate-400" />
                      <span>{driver.kendaraan}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase
                      ${driver.status === 'Aktif' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : ''}
                      ${driver.status === 'Istirahat' ? 'bg-amber-50 text-amber-700 border border-amber-100' : ''}
                      ${driver.status === 'Tidak Aktif' ? 'bg-slate-50 text-slate-600 border border-slate-200' : ''}
                    `}>
                      {driver.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs font-mono font-bold text-slate-700">
                    {driver.totalPengiriman} Trip
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                      <span className="text-xs font-extrabold text-slate-800">{driver.rating.toFixed(1)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-xs">
                    <div className="flex justify-center items-center gap-1.5">
                      <button 
                        onClick={() => { setSelectedDriver(driver); setEditMode(false); }}
                        className="p-1.5 text-slate-500 hover:text-orange-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                        title="Detail Driver"
                      >
                        <Eye className="h-4 w-4" />
                      </button>

                      <button 
                        onClick={() => { setSelectedDriver(driver); setEditMode(true); }}
                        className="p-1.5 text-slate-500 hover:text-sky-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                        title="Edit Driver"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>

                      <button 
                        onClick={() => onToggleStatus(driver.id)}
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer
                          ${driver.status === 'Tidak Aktif' 
                            ? 'text-emerald-600 hover:bg-emerald-50' 
                            : 'text-rose-600 hover:bg-rose-50'
                          }`}
                        title={driver.status === 'Tidak Aktif' ? 'Aktifkan Driver' : 'Nonaktifkan Driver'}
                      >
                        {driver.status === 'Tidak Aktif' ? <ToggleRight className="h-5.5 w-5.5" /> : <ToggleLeft className="h-5.5 w-5.5" />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Driver Dialog (Detail & Edit SIMULASI) */}
      {selectedDriver && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xl max-w-md w-full overflow-hidden animate-scaleIn">
            
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <span className="font-bold text-slate-800 text-sm tracking-wide uppercase">
                {editMode ? 'Simulasi Edit Driver' : 'Profil Lengkap Driver'}
              </span>
              <button 
                onClick={() => setSelectedDriver(null)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {editMode ? (
                /* Edit Form Simulation */
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase">Nama Lengkap</label>
                    <input 
                      type="text" 
                      defaultValue={selectedDriver.nama} 
                      className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-xs text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase">Nomor HP / WhatsApp</label>
                    <input 
                      type="text" 
                      defaultValue={selectedDriver.noHp} 
                      className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-xs text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase">Kendaraan</label>
                    <input 
                      type="text" 
                      defaultValue={selectedDriver.kendaraan} 
                      className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-xs text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                  <div className="p-3 bg-orange-50 text-[11px] text-orange-700 rounded-lg leading-relaxed">
                    <strong>Catatan Presentasi:</strong> Perubahan data ini hanya bersifat simulasi lokal dan tidak akan disimpan ke server cloud.
                  </div>
                </div>
              ) : (
                /* Profile details view */
                <div className="space-y-4 text-center">
                  <div className="flex justify-center">
                    <img 
                      src={selectedDriver.foto} 
                      alt={selectedDriver.nama} 
                      className="w-24 h-24 rounded-2xl object-cover ring-4 ring-orange-500/10 shadow-lg"
                    />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">{selectedDriver.nama}</h3>
                    <p className="text-xs text-slate-400 font-mono">ID Pengemudi: {selectedDriver.id}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100 text-left">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">Tugas Aktif</span>
                      <p className="text-xs font-bold text-slate-700">{selectedDriver.kendaraan}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">Kontak</span>
                      <p className="text-xs font-bold text-slate-700">{selectedDriver.noHp}</p>
                    </div>
                    <div className="mt-2">
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">Rating Performa</span>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                        <span className="text-xs font-bold text-slate-700">{selectedDriver.rating} / 5.0</span>
                      </div>
                    </div>
                    <div className="mt-2">
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">Laporan Perjalanan</span>
                      <p className="text-xs font-bold text-emerald-600 mt-0.5">{selectedDriver.totalPengiriman} Pengiriman Sukses</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
              <button
                onClick={() => setSelectedDriver(null)}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-100 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Tutup
              </button>
              {editMode && (
                <button
                  onClick={() => { setSelectedDriver(null); alert('Perubahan simulasi berhasil disimpan!'); }}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

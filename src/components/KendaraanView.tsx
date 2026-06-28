import React, { useState } from 'react';
import { 
  Search, 
  Car, 
  Calendar, 
  Wrench, 
  CheckCircle, 
  AlertTriangle, 
  X, 
  ShieldAlert,
  Gauge
} from 'lucide-react';
import { Kendaraan } from '../types';

interface KendaraanViewProps {
  kendaraanList: Kendaraan[];
}

export default function KendaraanView({ kendaraanList }: KendaraanViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<Kendaraan | null>(null);

  const filteredVehicles = kendaraanList.filter(v => 
    v.platNomor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.jenisKendaraan.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.kondisi.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top filter section */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Data Kendaraan Logistik (Armada SIMOR)</h2>
          <p className="text-xs text-slate-500 mt-1">Status kelayakan jalan, batas berat angkut, dan log perawatan.</p>
        </div>

        <div className="relative rounded-xl shadow-xs w-full sm:w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:bg-white text-xs transition-all"
            placeholder="Cari plat nomor atau jenis..."
          />
        </div>
      </div>

      {/* Vehicle Grid Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Plat Nomor</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Jenis Kendaraan</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Kapasitas Maksimal</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status Operasi</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Kondisi Mesin</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Jadwal Servis Terdekat</th>
                <th scope="col" className="px-6 py-4 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {filteredVehicles.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-mono text-xs font-extrabold text-slate-800 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200 shadow-3xs">
                      {vehicle.platNomor}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Car className="h-4.5 w-4.5 text-orange-600" />
                      <span className="text-xs font-bold text-slate-800">{vehicle.jenisKendaraan}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold text-slate-600">
                    {vehicle.kapasitas}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase
                      ${vehicle.status === 'Tersedia' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : ''}
                      ${vehicle.status === 'Sedang Beroperasi' ? 'bg-orange-50 text-orange-700 border border-orange-100' : ''}
                      ${vehicle.status === 'Dalam Perbaikan' ? 'bg-rose-50 text-rose-700 border border-rose-100' : ''}
                    `}>
                      {vehicle.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-xs font-medium flex items-center gap-1.5
                      ${vehicle.kondisi.includes('Memerlukan') ? 'text-rose-600 font-semibold' : 'text-slate-600'}
                    `}>
                      {vehicle.kondisi.includes('Memerlukan') ? (
                        <AlertTriangle className="h-3.5 w-3.5 text-rose-500 animate-pulse shrink-0" />
                      ) : (
                        <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      )}
                      <span>{vehicle.kondisi}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      <span>{vehicle.jadwalServis}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-xs">
                    <button
                      onClick={() => setSelectedVehicle(vehicle)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-orange-600 hover:text-white text-slate-700 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                    >
                      Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vehicle details popover */}
      {selectedVehicle && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xl max-w-sm w-full overflow-hidden animate-scaleIn">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <span className="font-bold text-slate-800 text-sm tracking-wide uppercase flex items-center gap-1.5">
                <ShieldAlert className="h-4.5 w-4.5 text-orange-600" />
                <span>Status Kelayakan Armada</span>
              </span>
              <button 
                onClick={() => setSelectedVehicle(null)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-center">
              <div className="inline-flex p-3 bg-orange-50 text-orange-600 rounded-2xl mb-1">
                <Car className="h-8 w-8" />
              </div>

              <div>
                <span className="font-mono text-sm font-extrabold text-slate-900 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                  {selectedVehicle.platNomor}
                </span>
                <h3 className="text-base font-bold text-slate-800 mt-3">{selectedVehicle.jenisKendaraan}</h3>
                <p className="text-xs text-slate-400">Kapasitas Maksimal: {selectedVehicle.kapasitas}</p>
              </div>

              <div className="border-t border-b border-slate-100 py-3 text-left space-y-2.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Status Penggunaan</span>
                  <span className="font-bold text-slate-700">{selectedVehicle.status}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Kondisi Saat Ini</span>
                  <span className="font-bold text-slate-700">{selectedVehicle.kondisi}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Jadwal Servis Rutin</span>
                  <span className="font-bold text-orange-600 flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {selectedVehicle.jadwalServis}
                  </span>
                </div>
              </div>

              {/* Mock health meter */}
              <div className="space-y-1 text-left">
                <div className="flex justify-between text-[11px] font-bold text-slate-500 uppercase">
                  <span>Skor Kesehatan Mesin</span>
                  <span className="text-slate-800 font-mono">94% (Sangat Layak)</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full w-[94%]" />
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedVehicle(null)}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-md shadow-orange-500/10"
              >
                Tutup Detail
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

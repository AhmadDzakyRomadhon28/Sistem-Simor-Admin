import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  Activity, 
  User, 
  X, 
  Phone,
  Settings,
  ArrowRight,
  Info
} from 'lucide-react';
import { Armada } from '../types';

interface MonitoringViewProps {
  armadaList: Armada[];
  onOptimizeRoute: (driverName: string) => void;
}

export default function MonitoringView({ armadaList, onOptimizeRoute }: MonitoringViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [selectedArmada, setSelectedArmada] = useState<Armada | null>(null);

  // Filter lists based on search and status badge
  const filteredArmada = armadaList.filter(item => {
    const matchesSearch = item.namaDriver.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.noKendaraan.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.lokasiSaatIni.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (statusFilter === 'Semua') return matchesSearch;
    return matchesSearch && item.status === statusFilter;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top filter section */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Monitoring Armada Real-Time</h2>
          <p className="text-xs text-slate-500 mt-1">Status dan koordinat logistik aktif seluruh armada operasional.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search bar */}
          <div className="relative rounded-xl shadow-xs w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:bg-white text-xs transition-all"
              placeholder="Cari Driver, No Plat..."
            />
          </div>

          {/* Filter Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="block w-full sm:w-44 py-2 px-3 border border-slate-200 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all cursor-pointer"
          >
            <option value="Semua">Semua Status</option>
            <option value="Normal">Normal</option>
            <option value="Dalam Perjalanan">Dalam Perjalanan</option>
            <option value="Mengalami Kendala">Mengalami Kendala</option>
          </select>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">No. Kendaraan</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Nama Driver</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Lokasi Saat Ini</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Kecepatan</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">ETA</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Progres</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Kondisi</th>
                <th scope="col" className="px-6 py-4 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {filteredArmada.length > 0 ? (
                filteredArmada.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-mono text-xs font-extrabold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                        {item.noKendaraan}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <img 
                          src={item.fotoDriver} 
                          alt={item.namaDriver} 
                          className="w-8 h-8 rounded-full object-cover ring-2 ring-slate-100"
                        />
                        <span className="text-xs font-bold text-slate-800">{item.namaDriver}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 max-w-[180px] truncate">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <span className="truncate" title={item.lokasiSaatIni}>{item.lokasiSaatIni}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase
                        ${item.status === 'Normal' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : ''}
                        ${item.status === 'Dalam Perjalanan' ? 'bg-orange-50 text-orange-700 border border-orange-100' : ''}
                        ${item.status === 'Mengalami Kendala' ? 'bg-rose-50 text-rose-700 border border-rose-100' : ''}
                      `}>
                        <span className={`h-1.5 w-1.5 rounded-full
                          ${item.status === 'Normal' ? 'bg-emerald-500 animate-pulse' : ''}
                          ${item.status === 'Dalam Perjalanan' ? 'bg-orange-500' : ''}
                          ${item.status === 'Mengalami Kendala' ? 'bg-rose-500 animate-bounce' : ''}
                        `} />
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-mono text-xs font-bold text-slate-700">{item.kecepatan} km/jam</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1 text-xs text-slate-700 font-medium">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        <span>{item.eta}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-28">
                        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                          <span>Progress</span>
                          <span className="font-bold text-slate-700 font-mono">{item.persentasePerjalanan}%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                          <div 
                            style={{ width: `${item.persentasePerjalanan}%` }} 
                            className={`h-full rounded-full transition-all duration-500
                              ${item.status === 'Mengalami Kendala' ? 'bg-rose-500' : 'bg-orange-500'}
                            `}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-xs text-slate-500 max-w-[120px] block truncate" title={item.kondisiArmada}>
                        {item.kondisiArmada}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => setSelectedArmada(item)}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-orange-600 hover:text-white text-slate-700 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                        >
                          Detail
                        </button>
                        {item.status === 'Mengalami Kendala' && (
                          <button
                            onClick={() => onOptimizeRoute(item.namaDriver)}
                            className="px-3 py-1.5 bg-orange-100 hover:bg-orange-200 text-orange-700 rounded-lg text-xs font-bold transition-all cursor-pointer"
                          >
                            Optimalkan
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="px-6 py-10 text-center text-slate-400 text-xs">
                    Tidak ada armada logistik yang cocok dengan pencarian Anda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Popup Modal Detail */}
      {selectedArmada && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-2xl max-w-2xl w-full overflow-hidden animate-scaleIn flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-2 text-slate-800">
                <User className="h-5 w-5 text-orange-600" />
                <span className="font-bold text-sm tracking-wide uppercase">Detail Operasional Driver</span>
              </div>
              <button 
                onClick={() => setSelectedArmada(null)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Profile card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                <div className="flex items-center gap-4">
                  <img 
                    src={selectedArmada.fotoDriver} 
                    alt={selectedArmada.namaDriver} 
                    className="w-16 h-16 rounded-xl object-cover ring-4 ring-orange-500/10 shrink-0"
                  />
                  <div>
                    <h3 className="text-base font-bold text-slate-800">{selectedArmada.namaDriver}</h3>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">{selectedArmada.noKendaraan} • {selectedArmada.kendaraan}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase
                        ${selectedArmada.status === 'Normal' ? 'bg-emerald-100 text-emerald-800' : ''}
                        ${selectedArmada.status === 'Dalam Perjalanan' ? 'bg-orange-100 text-orange-800' : ''}
                        ${selectedArmada.status === 'Mengalami Kendala' ? 'bg-rose-100 text-rose-800 animate-pulse' : ''}
                      `}>
                        {selectedArmada.status}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">ETA: {selectedArmada.eta}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 sm:text-right text-xs">
                  <div className="flex items-center sm:justify-end gap-1.5 text-slate-600">
                    <Phone className="h-3.5 w-3.5 text-slate-400" />
                    <span>0812-xxxx-7890</span>
                  </div>
                  <div className="text-slate-500">
                    Kondisi Mesin: <span className="font-semibold text-slate-700">{selectedArmada.kondisiArmada}</span>
                  </div>
                </div>
              </div>

              {/* Grid: Kendala & Catatan */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                  <span className="text-xs font-bold text-rose-600 flex items-center gap-1.5 uppercase tracking-wide mb-2">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    Kendala Yang Dialami
                  </span>
                  <p className="text-xs text-slate-700 font-medium leading-relaxed">
                    {selectedArmada.kendala === 'Nihil' ? 'Tidak ada kendala yang dilaporkan saat ini.' : selectedArmada.kendala}
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                  <span className="text-xs font-bold text-orange-600 flex items-center gap-1.5 uppercase tracking-wide mb-2">
                    <Info className="h-4 w-4 shrink-0" />
                    Catatan Driver
                  </span>
                  <p className="text-xs text-slate-700 italic leading-relaxed">
                    "{selectedArmada.catatanDriver}"
                  </p>
                </div>
              </div>

              {/* Riwayat Perjalanan (Timeline) */}
              <div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4">Riwayat Log Perjalanan Real-Time</h4>
                <div className="flow-root">
                  <ul className="-mb-8">
                    {selectedArmada.riwayatPerjalanan.map((step, idx) => (
                      <li key={idx}>
                        <div className="relative pb-8">
                          {idx !== selectedArmada.riwayatPerjalanan.length - 1 ? (
                            <span className="absolute top-4 left-3 -ml-px h-full w-0.5 bg-slate-100" aria-hidden="true" />
                          ) : null}
                          <div className="relative flex space-x-3 items-start">
                            <div className="shrink-0 pt-0.5">
                              <span className="h-6 w-6 rounded-full bg-slate-100 border-2 border-slate-300 flex items-center justify-center">
                                <span className="h-2 w-2 rounded-full bg-slate-600" />
                              </span>
                            </div>
                            <div className="flex-1 min-w-0 flex justify-between space-x-4">
                              <div>
                                <p className="text-xs font-bold text-slate-800">{step.aktivitas}</p>
                                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                  <MapPin className="h-3 w-3 text-slate-400" />
                                  <span>{step.lokasi}</span>
                                </p>
                              </div>
                              <div className="text-right text-xs whitespace-nowrap text-slate-400 font-mono">
                                {step.waktu}
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => setSelectedArmada(null)}
                className="px-4 py-2 border border-slate-200 text-slate-700 hover:bg-slate-100 rounded-xl text-xs font-semibold transition-all cursor-pointer"
              >
                Tutup
              </button>
              {selectedArmada.status === 'Mengalami Kendala' && (
                <button
                  onClick={() => {
                    onOptimizeRoute(selectedArmada.namaDriver);
                    setSelectedArmada(null);
                  }}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-orange-500/10 transition-all cursor-pointer flex items-center gap-1"
                >
                  <span>Mulai Optimasi Rute</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

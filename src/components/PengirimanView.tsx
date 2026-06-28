import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Calendar, 
  MapPin, 
  Clock, 
  TrendingUp, 
  User, 
  Hash,
  RefreshCw,
  Plus
} from 'lucide-react';
import { Pengiriman } from '../types';

interface PengirimanViewProps {
  pengirimanList: Pengiriman[];
}

export default function PengirimanView({ pengirimanList }: PengirimanViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [driverFilter, setDriverFilter] = useState('Semua');
  const [dateFilter, setDateFilter] = useState('Semua');

  // Extracts all unique driver names for filter option
  const uniqueDrivers = Array.from(new Set(pengirimanList.map(p => p.driver)));

  const filteredPengiriman = pengirimanList.filter(item => {
    const matchesSearch = item.noResi.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.tujuan.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'Semua' || item.status === statusFilter;
    const matchesDriver = driverFilter === 'Semua' || item.driver === driverFilter;
    
    // Simple mock date filter
    let matchesDate = true;
    if (dateFilter === 'Hari Ini') {
      matchesDate = item.waktuBerangkat !== '-';
    } else if (dateFilter === 'Kemarin') {
      matchesDate = item.status === 'Selesai';
    }

    return matchesSearch && matchesStatus && matchesDriver && matchesDate;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* KPI Top Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-3xs">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Paket</span>
          <span className="text-xl font-extrabold text-slate-900 mt-1 block">{pengirimanList.length} Resi</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-3xs">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Dalam Pengantaran</span>
          <span className="text-xl font-extrabold text-orange-600 mt-1 block">
            {pengirimanList.filter(p => p.status === 'Dalam Pengiriman').length} Resi
          </span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-3xs">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Tiba Tujuan</span>
          <span className="text-xl font-extrabold text-emerald-600 mt-1 block">
            {pengirimanList.filter(p => p.status === 'Selesai').length} Resi
          </span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-3xs">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Keterlambatan</span>
          <span className="text-xl font-extrabold text-rose-600 mt-1 block">
            {pengirimanList.filter(p => p.status === 'Terlambat').length} Resi
          </span>
        </div>
      </div>

      {/* Advanced Filter Box */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-50 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">Manajemen Pengiriman Barang</h2>
            <p className="text-xs text-slate-400">Pencarian resi pengiriman logistik aktif dan riwayat POD (Proof of Delivery).</p>
          </div>
          
          <button 
            onClick={() => {
              setSearchTerm('');
              setStatusFilter('Semua');
              setDriverFilter('Semua');
              setDateFilter('Semua');
            }}
            className="text-xs text-orange-600 hover:text-orange-700 font-bold transition-colors"
          >
            Reset Filter
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {/* Search resi/tujuan */}
          <div className="relative rounded-xl shadow-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-orange-500 focus:bg-white text-xs transition-all"
              placeholder="Cari No. Resi atau Tujuan..."
            />
          </div>

          {/* Filter Status */}
          <div className="flex flex-col">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="py-2 px-3 border border-slate-200 bg-slate-50 rounded-xl text-xs text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-orange-500 transition-all cursor-pointer font-medium"
            >
              <option value="Semua">Semua Status</option>
              <option value="Selesai">Selesai</option>
              <option value="Dalam Pengiriman">Dalam Pengiriman</option>
              <option value="Pending">Pending</option>
              <option value="Terlambat">Terlambat</option>
            </select>
          </div>

          {/* Filter Driver */}
          <div className="flex flex-col">
            <select
              value={driverFilter}
              onChange={(e) => setDriverFilter(e.target.value)}
              className="py-2 px-3 border border-slate-200 bg-slate-50 rounded-xl text-xs text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-orange-500 transition-all cursor-pointer font-medium"
            >
              <option value="Semua">Semua Driver</option>
              {uniqueDrivers.map((driver, idx) => (
                <option key={idx} value={driver}>{driver}</option>
              ))}
            </select>
          </div>

          {/* Filter Tanggal */}
          <div className="flex flex-col">
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="py-2 px-3 border border-slate-200 bg-slate-50 rounded-xl text-xs text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-orange-500 transition-all cursor-pointer font-medium"
            >
              <option value="Semua">Semua Tanggal</option>
              <option value="Hari Ini">Hari Ini</option>
              <option value="Kemarin">Kemarin (26 Juni)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">No. Resi / Kode</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Driver Penanggung</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Tujuan Akhir</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Waktu Berangkat</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Waktu Sampai</th>
                <th scope="col" className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Estimasi Tiba (ETA)</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {filteredPengiriman.length > 0 ? (
                filteredPengiriman.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-900">
                        <Hash className="h-3.5 w-3.5 text-slate-400" />
                        <span>{item.noResi}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-slate-100 text-[10px] font-bold flex items-center justify-center text-slate-600">
                          {item.driver.charAt(0)}
                        </div>
                        <span className="text-xs font-bold text-slate-800">{item.driver}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-xs text-slate-600 max-w-[200px] truncate">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <span className="truncate" title={item.tujuan}>{item.tujuan}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase
                        ${item.status === 'Selesai' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : ''}
                        ${item.status === 'Dalam Pengiriman' ? 'bg-sky-50 text-sky-700 border border-sky-100' : ''}
                        ${item.status === 'Pending' ? 'bg-slate-50 text-slate-600 border border-slate-200' : ''}
                        ${item.status === 'Terlambat' ? 'bg-rose-50 text-rose-700 border border-rose-100' : ''}
                      `}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs font-mono text-slate-600">
                      {item.waktuBerangkat}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs font-mono text-slate-600">
                      {item.waktuSampai}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1 text-xs font-semibold text-slate-800">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        <span>{item.eta}</span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-slate-400 text-xs">
                    Tidak ada data pengiriman logistik yang cocok dengan kriteria filter Anda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

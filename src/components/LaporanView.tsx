import React, { useState } from 'react';
import { 
  BarChart3, 
  FileDown, 
  CheckCircle, 
  Clock, 
  Fuel, 
  TrendingUp, 
  Info,
  Calendar,
  AlertCircle
} from 'lucide-react';

export default function LaporanView() {
  const [exportType, setExportType] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const handleExport = (type: 'pdf' | 'excel') => {
    setExportType(type);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setExportType(null);
            alert(`Laporan Bulanan Operasional Logistik berhasil diekspor sebagai berkas .${type === 'pdf' ? 'pdf' : 'xlsx'}!`);
          }, 400);
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  const reportItems = [
    { title: 'Total Pengiriman', value: '1,424 Trip', change: '+12%', isPositive: true, desc: 'Total akumulasi pengiriman sukses bulan ini' },
    { title: 'Pengiriman Tepat Waktu', value: '1,398 Trip', change: '98.2%', isPositive: true, desc: 'Persentase kesesuaian SLA rute tercepat' },
    { title: 'Pengiriman Terlambat', value: '26 Trip', change: '-4%', isPositive: false, desc: 'Akibat cuaca ekstrem & kemacetan tol luar kota' },
    { title: 'Efisiensi Waktu Rute', value: '28.4%', change: 'Terhemat', isPositive: true, desc: 'Peningkatan kecepatan tiba pasca optimasi SIMOR' },
    { title: 'Estimasi Penghematan BBM', value: '842.5 Liter', change: 'Rp 11.4M+', isPositive: true, desc: 'Tereduksi melalui pemilihan rute logistik alternatif' }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Welcome & Period header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Laporan & Analitik Kinerja Operasi</h2>
          <p className="text-xs text-slate-500 mt-1">Ringkasan SLA waktu tiba, konsumsi bahan bakar, dan pemanfaatan armada logistik.</p>
        </div>

        <div className="flex gap-2">
          {/* Export PDF */}
          <button 
            onClick={() => handleExport('pdf')}
            disabled={exportType !== null}
            className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-orange-500/10 cursor-pointer transition-all disabled:opacity-50"
          >
            <FileDown className="h-4 w-4" />
            <span>Export PDF</span>
          </button>

          {/* Export Excel */}
          <button 
            onClick={() => handleExport('excel')}
            disabled={exportType !== null}
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-200 cursor-pointer transition-all disabled:opacity-50"
          >
            <FileDown className="h-4 w-4" />
            <span>Export Excel</span>
          </button>
        </div>
      </div>

      {/* Export Loader Overlay */}
      {exportType && (
        <div className="p-4 bg-orange-50 rounded-xl border border-orange-100 space-y-2 animate-scaleIn max-w-xl mx-auto text-center">
          <span className="text-xs font-bold text-orange-800 uppercase block">Menyiapkan Berkas Ekspor...</span>
          <div className="flex items-center gap-4">
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
              <div style={{ width: `${progress}%` }} className="h-full bg-orange-500 rounded-full transition-all" />
            </div>
            <span className="text-xs font-mono font-bold text-slate-600 shrink-0">{progress}%</span>
          </div>
        </div>
      )}

      {/* Main Grid: Statistics summaries */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportItems.map((item, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{item.title}</span>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md leading-none
                  ${item.isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}
                >
                  {item.change}
                </span>
              </div>
              <p className="text-2xl font-black text-slate-800 font-sans tracking-tight pt-1">{item.value}</p>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed border-t border-slate-50 mt-4 pt-3">
              {item.desc}
            </p>
          </div>
        ))}

        {/* Efficiency Chart Highlight */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs lg:col-span-3">
          <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
            <TrendingUp className="h-4.5 w-4.5 text-orange-600" />
            <span>Persentase Keberhasilan Pengantaran Barang Bulanan</span>
          </h3>

          <div className="space-y-4">
            {/* Visual Bar Graph */}
            <div className="flex h-32 items-end justify-between border-b border-slate-100 px-4 pb-2 pt-4 relative">
              <div className="absolute inset-x-0 top-1/2 border-t border-slate-50 border-dashed" />
              
              {['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni'].map((bln, i) => {
                const values = [75, 82, 88, 91, 95, 98.2];
                const activeVal = values[i];
                return (
                  <div key={i} className="flex flex-col items-center flex-1 group">
                    <div className="w-8 bg-orange-100 hover:bg-orange-500 rounded-t-lg transition-all relative flex flex-col justify-end group cursor-pointer" style={{ height: `${activeVal}%` }}>
                      <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-bold px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {activeVal}%
                      </span>
                      <div className="h-1.5 w-full bg-orange-600 rounded-t-lg" />
                    </div>
                    <span className="text-[10px] text-slate-500 font-semibold mt-2">{bln}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-start gap-2.5 text-xs text-slate-500 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
              <Info className="h-4.5 w-4.5 text-orange-600 shrink-0 mt-0.5" />
              <span>
                Statistik di atas dihitung berdasarkan integrasi telemetri GPS aktif seluruh kendaraan PT. SIMOR Solusi Logistik Indonesia periode Semester 1 2026.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

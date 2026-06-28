import React, { useState } from 'react';
import { 
  Truck, 
  Activity, 
  Compass, 
  AlertTriangle, 
  TrendingUp, 
  CheckCircle2, 
  Clock3, 
  Fuel, 
  ArrowUpRight, 
  ArrowDownRight,
  RefreshCw,
  Clock,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { Armada, Pengiriman } from '../types';

interface DashboardViewProps {
  armadaList: Armada[];
  pengirimanList: Pengiriman[];
  onNavigate: (tabId: string) => void;
  activities: { id: string; waktu: string; tipe: string; pesan: string; iconType: string }[];
}

export default function DashboardView({ 
  armadaList, 
  pengirimanList, 
  onNavigate,
  activities 
}: DashboardViewProps) {
  
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Calculates metrics
  const totalArmada = armadaList.length;
  const armadaAktif = armadaList.filter(a => a.status !== 'Mengalami Kendala' && a.persentasePerjalanan < 100).length;
  const armadaSedangMengirim = armadaList.filter(a => a.persentasePerjalanan > 0 && a.persentasePerjalanan < 100).length;
  const armadaKendala = armadaList.filter(a => a.status === 'Mengalami Kendala').length;
  
  const pengirimanHariIni = pengirimanList.length;
  const pengirimanSelesai = pengirimanList.filter(p => p.status === 'Selesai').length;
  const pengirimanTerlambat = pengirimanList.filter(p => p.status === 'Terlambat').length;
  const estimasiPenghematanBBM = "34.5 Liter"; // Mocked dynamic total metric

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 750);
  };

  // SVG Chart 1 Data: Pengiriman Harian (7 Days)
  const daliyDeliveryData = [
    { day: 'Sen', value: 32 },
    { day: 'Sel', value: 45 },
    { day: 'Rab', value: 38 },
    { day: 'Kam', value: 52 },
    { day: 'Jum', value: 61 },
    { day: 'Sab', value: 42 },
    { day: 'Min', value: 25 },
  ];
  const maxVal = 70;

  // SVG Chart 2 Data: Status Armada Breakdown
  const statusArmadaData = [
    { label: 'Normal / Lancar', count: 3, color: 'bg-emerald-500', fill: '#10b981' },
    { label: 'Dalam Perjalanan', count: 4, color: 'bg-orange-500', fill: '#f97316' },
    { label: 'Mengalami Kendala', count: 1, color: 'bg-rose-500', fill: '#f43f5e' },
  ];

  // SVG Chart 3 Data: Efisiensi Rute (Durasi Lama vs Baru)
  const ruteEfisiensi = [
    { rute: 'Sudirman Ritel', original: 80, optimized: 32 },
    { rute: 'Bekasi Industrial', original: 55, optimized: 35 },
    { rute: 'BSD Serpong', original: 70, optimized: 40 },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Welcome Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Utama SIMOR</h1>
          <p className="text-sm text-slate-500 mt-1">
            Pantau dan optimalkan rute armada logistik PT. SIMOR secara real-time.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? 'Memperbarui...' : 'Perbarui Data'}</span>
          </button>
          
          <div className="bg-orange-50 text-orange-700 px-4 py-2 rounded-xl text-xs font-mono font-bold border border-orange-100 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-orange-600 animate-pulse" />
            LIVE: 27 Jun 2026 23:06
          </div>
        </div>
      </div>

      {/* KPI 8 Card Grid */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Armada */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Armada</span>
            <div className="p-2.5 bg-slate-50 text-slate-600 rounded-xl group-hover:bg-slate-100 transition-colors">
              <Truck className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{totalArmada}</span>
            <span className="text-slate-400 text-xs">Unit</span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-50 flex items-center justify-between text-[11px] text-slate-400">
            <span>Kapasitas penuh</span>
            <button onClick={() => onNavigate('kendaraan')} className="text-orange-600 hover:underline font-medium">Lihat List</button>
          </div>
        </div>

        {/* Card 2: Armada Aktif */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Armada Aktif</span>
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
              <Activity className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{armadaAktif}</span>
            <span className="text-slate-400 text-xs">Unit</span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-50 flex items-center text-[11px] text-emerald-600 font-medium">
            <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
            <span>92% Efektivitas Operasi</span>
          </div>
        </div>

        {/* Card 3: Armada Mengirim */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Sedang Mengirim</span>
            <div className="p-2.5 bg-sky-50 text-sky-600 rounded-xl">
              <Compass className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{armadaSedangMengirim}</span>
            <span className="text-slate-400 text-xs">Unit</span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-50 flex items-center justify-between text-[11px] text-slate-400">
            <span>Dalam rute logistik</span>
            <button onClick={() => onNavigate('monitoring')} className="text-sky-600 hover:underline font-medium">Detail Rute</button>
          </div>
        </div>

        {/* Card 4: Armada Kendala */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Armada Terkendala</span>
            <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl">
              <AlertTriangle className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-rose-600">{armadaKendala}</span>
            <span className="text-slate-400 text-xs">Unit</span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-50 flex items-center justify-between text-[11px]">
            <span className="text-rose-500 font-medium">1 Butuh Optimasi Rute</span>
            <button onClick={() => onNavigate('optimasi')} className="text-orange-600 hover:underline font-bold">Optimalkan Rute</button>
          </div>
        </div>

        {/* Card 5: Pengiriman Hari Ini */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pengiriman Hari Ini</span>
            <div className="p-2.5 bg-orange-50 text-orange-600 rounded-xl">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{pengirimanHariIni}</span>
            <span className="text-slate-400 text-xs">Resi</span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-50 flex items-center text-[11px] text-orange-600 font-medium">
            <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
            <span>+14.2% dibanding kemarin</span>
          </div>
        </div>

        {/* Card 6: Pengiriman Selesai */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Selesai Dikirim</span>
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{pengirimanSelesai}</span>
            <span className="text-slate-400 text-xs">Resi</span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-50 flex items-center text-[11px] text-emerald-600">
            <span>Tanda terima & segel aman</span>
          </div>
        </div>

        {/* Card 7: Pengiriman Terlambat */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Terlambat / Delay</span>
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
              <Clock3 className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-amber-600">{pengirimanTerlambat}</span>
            <span className="text-slate-400 text-xs">Resi</span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-50 flex items-center text-[11px] text-amber-600 font-medium">
            <span>Akibat kemacetan fatal</span>
          </div>
        </div>

        {/* Card 8: Estimasi Penghematan BBM */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Penghematan BBM</span>
            <div className="p-2.5 bg-orange-100 text-orange-700 rounded-xl">
              <Fuel className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-orange-600">{estimasiPenghematanBBM}</span>
            <span className="text-slate-400 text-xs">Kalkulasi Hari Ini</span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-50 flex items-center text-[11px] text-emerald-600 font-medium">
            <ArrowDownRight className="h-3.5 w-3.5 mr-0.5" />
            <span>Reduksi emisi karbon 18%</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Grafik Pengiriman Harian */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Tren Pengiriman Mingguan</h3>
              <p className="text-xs text-slate-400">Volume pengiriman sukses per hari</p>
            </div>
            <span className="text-xs font-mono font-bold bg-orange-50 text-orange-600 px-2.5 py-1 rounded-lg">Hari Ini: 42</span>
          </div>
          
          {/* Custom SVG Line Chart */}
          <div className="flex-1 min-h-[180px] flex items-end justify-between px-2 pt-4 pb-2 border-b border-slate-100 relative">
            {/* Grid Lines */}
            <div className="absolute inset-x-0 top-1/4 border-t border-slate-50 border-dashed pointer-events-none" />
            <div className="absolute inset-x-0 top-2/4 border-t border-slate-50 border-dashed pointer-events-none" />
            <div className="absolute inset-x-0 top-3/4 border-t border-slate-50 border-dashed pointer-events-none" />
            
            {daliyDeliveryData.map((data, i) => {
              const heightPct = (data.value / maxVal) * 100;
              return (
                <div key={i} className="flex flex-col items-center flex-1 group z-10">
                  <div className="relative w-full flex justify-center">
                    {/* Bar and tooltip */}
                    <div 
                      style={{ height: `${heightPct * 1.3}px` }} 
                      className="w-7 bg-orange-500/10 hover:bg-orange-500 rounded-t-md transition-all relative flex flex-col justify-end group cursor-pointer"
                    >
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                        {data.value} Resi
                      </div>
                      {/* Active highlight inside bar */}
                      <div className="h-1.5 w-full bg-orange-500 rounded-t-md" />
                    </div>
                  </div>
                  <span className="text-xs font-medium text-slate-500 mt-2 font-mono">{data.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 2: Grafik Status Armada */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Breakdown Status Armada</h3>
              <p className="text-xs text-slate-400">Distribusi real-time kondisi jalan</p>
            </div>
          </div>
          
          <div className="flex-1 flex flex-col justify-center items-center py-4">
            {/* Custom Circular Donut SVG Chart */}
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Circle 1 - Normal (50%) */}
                <circle 
                  cx="50" cy="50" r="40" 
                  fill="transparent" 
                  stroke="#e2e8f0" 
                  strokeWidth="10" 
                />
                <circle 
                  cx="50" cy="50" r="40" 
                  fill="transparent" 
                  stroke="#10b981" 
                  strokeWidth="10" 
                  strokeDasharray="251.2"
                  strokeDashoffset="75.36" // 70%
                />
                {/* Circle 2 - Transit (20%) */}
                <circle 
                  cx="50" cy="50" r="40" 
                  fill="transparent" 
                  stroke="#f97316" 
                  strokeWidth="10" 
                  strokeDasharray="251.2"
                  strokeDashoffset="180.96" // Starts further
                  className="origin-center rotate-45"
                />
                {/* Circle 3 - Issue (10%) */}
                <circle 
                  cx="50" cy="50" r="40" 
                  fill="transparent" 
                  stroke="#f43f5e" 
                  strokeWidth="10" 
                  strokeDasharray="251.2"
                  strokeDashoffset="226.08" // Small wedge
                  className="origin-center rotate-180"
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-3xl font-extrabold text-slate-900">{totalArmada}</span>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Total Unit</p>
              </div>
            </div>

            {/* Labels */}
            <div className="grid grid-cols-3 gap-2 w-full mt-4 text-center">
              {statusArmadaData.map((s, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className={`h-2.5 w-2.5 rounded-full ${s.color}`} />
                    <span className="text-xs font-bold text-slate-700">{s.count}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 truncate w-20 block">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart 3: Grafik Efisiensi Rute */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Efisiensi Optimasi Rute</h3>
              <p className="text-xs text-slate-400">Durasi tempuh (menit) Sebelum vs Sesudah</p>
            </div>
            <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">Terhemat 48%</span>
          </div>

          <div className="flex-1 flex flex-col justify-around py-2">
            {ruteEfisiensi.map((r, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-700">{r.rute}</span>
                  <span className="text-slate-500 font-mono text-[11px]">{r.original}m → <span className="text-orange-600 font-bold">{r.optimized}m</span></span>
                </div>
                {/* Horizontal progress visualization */}
                <div className="h-6 w-full bg-slate-100 rounded-lg overflow-hidden flex items-center relative">
                  <div 
                    style={{ width: `${(r.original / 100) * 100}%` }} 
                    className="h-full bg-slate-300 absolute left-0 top-0 opacity-40" 
                  />
                  <div 
                    style={{ width: `${(r.optimized / 100) * 100}%` }} 
                    className="h-full bg-orange-500 absolute left-0 top-0 rounded-r-md transition-all" 
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center text-[9px] font-bold text-slate-600 z-10">
                    Sistem SIMOR: Terhemat {Math.round((1 - r.optimized / r.original) * 100)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Panel: Recent Activity & Quick Navigation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity Log */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs lg:col-span-2">
          <div className="flex items-center justify-between mb-4 border-b border-slate-50 pb-3">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Clock className="h-4.5 w-4.5 text-orange-600" />
              <span>Aktivitas Terbaru Armada</span>
            </h3>
            <span className="text-xs text-slate-400">Diperbarui real-time</span>
          </div>

          <div className="flow-root">
            <ul className="-mb-8">
              {activities.map((act, actIdx) => (
                <li key={act.id}>
                  <div className="relative pb-8">
                    {actIdx !== activities.length - 1 ? (
                      <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-slate-100" aria-hidden="true" />
                    ) : null}
                    <div className="relative flex space-x-3">
                      <div>
                        <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white
                          ${act.iconType === 'start' ? 'bg-sky-50 text-sky-600' : ''}
                          ${act.iconType === 'success' ? 'bg-emerald-50 text-emerald-600' : ''}
                          ${act.iconType === 'warning' ? 'bg-rose-50 text-rose-600' : ''}
                          ${act.iconType === 'route' ? 'bg-orange-50 text-orange-600' : ''}
                        `}>
                          {act.iconType === 'start' && <Compass className="h-4.5 w-4.5" />}
                          {act.iconType === 'success' && <CheckCircle2 className="h-4.5 w-4.5" />}
                          {act.iconType === 'warning' && <AlertTriangle className="h-4.5 w-4.5" />}
                          {act.iconType === 'route' && <MapPin className="h-4.5 w-4.5" />}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0 pt-1.5 flex justify-between space-x-4">
                        <div>
                          <p className="text-sm text-slate-700 font-medium">
                            {act.pesan}
                          </p>
                        </div>
                        <div className="text-right text-xs whitespace-nowrap text-slate-400 font-mono font-medium">
                          {act.waktu}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quick Operations panel */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-900 mb-2">Simulasi Operasional</h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Sebagai Admin Operasional, Anda dapat dengan mudah melakukan optimasi rute bagi armada yang macet atau mendistribusikan data pengiriman baru.
            </p>

            <div className="space-y-3">
              <button 
                onClick={() => onNavigate('optimasi')}
                className="w-full flex items-center justify-between p-3.5 bg-orange-50/50 hover:bg-orange-50 text-orange-700 border border-orange-100 rounded-xl font-semibold text-sm transition-all text-left cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <Compass className="h-4.5 w-4.5" />
                  <span>Optimalkan Rute Driver Macet</span>
                </div>
                <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </button>

              <button 
                onClick={() => onNavigate('upload')}
                className="w-full flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl font-semibold text-sm transition-all text-left cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <RefreshCw className="h-4.5 w-4.5" />
                  <span>Impor Excel & Generate Rute</span>
                </div>
                <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">SLA Pengiriman</span>
              <span className="text-lg font-extrabold text-emerald-600">98.2%</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Tepat Waktu</span>
              <span className="text-xs font-bold text-slate-700">182 / 185 Unit</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

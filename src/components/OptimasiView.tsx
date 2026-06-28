import React, { useState } from 'react';
import { 
  Navigation, 
  MapPin, 
  Clock, 
  Compass, 
  Send, 
  RefreshCw, 
  AlertTriangle, 
  Gauge, 
  Fuel, 
  CheckCircle2, 
  ArrowRight,
  Info
} from 'lucide-react';
import { OptimasiRute } from '../types';

interface OptimasiViewProps {
  optimasiList: OptimasiRute[];
  onTriggerOptimization: (routeId: string) => void;
  onSendRouteToDriver: (routeId: string) => void;
  selectedDriverPreset?: string; // Optional filter from monitoring view redirect
}

export default function OptimasiView({ 
  optimasiList, 
  onTriggerOptimization, 
  onSendRouteToDriver,
  selectedDriverPreset
}: OptimasiViewProps) {
  
  const [activeRouteId, setActiveRouteId] = useState<string>(
    selectedDriverPreset 
      ? (optimasiList.find(o => o.driver.toLowerCase().includes(selectedDriverPreset.toLowerCase()))?.id || optimasiList[0]?.id)
      : (optimasiList[0]?.id || '')
  );
  
  const [calculatingId, setCalculatingId] = useState<string | null>(null);
  const [sendingId, setSendingId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const currentRoute = optimasiList.find(o => o.id === activeRouteId) || optimasiList[0];

  const handleRunOptimization = (id: string) => {
    setCalculatingId(id);
    setTimeout(() => {
      onTriggerOptimization(id);
      setCalculatingId(null);
      setToastMessage(`Sistem cerdas SIMOR berhasil menemukan rute alternatif tercepat untuk Driver ${currentRoute?.driver}!`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 4000);
    }, 1500); // Premium calculator delay feel
  };

  const handleSendRoute = (id: string) => {
    setSendingId(id);
    setTimeout(() => {
      onSendRouteToDriver(id);
      setSendingId(null);
      setToastMessage(`Rute Logistik Teroptimasi berhasil dikirim via WhatsApp & SIMOR Driver App ke ${currentRoute?.driver}!`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 4000);
    }, 1000);
  };

  return (
    <div className="space-y-6 animate-fadeIn relative">
      
      {/* SUCCESS TOAST NOTIFICATION */}
      {showToast && (
        <div className="fixed top-5 right-5 z-50 bg-slate-900 text-white px-5 py-4 rounded-xl shadow-2xl border border-orange-500 flex items-center gap-3 animate-slideIn">
          <div className="bg-orange-500 p-1.5 rounded-lg text-white">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-400">Notifikasi Sistem</p>
            <p className="text-xs text-slate-200 mt-0.5 font-medium">{toastMessage}</p>
          </div>
        </div>
      )}

      {/* Top Welcome Panel */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Sistem Optimasi Rute (SIMOR AI Route)</h2>
          <p className="text-xs text-slate-500 mt-1">Hindari kemacetan Jakarta dengan algoritma rute dinamis real-time.</p>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => {
              setToastMessage("Berhasil mensinkronisasi data satelit lalu lintas Jakarta.");
              setShowToast(true);
              setTimeout(() => setShowToast(false), 2000);
            }} 
            className="flex items-center gap-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Refresh Satelit</span>
          </button>
        </div>
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Route Lists & Comparisons */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Daftar Rute Butuh Optimasi</h3>
            
            <div className="space-y-2">
              {optimasiList.map((route) => (
                <button
                  key={route.id}
                  onClick={() => setActiveRouteId(route.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer
                    ${activeRouteId === route.id 
                      ? 'bg-orange-50 border-orange-200 ring-2 ring-orange-500/10' 
                      : 'bg-white border-slate-100 hover:bg-slate-50/50'
                    }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-slate-800">{route.driver}</span>
                      {route.teroptimasi ? (
                        <span className="text-[9px] font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded leading-none">TEROPTIMASI</span>
                      ) : (
                        <span className="text-[9px] font-bold bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded leading-none flex items-center gap-0.5 animate-pulse">
                          <AlertTriangle className="h-2 w-2" /> MACET
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 truncate flex items-center gap-1">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span>{route.lokasiAwal} → {route.tujuan}</span>
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Selected Route Info Detail */}
          {currentRoute && (
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
              <div className="border-b border-slate-50 pb-3">
                <span className="text-[10px] text-orange-600 font-extrabold uppercase tracking-widest">Detail Perjalanan & Kinerja</span>
                <h4 className="text-base font-bold text-slate-800 mt-1">{currentRoute.driver}</h4>
              </div>

              {/* Path nodes */}
              <div className="space-y-3.5 relative">
                <div className="absolute left-3.5 top-2.5 bottom-2.5 w-0.5 bg-dashed bg-slate-200" />
                
                <div className="flex gap-3 relative z-10">
                  <span className="h-7.5 w-7.5 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs shrink-0 border border-slate-200">A</span>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase leading-none block">Lokasi Awal</span>
                    <span className="text-xs font-bold text-slate-700 mt-0.5 block">{currentRoute.lokasiAwal}</span>
                  </div>
                </div>

                <div className="flex gap-3 relative z-10">
                  <span className="h-7.5 w-7.5 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-md shadow-orange-500/10">B</span>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase leading-none block">Tujuan Akhir Pengiriman</span>
                    <span className="text-xs font-bold text-slate-700 mt-0.5 block">{currentRoute.tujuan}</span>
                  </div>
                </div>
              </div>

              {/* Delivery point density */}
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs text-slate-600">
                <span className="font-medium">Kerapatan Titik Bongkar:</span>
                <span className="font-extrabold text-slate-800 font-mono bg-white px-2.5 py-1 rounded-md border border-slate-200">{currentRoute.jumlahTitik} Drop Points</span>
              </div>

              {/* Comparative Stats (Before vs After) */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Bandingkan Hasil Optimasi</span>
                
                <div className="grid grid-cols-2 gap-3">
                  {/* Before */}
                  <div className="p-3 bg-rose-50/50 border border-rose-100 rounded-xl space-y-1.5">
                    <span className="text-[9px] font-bold text-rose-600 uppercase">Rute Normal / Macet</span>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Estimasi Waktu</span>
                      <span className="text-xs font-bold text-rose-700 font-mono">{currentRoute.estimasiWaktuOriginal}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Estimasi Jarak</span>
                      <span className="text-xs font-bold text-slate-600 font-mono">{currentRoute.estimasiJarakOriginal}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Konsumsi BBM</span>
                      <span className="text-xs font-bold text-slate-600 font-mono">{currentRoute.bbmOriginal}</span>
                    </div>
                  </div>

                  {/* After */}
                  <div className={`p-3 border rounded-xl space-y-1.5 transition-all
                    ${currentRoute.teroptimasi 
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                      : 'bg-slate-50/30 border-slate-100 text-slate-400'
                    }`}
                  >
                    <span className={`text-[9px] font-bold uppercase block
                      ${currentRoute.teroptimasi ? 'text-emerald-600' : 'text-slate-400'}
                    `}>
                      Rute Cerdas SIMOR
                    </span>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Estimasi Waktu</span>
                      <span className={`text-xs font-mono block ${currentRoute.teroptimasi ? 'font-extrabold text-emerald-700' : ''}`}>
                        {currentRoute.teroptimasi ? currentRoute.estimasiWaktuOptimized : '--'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Estimasi Jarak</span>
                      <span className={`text-xs font-mono block ${currentRoute.teroptimasi ? 'font-extrabold text-slate-700' : ''}`}>
                        {currentRoute.teroptimasi ? currentRoute.estimasiJarakOptimized : '--'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Konsumsi BBM</span>
                      <span className={`text-xs font-mono block ${currentRoute.teroptimasi ? 'font-extrabold text-slate-700' : ''}`}>
                        {currentRoute.teroptimasi ? currentRoute.bbmOptimized : '--'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => handleRunOptimization(currentRoute.id)}
                  disabled={calculatingId !== null || currentRoute.teroptimasi}
                  className="py-3 px-4 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-bold shadow-md shadow-orange-500/10 cursor-pointer disabled:opacity-50 transition-all flex items-center justify-center gap-1.5"
                >
                  {calculatingId === currentRoute.id ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Menghitung...</span>
                    </>
                  ) : currentRoute.teroptimasi ? (
                    'Rute Teroptimasi'
                  ) : (
                    <>
                      <Compass className="h-4 w-4" />
                      <span>Optimasi Rute</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleSendRoute(currentRoute.id)}
                  disabled={sendingId !== null || !currentRoute.teroptimasi}
                  className="py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-500/10 cursor-pointer disabled:opacity-50 transition-all flex items-center justify-center gap-1.5"
                >
                  {sendingId === currentRoute.id ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Mengirim...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Kirim ke Driver</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          )}
        </div>

        {/* Right Side: High Fidelity Simulated Route Map using SVG vector and animations */}
        <div className="lg:col-span-7">
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs h-full flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-slate-50 pb-3 mb-4">
              <div>
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Navigation className="h-4.5 w-4.5 text-orange-600" />
                  <span>Visualisasi Peta Optimasi (SIMOR LiveMap)</span>
                </h3>
                <p className="text-xs text-slate-400">Peta interaktif rute distribusi logistik</p>
              </div>

              {/* Map Legend */}
              <div className="flex gap-4 text-[10px] font-bold">
                <div className="flex items-center gap-1">
                  <span className="h-1.5 w-4 bg-rose-500 rounded-xs" />
                  <span className="text-slate-500">Macet Parah</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-1.5 w-4 bg-emerald-500 rounded-xs" />
                  <span className="text-slate-500">Rute Cerdas</span>
                </div>
              </div>
            </div>

            {/* Map Simulator Stage */}
            <div className="bg-slate-950 rounded-2xl p-4 flex-1 min-h-[360px] relative overflow-hidden flex items-center justify-center">
              
              {/* Background Map Grid Pattern */}
              <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:24px_24px]" />
              
              {/* Animated Satellites / Radar Waves */}
              <div className="absolute top-1/4 left-1/3 w-32 h-32 rounded-full border border-orange-500/10 animate-ping duration-3000 pointer-events-none" />

              {/* Vector Map Elements */}
              <svg className="w-full h-full min-h-[320px] max-h-[420px]" viewBox="0 0 500 400" fill="none">
                
                {/* Simulated Landmarks/Road outlines */}
                <path d="M 50 150 L 450 150" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
                <path d="M 250 50 L 250 350" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
                <path d="M 120 50 L 380 350" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
                
                {/* Landmark Texts */}
                <text x="70" y="140" fill="#475569" fontSize="10" fontWeight="bold">Tanjung Priok</text>
                <text x="320" y="100" fill="#475569" fontSize="10" fontWeight="bold">Sunter Hub</text>
                <text x="80" y="320" fill="#475569" fontSize="10" fontWeight="bold">Kuningan Sudirman</text>
                <text x="350" y="330" fill="#475569" fontSize="10" fontWeight="bold">Cikarang Barat</text>

                {/* ORIGINAL / RED DOTTED PATH (CONGESTED) */}
                <path 
                  d="M 100 280 Q 200 280 250 150 T 400 150" 
                  stroke="#ef4444" 
                  strokeWidth="4" 
                  strokeDasharray="6,6" 
                  strokeLinecap="round"
                />
                
                {/* OPTIMIZED / GLOWING EMERALD PATH */}
                {currentRoute?.teroptimasi && (
                  <>
                    <path 
                      d="M 100 280 C 150 200, 300 320, 400 150" 
                      stroke="#10b981" 
                      strokeWidth="5" 
                      strokeLinecap="round"
                      className="animate-pulse"
                    />
                    {/* Pulsing light particle moving along the route */}
                    <circle cx="210" cy="235" r="5" fill="#34d399" className="animate-ping" />
                  </>
                )}

                {/* Node A (Start) */}
                <circle cx="100" cy="280" r="12" fill="#1e293b" stroke="#f97316" strokeWidth="3" />
                <text x="96" y="284" fill="#ffffff" fontSize="11" fontWeight="extrabold">A</text>

                {/* Node B (End) */}
                <circle cx="400" cy="150" r="12" fill="#ea580c" stroke="#ffffff" strokeWidth="2" />
                <text x="396" y="154" fill="#ffffff" fontSize="11" fontWeight="extrabold">B</text>

                {/* Congestion Hotspot Marker */}
                {!currentRoute?.teroptimasi && (
                  <g transform="translate(230, 200)" className="animate-bounce">
                    <circle cx="0" cy="0" r="18" fill="#ef4444" fillOpacity="0.2" />
                    <circle cx="0" cy="0" r="10" fill="#ef4444" fillOpacity="0.5" />
                    <path d="M -4 4 L 4 4 L 0 -4 Z" fill="#ffffff" />
                  </g>
                )}
              </svg>

              {/* Real-time coordinates overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/95 border border-slate-800 p-3 rounded-xl flex items-center justify-between text-[11px] font-mono text-slate-400">
                <div className="flex gap-4">
                  <span>GPS: 6.2088° S, 106.8456° E</span>
                  <span className="text-orange-500 font-bold">API: Satelit-SIMOR-V4</span>
                </div>
                <div className="text-right">
                  {currentRoute?.teroptimasi ? (
                    <span className="text-emerald-500 font-bold">● RUTE AKTIF DIKIRIM</span>
                  ) : (
                    <span className="text-rose-500 font-bold">▲ BOTTLENECK TERDETEKSI</span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-start gap-2.5 text-xs text-slate-500">
              <Info className="h-4.5 w-4.5 text-orange-500 shrink-0 mt-0.5" />
              <span>
                SIMOR AI secara dinamis memetakan rute logistik berdasarkan volume kemacetan Jakarta TomTom API & Google Maps Engine yang di-proxy-kan secara berkala.
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Menu, Truck, LogOut, Bell, Compass } from 'lucide-react';

// Models & Data
import { 
  Armada, 
  Driver, 
  Kendaraan, 
  Pengiriman, 
  Notifikasi, 
  OptimasiRute 
} from './types';
import { 
  initialArmadaList, 
  initialDriverList, 
  initialKendaraanList, 
  initialPengirimanList, 
  initialNotifikasiList, 
  initialOptimasiRuteList 
} from './dummyData';

// Component Views
import LoginView from './components/LoginView';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import MonitoringView from './components/MonitoringView';
import OptimasiView from './components/OptimasiView';
import DriverView from './components/DriverView';
import KendaraanView from './components/KendaraanView';
import PengirimanView from './components/PengirimanView';
import UploadView from './components/UploadView';
import NotifikasiView from './components/NotifikasiView';
import LaporanView from './components/LaporanView';
import PengaturanView from './components/PengaturanView';

export default function App() {
  // Session / Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Navigation active tab
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Dynamic entity lists
  const [armadaList, setArmadaList] = useState<Armada[]>(initialArmadaList);
  const [driverList, setDriverList] = useState<Driver[]>(initialDriverList);
  const [kendaraanList] = useState<Kendaraan[]>(initialKendaraanList);
  const [pengirimanList, setPengirimanList] = useState<Pengiriman[]>(initialPengirimanList);
  const [notifikasiList, setNotifikasiList] = useState<Notifikasi[]>(initialNotifikasiList);
  const [optimasiList, setOptimasiList] = useState<OptimasiRute[]>(initialOptimasiRuteList);

  // Redirect parameter for optimasi view (useful when clicking "Optimalkan" from monitoring)
  const [selectedDriverPreset, setSelectedDriverPreset] = useState<string | undefined>(undefined);

  // Recent Activity Feed
  const [activities, setActivities] = useState([
    { id: '1', waktu: '10 Mnt yang lalu', tipe: 'warning', pesan: 'Driver Andi Wijaya melaporkan radiator bocor & overheat.', iconType: 'warning' },
    { id: '2', waktu: '35 Mnt yang lalu', tipe: 'start', pesan: 'Driver Budi Santoso memulai perjalanan dari Pool Cakung.', iconType: 'start' },
    { id: '3', waktu: '1 Jam yang lalu', tipe: 'success', pesan: 'Driver Eko Prasetyo menyelesaikan pengantaran di Sunter.', iconType: 'success' },
    { id: '4', waktu: '3 Jam yang lalu', tipe: 'route', pesan: 'Admin mendistribusikan rute pengantaran baru area Serpong.', iconType: 'route' }
  ]);

  // Unread counts
  const unreadNotificationsCount = notifikasiList.filter(n => !n.dibaca).length;

  // CALLBACK: Run optimization calculations (original vs optimized)
  const handleTriggerOptimization = (routeId: string) => {
    setOptimasiList(prev => prev.map(o => o.id === routeId ? { ...o, teroptimasi: true } : o));
  };

  // CALLBACK: Dispatches rutes to driver, clears their issues & updates dashboard telemetry
  const handleSendRouteToDriver = (routeId: string) => {
    const route = optimasiList.find(o => o.id === routeId);
    if (!route) return;

    // 1. Mark as optimized
    setOptimasiList(prev => prev.map(o => o.id === routeId ? { ...o, teroptimasi: true } : o));

    // 2. Resolve issue in ArmadaList & update destination ETA
    setArmadaList(prev => prev.map(a => {
      if (a.namaDriver === route.driver) {
        return {
          ...a,
          status: 'Dalam Perjalanan',
          kecepatan: 55,
          eta: `${route.estimasiWaktuOptimized} (Teroptimasi)`,
          persentasePerjalanan: 60,
          kondisiArmada: 'Kembali Stabil (Mengikuti Rute SIMOR)',
          kendala: 'Nihil',
          catatanDriver: 'Mengemudi dengan aman menggunakan rute pintas.'
        };
      }
      return a;
    }));

    // 3. Update the matching pengiriman status to normal / dalam pengiriman
    setPengirimanList(prev => prev.map(p => {
      if (p.driver === route.driver) {
        return {
          ...p,
          status: 'Dalam Pengiriman',
          eta: `${route.estimasiWaktuOptimized} (Alternatif)`
        };
      }
      return p;
    }));

    // 4. Inject a new SUCCESS notification
    const newNotification: Notifikasi = {
      id: `NOTIF-${Date.now()}`,
      tipe: 'success',
      pesan: `Rute Logistik Cerdas SIMOR berhasil dikirimkan ke Driver ${route.driver}. Menghemat BBM hingga 48%.`,
      waktu: 'Baru saja',
      dibaca: false
    };
    setNotifikasiList(prev => [newNotification, ...prev]);

    // 5. Log a new dashboard activity item
    const newActivity = {
      id: `ACT-${Date.now()}`,
      waktu: 'Baru saja',
      tipe: 'route',
      pesan: `Admin mengirimkan rute alternatif optimal ke Driver ${route.driver}.`,
      iconType: 'route'
    };
    setActivities(prev => [newActivity, ...prev]);
  };

  // CALLBACK: Simulates excel file import. Appends newly parsed rows into deliveries
  const handleImportSuccess = (newRows: any[]) => {
    const newlyMappedRows: Pengiriman[] = newRows.map((r, idx) => ({
      id: `P-IMPORT-${idx}-${Date.now()}`,
      noResi: r.resi,
      driver: r.driver,
      tujuan: r.tujuan,
      status: 'Dalam Pengiriman',
      eta: r.eta,
      waktuBerangkat: '14:30',
      waktuSampai: '-'
    }));

    setPengirimanList(prev => [...newlyMappedRows, ...prev]);

    // Insert alert
    const importNotif: Notifikasi = {
      id: `NOTIF-IMP-${Date.now()}`,
      tipe: 'success',
      pesan: `Sukses mengimpor ${newRows.length} data pengantaran baru dan mendaftarkannya ke sistem rute.`,
      waktu: 'Baru saja',
      dibaca: false
    };
    setNotifikasiList(prev => [importNotif, ...prev]);
  };

  // CALLBACK: Nonaktifkan / aktifkan driver status
  const handleToggleDriverStatus = (id: string) => {
    setDriverList(prev => prev.map(d => {
      if (d.id === id) {
        const newStatus = d.status === 'Tidak Aktif' ? 'Aktif' : 'Tidak Aktif';
        return { ...d, status: newStatus };
      }
      return d;
    }));
  };

  // CALLBACK: Handle notification reads
  const handleMarkAsRead = (id: string) => {
    setNotifikasiList(prev => prev.map(n => n.id === id ? { ...n, dibaca: true } : n));
  };

  const handleMarkAllAsRead = () => {
    setNotifikasiList(prev => prev.map(n => ({ ...n, dibaca: true })));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifikasiList(prev => prev.filter(n => n.id !== id));
  };

  // Quick navigation shortcut from monitoring to optimize view
  const handleDirectOptimize = (driverName: string) => {
    setSelectedDriverPreset(driverName);
    setActiveTab('optimasi');
  };

  // Logout reset
  const handleLogout = () => {
    const confirmLogout = window.confirm("Apakah Anda yakin ingin keluar dari sistem SIMOR?");
    if (confirmLogout) {
      setIsLoggedIn(false);
      setActiveTab('dashboard');
    }
  };

  // Render view by active navigation selection
  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView 
            armadaList={armadaList} 
            pengirimanList={pengirimanList} 
            onNavigate={(tabId) => {
              setSelectedDriverPreset(undefined);
              setActiveTab(tabId);
            }} 
            activities={activities}
          />
        );
      case 'monitoring':
        return (
          <MonitoringView 
            armadaList={armadaList} 
            onOptimizeRoute={handleDirectOptimize}
          />
        );
      case 'optimasi':
        return (
          <OptimasiView 
            optimasiList={optimasiList}
            onTriggerOptimization={handleTriggerOptimization}
            onSendRouteToDriver={handleSendRouteToDriver}
            selectedDriverPreset={selectedDriverPreset}
          />
        );
      case 'driver':
        return (
          <DriverView 
            driverList={driverList} 
            onToggleStatus={handleToggleDriverStatus}
          />
        );
      case 'kendaraan':
        return <KendaraanView kendaraanList={kendaraanList} />;
      case 'pengiriman':
        return <PengirimanView pengirimanList={pengirimanList} />;
      case 'upload':
        return <UploadView onImportSuccess={handleImportSuccess} />;
      case 'notifikasi':
        return (
          <NotifikasiView 
            notifications={notifikasiList}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllAsRead={handleMarkAllAsRead}
            onDeleteNotification={handleDeleteNotification}
          />
        );
      case 'laporan':
        return <LaporanView />;
      case 'pengaturan':
        return <PengaturanView />;
      default:
        return <div className="p-8 text-center text-slate-400">Halaman tidak ditemukan.</div>;
    }
  };

  // Force login page
  if (!isLoggedIn) {
    return <LoginView onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setSelectedDriverPreset(undefined);
          setActiveTab(tab);
        }}
        unreadNotificationsCount={unreadNotificationsCount}
        onLogout={handleLogout}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Layout Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        
        {/* Top Header Navbar */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 sticky top-0 z-30 shadow-3xs">
          
          <div className="flex items-center gap-3">
            {/* Mobile Sidebar Trigger Toggle */}
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors lg:hidden cursor-pointer"
            >
              <Menu className="h-5.5 w-5.5" />
            </button>
            
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold text-slate-800 uppercase tracking-wider hidden sm:block">
                PT. SIMOR Logistik Utama
              </span>
              <span className="h-4 w-px bg-slate-200 hidden sm:block" />
              <span className="text-xs font-bold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Sistem Pusat Operasional
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Header Notification quick trigger */}
            <button 
              onClick={() => setActiveTab('notifikasi')}
              className="p-2 text-slate-500 hover:text-orange-600 hover:bg-slate-50 rounded-xl relative transition-all cursor-pointer"
            >
              <Bell className="h-5 w-5" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-red-500 h-2.5 w-2.5 rounded-full ring-2 ring-white" />
              )}
            </button>

            {/* Quick Profile Display */}
            <div 
              onClick={() => setActiveTab('pengaturan')}
              className="flex items-center gap-2.5 cursor-pointer hover:opacity-85 transition-opacity"
            >
              <div className="text-right hidden sm:block">
                <span className="text-xs font-extrabold text-slate-800 block">Dina Olivia</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">ID: #9481</span>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" 
                alt="Admin Avatar" 
                className="w-8 h-8 rounded-lg object-cover ring-2 ring-orange-500/10"
              />
            </div>

          </div>
        </header>

        {/* Dynamic Client Body content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
}

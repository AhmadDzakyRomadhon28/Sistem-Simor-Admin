import React from 'react';
import { 
  LayoutDashboard, 
  Truck, 
  Route, 
  Users, 
  Car, 
  ClipboardList, 
  Upload, 
  Bell, 
  BarChart3, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  unreadNotificationsCount: number;
  onLogout: () => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  unreadNotificationsCount, 
  onLogout,
  sidebarOpen,
  setSidebarOpen
}: SidebarProps) {
  
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'monitoring', label: 'Monitoring Armada', icon: Truck },
    { id: 'optimasi', label: 'Optimasi Rute', icon: Route, badge: 'PRO' },
    { id: 'driver', label: 'Data Driver', icon: Users },
    { id: 'kendaraan', label: 'Data Kendaraan', icon: Car },
    { id: 'pengiriman', label: 'Data Pengiriman', icon: ClipboardList },
    { id: 'upload', label: 'Upload Data', icon: Upload },
    { id: 'notifikasi', label: 'Notifikasi', icon: Bell, alertCount: unreadNotificationsCount },
    { id: 'laporan', label: 'Laporan', icon: BarChart3 },
    { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar container */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 bg-white border-r border-slate-100 flex flex-col z-50 transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'w-64' : 'w-20'} lg:relative`}
      >
        {/* Header Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="bg-orange-600 text-white p-2 rounded-xl shrink-0">
              <Truck className="h-5 w-5" />
            </div>
            {sidebarOpen && (
              <div className="flex flex-col">
                <span className="text-lg font-bold text-slate-900 tracking-tight leading-none">
                  SIM<span className="text-orange-600">OR</span>
                </span>
                <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase mt-0.5">
                  Logistic Opt.
                </span>
              </div>
            )}
          </div>
          
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors hidden lg:block"
          >
            {sidebarOpen ? <ChevronLeft className="h-4.5 w-4.5" /> : <ChevronRight className="h-4.5 w-4.5" />}
          </button>
        </div>

        {/* Admin Profile Summary */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" 
              alt="Admin" 
              className="w-10 h-10 rounded-xl object-cover ring-2 ring-orange-500/10 shrink-0"
            />
            {sidebarOpen && (
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold text-slate-800 truncate">Dina Olivia</span>
                <span className="text-[11px] text-orange-600 font-medium">Admin Operasional</span>
              </div>
            )}
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  // On mobile, close sidebar after tap
                  if (window.innerWidth < 1024) {
                    setSidebarOpen(false);
                  }
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group relative cursor-pointer
                  ${isActive 
                    ? 'bg-orange-50 text-orange-600 shadow-xs' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
              >
                {/* Active Indicator bar */}
                {isActive && (
                  <div className="absolute left-0 top-2 bottom-2 w-1 bg-orange-600 rounded-r-md" />
                )}
                
                <IconComponent className={`h-5 w-5 shrink-0 transition-transform group-hover:scale-105 ${isActive ? 'text-orange-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                
                {sidebarOpen && <span className="truncate flex-1 text-left">{item.label}</span>}

                {/* Badges */}
                {sidebarOpen && item.badge && (
                  <span className="text-[9px] font-bold bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded-md leading-none uppercase">
                    {item.badge}
                  </span>
                )}
                
                {item.alertCount !== undefined && item.alertCount > 0 && (
                  <span className={`flex items-center justify-center rounded-full leading-none shrink-0 font-bold
                    ${sidebarOpen 
                      ? 'bg-red-500 text-white text-xs h-5 w-5' 
                      : 'absolute top-1.5 right-1.5 bg-red-500 text-white text-[8px] h-4.5 w-4.5'
                    }`}
                  >
                    {item.alertCount}
                  </span>
                )}

                {/* Tooltip on collapsed state */}
                {!sidebarOpen && (
                  <div className="absolute left-full ml-3 px-2 py-1 bg-slate-900 text-white text-xs font-semibold rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none whitespace-nowrap">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer Logout */}
        <div className="p-3 border-t border-slate-100">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all group relative cursor-pointer"
          >
            <LogOut className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-red-500" />
            {sidebarOpen && <span className="text-left font-semibold">Keluar Sistem</span>}
            
            {!sidebarOpen && (
              <div className="absolute left-full ml-3 px-2 py-1 bg-red-600 text-white text-xs font-semibold rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none whitespace-nowrap">
                Keluar Sistem
              </div>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}

import React from 'react';
import { 
  Bell, 
  AlertTriangle, 
  CheckCircle, 
  Info, 
  X, 
  XOctagon, 
  CheckSquare, 
  Clock 
} from 'lucide-react';
import { Notifikasi } from '../types';

interface NotifikasiViewProps {
  notifications: Notifikasi[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onDeleteNotification: (id: string) => void;
}

export default function NotifikasiView({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onDeleteNotification
}: NotifikasiViewProps) {
  
  const unreadCount = notifications.filter(n => !n.dibaca).length;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Pusat Notifikasi & Alarm Sistem</h2>
          <p className="text-xs text-slate-500 mt-1">Daftar kejadian darurat, kemacetan jalan, serta status penyelesaian logistik.</p>
        </div>

        {unreadCount > 0 && (
          <button 
            onClick={onMarkAllAsRead}
            className="flex items-center gap-1.5 bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-100 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <CheckSquare className="h-4 w-4" />
            <span>Tandai Semua Terbaca</span>
          </button>
        )}
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs max-w-3xl mx-auto overflow-hidden">
        <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Notifikasi Aktif ({notifications.length} Total, {unreadCount} Belum Dibaca)
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {notifications.length > 0 ? (
            notifications.map((notif) => (
              <div 
                key={notif.id} 
                className={`p-4 flex gap-3.5 items-start justify-between transition-colors
                  ${notif.dibaca ? 'bg-white' : 'bg-orange-50/20'}`}
              >
                <div className="flex gap-3.5 items-start">
                  {/* Circular Icon Accent based on type */}
                  <span className={`p-2 rounded-xl shrink-0 mt-0.5
                    ${notif.tipe === 'error' ? 'bg-rose-50 text-rose-600' : ''}
                    ${notif.tipe === 'warning' ? 'bg-amber-50 text-amber-600' : ''}
                    ${notif.tipe === 'success' ? 'bg-emerald-50 text-emerald-600' : ''}
                    ${notif.tipe === 'info' ? 'bg-sky-50 text-sky-600' : ''}
                  `}>
                    {notif.tipe === 'error' && <XOctagon className="h-4.5 w-4.5" />}
                    {notif.tipe === 'warning' && <AlertTriangle className="h-4.5 w-4.5" />}
                    {notif.tipe === 'success' && <CheckCircle className="h-4.5 w-4.5" />}
                    {notif.tipe === 'info' && <Info className="h-4.5 w-4.5" />}
                  </span>

                  <div>
                    <p className={`text-xs text-slate-800 leading-relaxed ${notif.dibaca ? 'font-medium' : 'font-extrabold text-slate-900'}`}>
                      {notif.pesan}
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium mt-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{notif.waktu}</span>
                      {!notif.dibaca && (
                        <>
                          <span>•</span>
                          <button 
                            onClick={() => onMarkAsRead(notif.id)}
                            className="text-orange-600 hover:underline font-bold"
                          >
                            Tandai terbaca
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => onDeleteNotification(notif.id)}
                  className="p-1 rounded-md text-slate-300 hover:text-rose-500 hover:bg-slate-100 transition-colors shrink-0"
                  title="Hapus"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-slate-400 text-xs">
              <Bell className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <span>Tidak ada notifikasi baru untuk Anda saat ini.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

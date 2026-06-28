import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  Bell, 
  Palette, 
  Globe, 
  Save, 
  CheckCircle,
  Truck
} from 'lucide-react';

export default function PengaturanView() {
  const [adminName, setAdminName] = useState('Dina Olivia');
  const [adminEmail, setAdminEmail] = useState('dina.olivia@simor.logistik.co.id');
  const [notifSound, setNotifSound] = useState(true);
  const [notifEmail, setNotifEmail] = useState(true);
  const [systemTheme, setSystemTheme] = useState('Orange & Putih (Default)');
  const [systemLanguage, setSystemLanguage] = useState('Bahasa Indonesia');

  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);

    setTimeout(() => {
      setSaving(false);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }, 800);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
      
      {/* Settings Welcome */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">Pengaturan Dashboard & Profil</h2>
        <p className="text-xs text-slate-500 mt-1">Sesuaikan preferensi akun admin, bahasa sistem, dan sensor notifikasi.</p>
      </div>

      {/* Settings Panel form */}
      <form onSubmit={handleSaveSettings} className="space-y-6">
        
        {/* Profile Group */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-50 pb-2">
            <User className="h-4 w-4 text-orange-600" />
            <span>Profil Admin Operasional</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Nama Lengkap</label>
              <input 
                type="text" 
                value={adminName} 
                onChange={(e) => setAdminName(e.target.value)}
                className="mt-1 block w-full px-3.5 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-xs text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-orange-500 focus:bg-white transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Alamat Email Kerja</label>
              <input 
                type="email" 
                value={adminEmail} 
                onChange={(e) => setAdminEmail(e.target.value)}
                className="mt-1 block w-full px-3.5 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-xs text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-orange-500 focus:bg-white transition-all"
              />
            </div>
          </div>
        </div>

        {/* Change Password Group */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-50 pb-2">
            <Lock className="h-4 w-4 text-orange-600" />
            <span>Ubah Kata Sandi (Password)</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Sandi Saat Ini</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="mt-1 block w-full px-3.5 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-xs text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-orange-500 focus:bg-white transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Sandi Baru</label>
              <input 
                type="password" 
                placeholder="Buat sandi baru" 
                className="mt-1 block w-full px-3.5 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-xs text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-orange-500 focus:bg-white transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Ulangi Sandi Baru</label>
              <input 
                type="password" 
                placeholder="Ulangi sandi baru" 
                className="mt-1 block w-full px-3.5 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-xs text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-orange-500 focus:bg-white transition-all"
              />
            </div>
          </div>
        </div>

        {/* Notifications and Localization Group */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Notifications config */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-50 pb-2">
              <Bell className="h-4 w-4 text-orange-600" />
              <span>Pengaturan Notifikasi</span>
            </h3>

            <div className="space-y-3.5">
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={notifSound} 
                  onChange={(e) => setNotifSound(e.target.checked)}
                  className="h-4.5 w-4.5 rounded-md border-slate-300 text-orange-600 focus:ring-orange-500 cursor-pointer accent-orange-500"
                />
                <span className="text-xs font-semibold text-slate-700">Aktifkan Bunyi Alarm Peringatan Macet</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={notifEmail} 
                  onChange={(e) => setNotifEmail(e.target.checked)}
                  className="h-4.5 w-4.5 rounded-md border-slate-300 text-orange-600 focus:ring-orange-500 cursor-pointer accent-orange-500"
                />
                <span className="text-xs font-semibold text-slate-700">Kirim Rangkuman Laporan Ke Email</span>
              </label>
            </div>
          </div>

          {/* Localization & Theme configs */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-50 pb-2">
              <Palette className="h-4 w-4 text-orange-600" />
              <span>Tampilan & Bahasa</span>
            </h3>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase">Tema Sistem SIMOR</label>
                <select
                  value={systemTheme}
                  onChange={(e) => setSystemTheme(e.target.value)}
                  className="mt-1 block w-full py-2 px-3 border border-slate-200 bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden"
                >
                  <option value="Orange & Putih (Default)">Orange & Putih (Default Premium)</option>
                  <option value="Dark Mode Minimalist">Dark Mode (Premium Upgrade)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase">Bahasa Antarmuka</label>
                <select
                  value={systemLanguage}
                  onChange={(e) => setSystemLanguage(e.target.value)}
                  className="mt-1 block w-full py-2 px-3 border border-slate-200 bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden"
                >
                  <option value="Bahasa Indonesia">Bahasa Indonesia</option>
                  <option value="English (UK)">English (UK)</option>
                </select>
              </div>
            </div>
          </div>

        </div>

        {/* Save button and alerts */}
        <div className="flex items-center justify-between">
          <div className="flex-1">
            {savedSuccess && (
              <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-bold bg-emerald-50 px-4 py-2.5 rounded-xl border border-emerald-100 max-w-sm animate-scaleIn">
                <CheckCircle className="h-4.5 w-4.5" />
                <span>Pengaturan berhasil disimpan secara lokal!</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white px-6 py-3 rounded-xl text-xs font-extrabold cursor-pointer shadow-md shadow-orange-500/10 transition-all"
          >
            {saving ? (
              <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>Simpan Perubahan</span>
          </button>
        </div>

      </form>
    </div>
  );
}

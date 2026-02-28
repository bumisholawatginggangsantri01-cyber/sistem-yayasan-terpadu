import React from 'react';
import { ICONS, COLORS } from '../constants';

const Settings = () => {
  const sections = [
    { title: 'Profil Yayasan', icon: ICONS.Lembaga, description: 'Kelola informasi dasar yayasan, logo, dan alamat.' },
    { title: 'Akun & Keamanan', icon: ICONS.SDM, description: 'Ganti password, kelola autentikasi dua faktor.' },
    { title: 'Notifikasi', icon: ICONS.Notifications, description: 'Atur preferensi notifikasi email dan sistem.' },
    { title: 'Integrasi API', icon: ICONS.Settings, description: 'Kelola kunci API untuk integrasi pihak ketiga.' },
    { title: 'Backup Data', icon: ICONS.Download, description: 'Unduh cadangan data sistem secara berkala.' },
    { title: 'Log Aktivitas', icon: ICONS.Laporan, description: 'Pantau riwayat aktivitas pengguna di sistem.' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Pengaturan Sistem</h1>
        <p className="text-slate-500">Konfigurasi dan kelola operasional aplikasi</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section, index) => (
          <div key={index} className="card hover:border-primary/30 cursor-pointer transition-all group">
            <div className="flex gap-4">
              <div className="p-3 rounded-xl bg-slate-100 text-slate-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <section.icon size={24} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-primary transition-colors">
                    {section.title}
                  </h3>
                  <ICONS.ChevronRight size={18} className="text-slate-300 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {section.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card border-rose-100 bg-rose-50/30 mt-8">
        <h3 className="text-lg font-bold text-rose-800 mb-2 flex items-center gap-2">
          <ICONS.Alert size={20} />
          Zona Bahaya
        </h3>
        <p className="text-sm text-rose-600 mb-6">
          Tindakan di bawah ini bersifat permanen dan tidak dapat dibatalkan. Mohon berhati-hati.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="px-4 py-2 rounded-lg bg-white border border-rose-200 text-sm font-bold text-rose-600 hover:bg-rose-50 transition-colors">
            Reset Seluruh Data
          </button>
          <button className="px-4 py-2 rounded-lg bg-rose-600 text-sm font-bold text-white hover:bg-rose-700 transition-colors shadow-lg shadow-rose-600/20">
            Hapus Akun Yayasan
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;

import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { ICONS, COLORS } from '../constants';
import { motion } from 'motion/react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', icon: 'Dashboard', path: '/' },
    { name: 'Lembaga', icon: 'Lembaga', path: '/lembaga' },
    { name: 'Siswa/Santri', icon: 'Siswa', path: '/siswa' },
    { name: 'SDM', icon: 'SDM', path: '/sdm' },
    { name: 'Keuangan', icon: 'Keuangan', path: '/keuangan' },
    { name: 'Laporan', icon: 'Laporan', path: '/laporan' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary size-10 rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
          <ICONS.Lembaga size={24} />
        </div>
        <div>
          <h1 className="text-primary font-bold text-sm leading-tight">Yayasan Al-Ikhlas</h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Pusat Administrasi</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-primary text-white shadow-md shadow-primary/20 font-medium'
                  : 'text-slate-600 hover:bg-primary/10 hover:text-primary'
              }`
            }
          >
            {React.createElement(ICONS[item.icon as keyof typeof ICONS], { size: 20 })}
            <span className="text-sm">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
              isActive ? 'bg-slate-100 text-primary font-medium' : 'text-slate-600 hover:bg-slate-50'
            }`
          }
        >
          <ICONS.Settings size={20} />
          <span className="text-sm">Pengaturan</span>
        </NavLink>

        <div className="mt-4 p-3 bg-primary/5 rounded-xl flex items-center gap-3 border border-primary/10">
          <div className="size-10 rounded-full bg-slate-200 overflow-hidden border-2 border-primary/20">
            <img 
              src="https://picsum.photos/seed/admin/100/100" 
              alt="Admin" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold truncate">H. Ahmad Fauzi</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Super Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const Header = ({ title, subtitle }: { title: string; subtitle: string }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-5 flex items-center justify-between sticky top-0 z-10">
      <div>
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <ICONS.Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Cari data..."
            className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary w-64 transition-all"
          />
        </div>
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg relative transition-colors">
          <ICONS.Notifications size={20} />
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
          <ICONS.MessageSquare size={20} />
        </button>
      </div>
    </header>
  );
};

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-[#f5f8f7]">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Outlet />
      </div>
    </div>
  );
}

export { Header };

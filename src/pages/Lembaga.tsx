import React from 'react';
import { ICONS, COLORS } from '../constants';

const Lembaga = () => {
  const institutions = [
    { id: 1, name: 'MI Al-Ikhlas', type: 'Madrasah Ibtidaiyah', students: 450, staff: 32, status: 'Aktif' },
    { id: 2, name: 'MTs Al-Ikhlas', type: 'Madrasah Tsanawiyah', students: 380, staff: 28, status: 'Aktif' },
    { id: 3, name: 'MA Al-Ikhlas', type: 'Madrasah Aliyah', students: 310, staff: 25, status: 'Aktif' },
    { id: 4, name: 'TPQ Al-Ikhlas', type: 'Taman Pendidikan Al-Quran', students: 120, staff: 8, status: 'Aktif' },
    { id: 5, name: 'Ponpes Al-Ikhlas', type: 'Pondok Pesantren', students: 250, staff: 15, status: 'Aktif' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manajemen Lembaga</h1>
          <p className="text-slate-500">Kelola unit pendidikan di bawah naungan yayasan</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <ICONS.PlusCircle size={20} />
          Tambah Lembaga
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {institutions.map((item) => (
          <div key={item.id} className="card hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <ICONS.Lembaga size={24} />
              </div>
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                {item.status}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">{item.name}</h3>
            <p className="text-sm text-slate-500 mb-4">{item.type}</p>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Siswa/Santri</p>
                <p className="text-lg font-bold text-slate-700">{item.students}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Guru & Staf</p>
                <p className="text-lg font-bold text-slate-700">{item.staff}</p>
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <button className="flex-1 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                Detail
              </button>
              <button className="flex-1 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Lembaga;

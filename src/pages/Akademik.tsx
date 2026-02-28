import { motion } from 'motion/react';
import { ICONS, COLORS } from '../constants';
import { Header } from '../components/Layout';

const StatCard = ({ title, value, sub, trend, icon: Icon, color }: any) => (
  <div className="card p-6">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg ${color} text-white shadow-lg shadow-current/20`}>
        <Icon size={24} />
      </div>
      <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
        {trend}
      </span>
    </div>
    <p className="text-slate-500 text-sm font-medium">{title}</p>
    <h3 className="text-3xl font-black mt-1 text-slate-900">{value}</h3>
    <p className="text-xs text-slate-400 mt-2 font-medium">{sub}</p>
  </div>
);

export default function Akademik() {
  return (
    <div className="flex flex-col flex-1">
      <Header 
        title="Manajemen Akademik & Presensi" 
        subtitle="Sistem pengelolaan data akademik dan kehadiran santri terpadu." 
      />
      
      <div className="p-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Total Santri Aktif" 
            value="1,240" 
            sub="Tersebar di 32 kelas" 
            trend="+2.4%" 
            icon={ICONS.Siswa}
            color="bg-primary"
          />
          <StatCard 
            title="Rata-rata Kehadiran" 
            value="94.5%" 
            sub="Update hari ini" 
            trend="Hari Ini" 
            icon={ICONS.CheckCircle}
            color="bg-blue-500"
          />
          <StatCard 
            title="Jumlah Kelas" 
            value="32" 
            sub="Formal & Non-Formal" 
            trend="Tetap" 
            icon={ICONS.Lembaga}
            color="bg-amber-500"
          />
          <StatCard 
            title="Agenda Terdekat" 
            value="UTS Ganjil" 
            sub="Mulai dalam 3 hari" 
            trend="H-3" 
            icon={ICONS.Laporan}
            color="bg-rose-500"
          />
        </div>

        <div className="card">
          <div className="flex border-b border-slate-100 px-6 overflow-x-auto bg-slate-50/30">
            <button className="px-6 py-4 text-sm font-black flex items-center gap-2 border-b-2 border-primary text-primary whitespace-nowrap">
              <ICONS.CheckCircle size={18} /> Presensi Harian
            </button>
            <button className="px-6 py-4 text-sm font-black flex items-center gap-2 text-slate-400 hover:text-primary transition-colors whitespace-nowrap">
              <ICONS.Dashboard size={18} /> Jadwal Pelajaran
            </button>
            <button className="px-6 py-4 text-sm font-black flex items-center gap-2 text-slate-400 hover:text-primary transition-colors whitespace-nowrap">
              <ICONS.Laporan size={18} /> Laporan Nilai
            </button>
          </div>

          <div className="p-6 bg-slate-50/50 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tanggal</label>
              <input type="date" className="w-full bg-white border-slate-200 rounded-lg text-sm focus:ring-primary font-bold text-slate-600" defaultValue="2023-10-27" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lembaga</label>
              <select className="w-full bg-white border-slate-200 rounded-lg text-sm focus:ring-primary font-bold text-slate-600">
                <option>SMK IT</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Kelas</label>
              <select className="w-full bg-white border-slate-200 rounded-lg text-sm focus:ring-primary font-bold text-slate-600">
                <option>X-A RPL</option>
              </select>
            </div>
            <button className="btn-primary w-full justify-center h-[38px] shadow-lg shadow-primary/20">
              <ICONS.Dashboard size={18} /> Terapkan Filter
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-4">Nama Santri</th>
                  <th className="px-6 py-4">NIS</th>
                  <th className="px-6 py-4">Lembaga</th>
                  <th className="px-6 py-4 text-center">Kehadiran</th>
                  <th className="px-6 py-4">Keterangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { name: 'Abdullah Ahmad Muzaki', nis: '202100104', school: 'SMK IT', status: 'Hadir' },
                  { name: 'Fahri Hamzah', nis: '202100105', school: 'SMK IT', status: 'Sakit', note: 'Demam tinggi' },
                  { name: 'Hamdan Al-Fatih', nis: '202100108', school: 'SMK IT', status: 'Hadir' },
                ].map((row) => (
                  <tr key={row.nis} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-full bg-slate-200 overflow-hidden border border-slate-200">
                          <img src={`https://picsum.photos/seed/${row.nis}/100/100`} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <span className="text-sm font-bold text-slate-900">{row.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-mono text-slate-500">{row.nis}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-black rounded uppercase tracking-wider">
                        {row.school}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-4">
                        {['Hadir', 'Sakit', 'Izin', 'Alpa'].map((s) => (
                          <label key={s} className="flex flex-col items-center cursor-pointer group/label">
                            <input 
                              type="radio" 
                              name={`p-${row.nis}`} 
                              className="hidden peer" 
                              defaultChecked={row.status === s}
                            />
                            <div className={`size-5 rounded-full border-2 border-slate-200 peer-checked:border-primary peer-checked:bg-primary flex items-center justify-center transition-all`}>
                              <div className="size-1.5 bg-white rounded-full opacity-0 peer-checked:opacity-100"></div>
                            </div>
                            <span className="text-[8px] mt-1 font-black uppercase text-slate-400 peer-checked:text-primary tracking-tighter">
                              {s}
                            </span>
                          </label>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <input 
                        type="text" 
                        className="w-full text-xs bg-slate-50 border-none rounded-lg focus:ring-1 focus:ring-primary/20 py-1.5 px-3 font-medium placeholder:text-slate-300" 
                        placeholder="Catatan..." 
                        defaultValue={row.note}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-6 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
            <p className="text-xs text-slate-500 font-bold">Menampilkan 3 dari 32 santri (Kelas X-A RPL)</p>
            <div className="flex gap-3">
              <button className="btn-secondary">Batal</button>
              <button className="btn-primary shadow-lg shadow-primary/20">
                <ICONS.CheckCircle size={18} /> Simpan Presensi
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

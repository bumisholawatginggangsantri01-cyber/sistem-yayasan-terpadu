import { motion } from 'motion/react';
import { ICONS, COLORS } from '../constants';
import { Header } from '../components/Layout';

const StatCard = ({ title, value, trend, icon: Icon, color }: any) => (
  <div className="card p-5 flex flex-col gap-1">
    <div className="flex justify-between items-start">
      <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{title}</p>
      <span className={`p-1.5 rounded-lg ${color} text-white shadow-lg shadow-current/20`}>
        <Icon size={20} />
      </span>
    </div>
    <p className="text-slate-900 text-3xl font-black mt-1">{value}</p>
    <div className="flex items-center gap-1 text-emerald-600 text-xs font-black mt-2">
      <ICONS.TrendingUp size={14} />
      <span>{trend}</span>
    </div>
  </div>
);

export default function SDM() {
  return (
    <div className="flex flex-col flex-1">
      <Header 
        title="Manajemen Kepegawaian" 
        subtitle="Yayasan Pendidikan Islam - Manajemen Sumber Daya Manusia" 
      />
      
      <div className="p-8 space-y-8">
        <div className="flex justify-end gap-3">
          <button className="btn-secondary">
            <ICONS.Download size={18} /> Export Data Staf
          </button>
          <button className="btn-primary shadow-lg shadow-primary/20">
            <ICONS.PlusCircle size={18} /> Tambah Pegawai Baru
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Guru & Staf" value="156" trend="+2% bln ini" icon={ICONS.Siswa} color="bg-primary" />
          <StatCard title="Kehadiran Hari Ini" value="94%" trend="+1% vs kemarin" icon={ICONS.CheckCircle} color="bg-blue-500" />
          <StatCard title="Guru Sertifikasi" value="42" trend="-3% thn ini" icon={ICONS.Badge} color="bg-emerald-500" />
          <StatCard title="Pegawai Baru" value="5" trend="+20% bln lalu" icon={ICONS.PlusCircle} color="bg-amber-500" />
        </div>

        <div className="card">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <h3 className="text-slate-900 font-black text-sm mb-4 uppercase tracking-wider">Filter & Pencarian</h3>
            <div className="flex flex-wrap gap-3">
              <select className="text-sm border-slate-200 rounded-lg bg-white focus:ring-primary py-2 px-3 font-bold text-slate-600 min-w-[200px]">
                <option>Semua Lembaga</option>
                <option>SMK Wahid Hasyim</option>
              </select>
              <select className="text-sm border-slate-200 rounded-lg bg-white focus:ring-primary py-2 px-3 font-bold text-slate-600 min-w-[180px]">
                <option>Semua Jabatan</option>
                <option>Kepala Sekolah</option>
              </select>
              <select className="text-sm border-slate-200 rounded-lg bg-white focus:ring-primary py-2 px-3 font-bold text-slate-600 min-w-[160px]">
                <option>Status Kepegawaian</option>
                <option>Tetap (GTY)</option>
              </select>
              <button className="btn-secondary">Reset Filter</button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-4">Nama & Info</th>
                  <th className="px-6 py-4">NIK / NIP</th>
                  <th className="px-6 py-4">Lembaga</th>
                  <th className="px-6 py-4">Jabatan</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { name: 'Dra. Hj. Siti Aminah', email: 'siti.aminah@yayasan.ac.id', nip: '198504122010122003', school: 'SMK Wahid Hasyim', role: 'Kepala Sekolah', status: 'Tetap (GTY)' },
                  { name: 'Ahmad Subarkah, S.Kom', email: 'ahmad.sub@yayasan.ac.id', nip: '199207212018101005', school: 'MTs Al-Falah', role: 'Admin IT & OPS', status: 'Kontrak' },
                  { name: 'Budi Santoso, M.Pd', email: 'budi.san@yayasan.ac.id', nip: '198811052014021001', school: 'MA Darul Ulum', role: 'Guru Matematika', status: 'Tetap (GTY)' },
                  { name: 'Mulyono', email: 'mulyono.sec@yayasan.ac.id', nip: '197509122005081001', school: 'Pusat Yayasan', role: 'Security Koordinator', status: 'Tetap' },
                ].map((row) => (
                  <tr key={row.nip} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-full bg-slate-200 overflow-hidden border border-slate-200">
                          <img src={`https://picsum.photos/seed/${row.nip}/100/100`} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{row.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold">{row.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-mono text-slate-500">{row.nip}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-600">{row.school}</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-600">{row.role}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wide ${
                        row.status.includes('Tetap') ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-slate-400 hover:text-primary transition-colors">
                          <ICONS.Eye size={18} />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-primary transition-colors">
                          <ICONS.Dashboard size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
            <p className="text-xs text-slate-500 font-bold">Menampilkan 1-10 dari 156 pegawai</p>
            <div className="flex items-center gap-1">
              <button className="p-1.5 border border-slate-200 rounded-lg text-slate-400 hover:bg-white disabled:opacity-50" disabled>
                <ICONS.ChevronRight className="rotate-180" size={16} />
              </button>
              <button className="size-8 bg-primary text-white rounded-lg font-black text-xs">1</button>
              <button className="size-8 text-slate-600 font-black text-xs hover:bg-white rounded-lg">2</button>
              <button className="size-8 text-slate-600 font-black text-xs hover:bg-white rounded-lg">3</button>
              <button className="p-1.5 border border-slate-200 rounded-lg text-slate-400 hover:bg-white">
                <ICONS.ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

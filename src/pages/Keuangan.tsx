import { motion } from 'motion/react';
import { ICONS, COLORS } from '../constants';
import { Header } from '../components/Layout';

const SummaryCard = ({ title, value, trend, icon: Icon, trendColor }: any) => (
  <div className="card p-6">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2 rounded-lg bg-primary/10 text-primary`}>
        <Icon size={24} />
      </div>
      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${trendColor}`}>
        {trend}
      </span>
    </div>
    <p className="text-slate-500 text-sm font-medium">{title}</p>
    <h3 className="text-xl font-black text-slate-900 mt-1">{value}</h3>
  </div>
);

export default function Keuangan() {
  return (
    <div className="flex flex-col flex-1">
      <Header 
        title="Manajemen Keuangan - SPP & Syahriah" 
        subtitle="Kelola tagihan bulanan seluruh lembaga pendidikan di bawah yayasan." 
      />
      
      <div className="p-8 space-y-8">
        <div className="flex justify-end gap-3">
          <div className="flex items-center bg-white border border-slate-200 rounded-lg px-3 py-2 gap-2 shadow-sm">
            <ICONS.Search className="text-slate-400" size={16} />
            <span className="text-sm font-bold text-slate-600">Oktober 2023</span>
            <ICONS.ChevronRight className="text-slate-400 rotate-90" size={16} />
          </div>
          <button className="btn-primary">
            <ICONS.PlusCircle size={18} />
            Buat Tagihan
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <SummaryCard 
            title="Total Tagihan Bulan Ini" 
            value="Rp 150.250.000" 
            trend="+5.2%" 
            icon={ICONS.Laporan}
            trendColor="bg-emerald-50 text-emerald-600"
          />
          <SummaryCard 
            title="Total Terbayar" 
            value="Rp 98.400.000" 
            trend="+3.1%" 
            icon={ICONS.CheckCircle}
            trendColor="bg-emerald-50 text-emerald-600"
          />
          <SummaryCard 
            title="Sisa Tunggakan" 
            value="Rp 51.850.000" 
            trend="-2.4%" 
            icon={ICONS.Alert}
            trendColor="bg-rose-50 text-rose-600"
          />
          <SummaryCard 
            title="Persentase Pelunasan" 
            value="65.5%" 
            trend="+1.2%" 
            icon={ICONS.Dashboard}
            trendColor="bg-emerald-50 text-emerald-600"
          />
        </div>

        <div className="card">
          <div className="p-4 border-b border-slate-100 flex flex-wrap items-center gap-4 bg-slate-50/50">
            <div className="flex-1 min-w-[300px]">
              <div className="relative">
                <ICONS.Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Cari nama siswa atau NIS..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 bg-white focus:ring-2 focus:ring-primary/20 text-sm"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <select className="text-sm border-slate-200 rounded-lg bg-white focus:ring-primary py-2 px-3 font-bold text-slate-600">
                <option>Semua Lembaga</option>
                <option>SMK IT</option>
              </select>
              <select className="text-sm border-slate-200 rounded-lg bg-white focus:ring-primary py-2 px-3 font-bold text-slate-600">
                <option>Status Bayar</option>
                <option>Lunas</option>
              </select>
              <button className="btn-secondary">
                <ICONS.Dashboard size={16} />
                More Filters
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-4">Nama Siswa</th>
                  <th className="px-6 py-4">Lembaga</th>
                  <th className="px-6 py-4">Kelas</th>
                  <th className="px-6 py-4">Jenis Tagihan</th>
                  <th className="px-6 py-4">Jumlah</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { name: 'Ahmad Sulaiman', nis: '23241001', school: 'SMK IT', class: 'XII-A', type: 'SPP', amount: 'Rp 450.000', status: 'LUNAS' },
                  { name: 'Siti Permata', nis: '23241002', school: 'MTs', class: 'VIII-B', type: 'Uang Makan', amount: 'Rp 300.000', status: 'BELUM LUNAS' },
                  { name: 'Rizky Zakaria', nis: '23241003', school: 'MA', class: 'X-C', type: 'SPP', amount: 'Rp 400.000', status: 'TUNGGAKAN' },
                  { name: 'Farah Nabila', nis: '23241004', school: 'Pesantren', class: '-', type: 'Syahriah', amount: 'Rp 250.000', status: 'LUNAS' },
                ].map((row) => (
                  <tr key={row.nis} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center font-black text-primary text-[10px]">
                          {row.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-slate-900">{row.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">NIS: {row.nis}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-600">{row.school}</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-600">{row.class}</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-600">{row.type}</td>
                    <td className="px-6 py-4 text-sm font-black text-slate-900">{row.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-[10px] font-black rounded-full uppercase tracking-wide ${
                        row.status === 'LUNAS' ? 'bg-emerald-50 text-emerald-600' : 
                        row.status === 'TUNGGAKAN' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {row.status === 'LUNAS' ? (
                          <button className="p-1.5 text-slate-400 hover:text-primary transition-colors">
                            <ICONS.Printer size={16} />
                          </button>
                        ) : (
                          <button className="bg-primary text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider hover:bg-primary/90 transition-all">
                            Bayar
                          </button>
                        )}
                        <button className="p-1.5 text-slate-400 hover:text-primary transition-colors">
                          <ICONS.Eye size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
            <p className="text-xs text-slate-500 font-bold">Menampilkan <span className="text-slate-900">1 - 4</span> dari <span className="text-slate-900">1,248</span> siswa</p>
            <div className="flex items-center gap-1">
              <button className="p-1.5 border border-slate-200 rounded-lg text-slate-400 hover:bg-white disabled:opacity-50" disabled>
                <ICONS.ChevronRight className="rotate-180" size={16} />
              </button>
              <button className="size-8 bg-primary text-white rounded-lg font-black text-xs">1</button>
              <button className="size-8 text-slate-600 font-black text-xs hover:bg-white rounded-lg">2</button>
              <button className="size-8 text-slate-600 font-black text-xs hover:bg-white rounded-lg">3</button>
              <span className="px-2 text-slate-400 font-bold">...</span>
              <button className="size-8 text-slate-600 font-black text-xs hover:bg-white rounded-lg">125</button>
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

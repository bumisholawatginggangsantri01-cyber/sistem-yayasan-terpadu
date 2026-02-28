import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { motion } from 'motion/react';
import { ICONS, COLORS } from '../constants';
import { Header } from '../components/Layout';

const dataTrend = [
  { year: '2019', value: 40 },
  { year: '2020', value: 65 },
  { year: '2021', value: 45 },
  { year: '2022', value: 85 },
  { year: '2023', value: 70 },
];

const dataDistribusi = [
  { name: 'Formal', value: 65, color: COLORS.primary },
  { name: 'Pesantren', value: 25, color: COLORS.emerald },
  { name: 'RA/PAUD', value: 10, color: COLORS.amber },
];

const StatCard = ({ title, value, sub, trend, icon: Icon, color }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="card p-6"
  >
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2 rounded-lg bg-primary/10 text-primary`}>
        <Icon size={24} />
      </div>
      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
        {trend}
      </span>
    </div>
    <p className="text-slate-500 text-sm font-medium">{title}</p>
    <h3 className="text-3xl font-black mt-1 text-slate-900">{value}</h3>
    <p className="text-xs text-slate-400 mt-2 font-medium">{sub}</p>
  </motion.div>
);

export default function Dashboard() {
  return (
    <div className="flex flex-col flex-1">
      <Header title="Ringkasan Dashboard" subtitle="Selamat datang kembali, Ustadz Fauzi." />
      
      <div className="p-8 space-y-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
            title="Total Siswa/Santri" 
            value="4.250" 
            sub="Tersebar di 7 lembaga" 
            trend="+12%" 
            icon={ICONS.Siswa}
          />
          <StatCard 
            title="Total SDM/Staff" 
            value="312" 
            sub="Guru, Ustadz, & Karyawan" 
            trend="+3%" 
            icon={ICONS.SDM}
          />
          <StatCard 
            title="Pendapatan Bulanan" 
            value="Rp 850M" 
            sub="Periode Oktober 2023" 
            trend="+5.4%" 
            icon={ICONS.Keuangan}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 card p-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="font-bold text-lg text-slate-900">Tren Penerimaan Siswa</h4>
                <p className="text-sm text-slate-500">Pertumbuhan pendaftaran 5 tahun terakhir</p>
              </div>
              <select className="bg-slate-50 border-none rounded-lg text-xs py-1.5 px-3 focus:ring-primary font-bold text-slate-600">
                <option>Semua Lembaga</option>
                <option>Pesantren</option>
                <option>SMK Al-Ikhlas</option>
              </select>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dataTrend}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.2}/>
                      <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="year" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke={COLORS.primary} 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-6">
            <h4 className="font-bold text-lg text-slate-900 mb-6">Distribusi Lembaga</h4>
            <div className="space-y-5">
              {dataDistribusi.map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  <div className="size-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <div className="flex-1">
                    <div className="flex justify-between text-xs mb-1.5 font-bold text-slate-600">
                      <span>{item.name}</span>
                      <span>{item.value}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        className="h-full"
                        style={{ backgroundColor: item.color }}
                      ></motion.div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 pt-6 border-t border-slate-100">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500 font-medium">Total Lembaga Aktif</span>
                <span className="font-black text-primary text-lg">07 Unit</span>
              </div>
            </div>
          </div>
        </div>

        {/* Institutions Table */}
        <div className="card">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h4 className="font-bold text-lg text-slate-900">Daftar Lembaga Dikelola</h4>
            <button className="text-sm font-bold text-primary flex items-center gap-1 hover:underline">
              Lihat Semua <ICONS.ChevronRight size={16} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-4">Lembaga</th>
                  <th className="px-6 py-4">Kategori</th>
                  <th className="px-6 py-4">Siswa</th>
                  <th className="px-6 py-4">Staf</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { id: 'PI', name: 'Pesantren Al-Ikhlas', sub: 'Putra & Putri', cat: 'Non-Formal', students: '1.200', staff: '45', status: 'Terakreditasi A' },
                  { id: 'SMK', name: 'SMK IT Al-Ikhlas', sub: 'Kejuruan', cat: 'Formal', students: '850', staff: '52', status: 'Terakreditasi B' },
                  { id: 'MA', name: 'MA Unggulan', sub: 'Menengah Atas', cat: 'Formal', students: '620', staff: '38', status: 'Re-Akreditasi' },
                ].map((row) => (
                  <tr key={row.name} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="size-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-black text-xs">
                          {row.id}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-slate-900">{row.name}</p>
                          <p className="text-xs text-slate-400 font-medium">{row.sub}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-600">{row.cat}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900">{row.students}</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-600">{row.staff}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wide ${
                        row.status.includes('A') ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                      }`}>
                        <span className={`size-1.5 rounded-full ${row.status.includes('A') ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-primary transition-colors">
                        <ICONS.MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

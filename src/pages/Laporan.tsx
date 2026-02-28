import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { motion } from 'motion/react';
import { ICONS, COLORS } from '../constants';
import { Header } from '../components/Layout';

const dataTrend = [
  { month: 'JAN', income: 400, expense: 240 },
  { month: 'FEB', income: 450, expense: 280 },
  { month: 'MAR', income: 520, expense: 320 },
  { month: 'APR', income: 480, expense: 300 },
  { month: 'MEI', income: 550, expense: 350 },
  { month: 'JUN', income: 600, expense: 380 },
  { month: 'JUL', income: 500, expense: 310 },
];

const dataAllocation = [
  { name: 'Gaji Pegawai', value: 55, color: COLORS.primary },
  { name: 'Operasional', value: 20, color: COLORS.blue },
  { name: 'Sarpras', value: 15, color: COLORS.amber },
  { name: 'Beasiswa', value: 10, color: COLORS.emerald },
];

const MetricCard = ({ title, value, trend, icon: Icon, color, trendColor }: any) => (
  <div className="card p-6">
    <div className="flex items-center justify-between mb-4">
      <span className={`p-2 rounded-lg ${color} text-white shadow-lg shadow-current/20`}>
        <Icon size={20} />
      </span>
      <span className={`text-[10px] font-black px-2 py-1 rounded-full ${trendColor}`}>
        {trend}
      </span>
    </div>
    <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
    <h3 className="text-2xl font-black text-slate-900 leading-tight">{value}</h3>
  </div>
);

export default function Laporan() {
  return (
    <div className="flex flex-col flex-1">
      <Header 
        title="Laporan Keuangan Tahunan" 
        subtitle="Ringkasan performa finansial konsolidasi seluruh lembaga tahun 2023" 
      />
      
      <div className="p-8 space-y-8">
        <div className="flex justify-end gap-3">
          <div className="relative">
            <select className="appearance-none bg-white border border-slate-200 rounded-lg px-4 py-2 pr-10 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none text-slate-600">
              <option>Tahun 2023</option>
              <option>Tahun 2022</option>
            </select>
            <ICONS.ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 rotate-90" size={16} />
          </div>
          <button className="btn-secondary">
            <ICONS.Download size={18} className="text-primary" /> PDF
          </button>
          <button className="btn-secondary">
            <ICONS.Printer size={18} className="text-primary" /> Cetak
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard 
            title="Total Pendapatan" 
            value="Rp 4.250.000.000" 
            trend="+12.5%" 
            icon={ICONS.TrendingUp}
            color="bg-primary"
            trendColor="bg-emerald-50 text-emerald-600"
          />
          <MetricCard 
            title="Total Pengeluaran" 
            value="Rp 3.100.000.000" 
            trend="-5.2%" 
            icon={ICONS.TrendingDown}
            color="bg-rose-500"
            trendColor="bg-rose-50 text-rose-600"
          />
          <MetricCard 
            title="Surplus Bersih" 
            value="Rp 1.150.000.000" 
            trend="+18.1%" 
            icon={ICONS.Dashboard}
            color="bg-blue-500"
            trendColor="bg-blue-50 text-blue-600"
          />
          <MetricCard 
            title="Saldo Kas & Bank" 
            value="Rp 850.400.000" 
            trend="+4.3%" 
            icon={ICONS.Lembaga}
            color="bg-amber-500"
            trendColor="bg-amber-50 text-amber-600"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 card p-6">
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-bold text-slate-800">Tren Pendapatan vs Pengeluaran</h4>
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-primary"></span>
                  <span className="text-slate-500">Pendapatan</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-rose-400"></span>
                  <span className="text-slate-500">Pengeluaran</span>
                </div>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dataTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="income" fill={COLORS.primary} radius={[4, 4, 0, 0]} barSize={20} />
                  <Bar dataKey="expense" fill="#fb7185" radius={[4, 4, 0, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-6">
            <h4 className="font-bold text-slate-800 mb-6">Alokasi Pengeluaran</h4>
            <div className="h-48 w-full mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dataAllocation}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {dataAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Total</p>
                <p className="text-lg font-black">100%</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {dataAllocation.map((item) => (
                <div key={item.name} className="flex items-start gap-2">
                  <span className="size-3 rounded-full mt-0.5" style={{ backgroundColor: item.color }}></span>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{item.name}</span>
                    <span className="text-sm font-black">{item.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h4 className="font-bold text-slate-800">Ringkasan Keuangan per Lembaga</h4>
            <div className="relative">
              <ICONS.Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Cari lembaga..." 
                className="bg-slate-50 border-none rounded-lg px-10 py-1.5 text-sm focus:ring-2 focus:ring-primary/20 w-48"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-4">Lembaga</th>
                  <th className="px-6 py-4">Total Pendapatan</th>
                  <th className="px-6 py-4">Total Pengeluaran</th>
                  <th className="px-6 py-4">Kontribusi (%)</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { id: 'SMK', name: 'SMK Plus Tahfidz', income: 'Rp 1.450.000.000', expense: 'Rp 980.000.000', pct: 34.1, status: 'Surplus' },
                  { id: 'MTs', name: 'MTs Model', income: 'Rp 920.000.000', expense: 'Rp 650.000.000', pct: 21.6, status: 'Surplus' },
                  { id: 'MA', name: 'Madrasah Aliyah', income: 'Rp 780.000.000', expense: 'Rp 810.000.000', pct: 18.4, status: 'Defisit' },
                  { id: 'PS', name: 'Pesantren Pusat', income: 'Rp 1.100.000.000', expense: 'Rp 660.000.000', pct: 25.9, status: 'Surplus' },
                ].map((row) => (
                  <tr key={row.name} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded bg-primary/10 flex items-center justify-center text-primary font-black text-[10px]">
                          {row.id}
                        </div>
                        <span className="text-sm font-bold text-slate-700">{row.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-black text-slate-900">{row.income}</td>
                    <td className="px-6 py-4 text-sm font-black text-slate-900">{row.expense}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden max-w-[80px]">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${row.pct}%` }}
                            className="h-full bg-primary"
                          ></motion.div>
                        </div>
                        <span className="text-[10px] font-black text-slate-400">{row.pct}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wide px-2.5 py-1 rounded-full ${
                        row.status === 'Surplus' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                      }`}>
                        <span className={`size-1.5 rounded-full ${row.status === 'Surplus' ? 'bg-emerald-600' : 'bg-rose-600'}`}></span>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-primary hover:text-primary/70 transition-colors">
                        <ICONS.Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-bold">Menampilkan 4 dari 8 lembaga</span>
            <div className="flex items-center gap-1">
              <button className="size-8 flex items-center justify-center rounded border border-slate-200 text-slate-400 hover:bg-white">
                <ICONS.ChevronRight className="rotate-180" size={16} />
              </button>
              <button className="size-8 flex items-center justify-center rounded bg-primary text-white text-xs font-black">1</button>
              <button className="size-8 flex items-center justify-center rounded border border-slate-200 text-slate-600 text-xs font-black hover:bg-white">2</button>
              <button className="size-8 flex items-center justify-center rounded border border-slate-200 text-slate-400 hover:bg-white">
                <ICONS.ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

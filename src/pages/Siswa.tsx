import React, { useState } from 'react';
import { ICONS, COLORS } from '../constants';

const Siswa = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLembaga, setSelectedLembaga] = useState('Semua Lembaga');

  const students = [
    { id: 'S001', name: 'Ahmad Fauzi', lembaga: 'MI Al-Ikhlas', class: '6A', gender: 'Laki-laki', status: 'Aktif' },
    { id: 'S002', name: 'Siti Aminah', lembaga: 'MTs Al-Ikhlas', class: '8B', gender: 'Perempuan', status: 'Aktif' },
    { id: 'S003', name: 'Budi Santoso', lembaga: 'MA Al-Ikhlas', class: '11 IPA', gender: 'Laki-laki', status: 'Aktif' },
    { id: 'S004', name: 'Dewi Lestari', lembaga: 'MI Al-Ikhlas', class: '4C', gender: 'Perempuan', status: 'Aktif' },
    { id: 'S005', name: 'Rizky Pratama', lembaga: 'Ponpes Al-Ikhlas', class: 'Tahfidz 2', gender: 'Laki-laki', status: 'Aktif' },
    { id: 'S006', name: 'Laila Sari', lembaga: 'MTs Al-Ikhlas', class: '7A', gender: 'Perempuan', status: 'Aktif' },
    { id: 'S007', name: 'Farhan Hakim', lembaga: 'MA Al-Ikhlas', class: '12 IPS', gender: 'Laki-laki', status: 'Aktif' },
    { id: 'S008', name: 'Zahra Putri', lembaga: 'TPQ Al-Ikhlas', class: 'Iqro 4', gender: 'Perempuan', status: 'Aktif' },
  ];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          student.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLembaga = selectedLembaga === 'Semua Lembaga' || student.lembaga === selectedLembaga;
    return matchesSearch && matchesLembaga;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Data Siswa & Santri</h1>
          <p className="text-slate-500">Kelola informasi seluruh peserta didik yayasan</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <ICONS.Download size={18} />
            Export
          </button>
          <button className="btn-primary flex items-center gap-2">
            <ICONS.PlusCircle size={18} />
            Tambah Siswa
          </button>
        </div>
      </div>

      <div className="card">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <ICONS.Search size={18} />
            </span>
            <input 
              type="text" 
              placeholder="Cari nama atau NIS..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
            value={selectedLembaga}
            onChange={(e) => setSelectedLembaga(e.target.value)}
          >
            <option>Semua Lembaga</option>
            <option>MI Al-Ikhlas</option>
            <option>MTs Al-Ikhlas</option>
            <option>MA Al-Ikhlas</option>
            <option>TPQ Al-Ikhlas</option>
            <option>Ponpes Al-Ikhlas</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="pb-4 font-semibold text-slate-600">NIS</th>
                <th className="pb-4 font-semibold text-slate-600">Nama Lengkap</th>
                <th className="pb-4 font-semibold text-slate-600">Lembaga</th>
                <th className="pb-4 font-semibold text-slate-600">Kelas</th>
                <th className="pb-4 font-semibold text-slate-600">Jenis Kelamin</th>
                <th className="pb-4 font-semibold text-slate-600">Status</th>
                <th className="pb-4 font-semibold text-slate-600 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="py-4 text-sm font-medium text-slate-500">{student.id}</td>
                  <td className="py-4 text-sm font-bold text-slate-800">{student.name}</td>
                  <td className="py-4 text-sm text-slate-600">{student.lembaga}</td>
                  <td className="py-4 text-sm text-slate-600">{student.class}</td>
                  <td className="py-4 text-sm text-slate-600">{student.gender}</td>
                  <td className="py-4">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                      {student.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/10 transition-colors">
                        <ICONS.Eye size={18} />
                      </button>
                      <button className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-colors">
                        <ICONS.Settings size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Siswa;

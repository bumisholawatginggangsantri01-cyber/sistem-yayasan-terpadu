import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Keuangan from './pages/Keuangan';
import Akademik from './pages/Akademik';
import SDM from './pages/SDM';
import Laporan from './pages/Laporan';
import Lembaga from './pages/Lembaga';
import Siswa from './pages/Siswa';
import Settings from './pages/Settings';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="lembaga" element={<Lembaga />} />
          <Route path="siswa" element={<Siswa />} />
          <Route path="sdm" element={<SDM />} />
          <Route path="keuangan" element={<Keuangan />} />
          <Route path="laporan" element={<Laporan />} />
          <Route path="akademik" element={<Akademik />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

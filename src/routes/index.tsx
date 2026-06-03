import type { RouteObject } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';
import VisiMisi from '@/pages/profil/VisiMisi';
import Sejarah from '@/pages/profil/Sejarah';
import StrukturOrganisasi from '@/pages/profil/StrukturOrganisasi';
import TenagaPendidik from '@/pages/profil/TenagaPendidik';
import Kurikulum from '@/pages/akademik/Kurikulum';
import Ekstrakurikuler from '@/pages/akademik/Ekstrakurikuler';
import Prestasi from '@/pages/akademik/Prestasi';
import Jadwal from '@/pages/akademik/Jadwal';
import Berita from '@/pages/Berita';
import Kontak from '@/pages/Kontak';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'profil/visi-misi', element: <VisiMisi /> },
      { path: 'profil/sejarah', element: <Sejarah /> },
      { path: 'profil/struktur-organisasi', element: <StrukturOrganisasi /> },
      { path: 'profil/tenaga-pendidik', element: <TenagaPendidik /> },
      { path: 'akademik/kurikulum', element: <Kurikulum /> },
      { path: 'akademik/ekstrakurikuler', element: <Ekstrakurikuler /> },
      { path: 'akademik/prestasi', element: <Prestasi /> },
      { path: 'akademik/jadwal', element: <Jadwal /> },
      { path: 'berita', element: <Berita /> },
      { path: 'kontak', element: <Kontak /> },
    ],
  },
];

export default routes;

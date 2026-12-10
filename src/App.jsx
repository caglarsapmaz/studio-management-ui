import { useEffect } from 'react';
import './App.css';
import { studio } from './data/studioData.js';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { usePathname } from './router/navigation.js';
import { routes } from './routes.js';

// App yalnızca adrese bakıp hangi sayfanın gösterileceğine karar verir.
// Ortak parçalar DashboardLayout'ta, veriler pages/ içindeki sayfalarda, API çağrıları api/ içindedir.
export default function App() {
  const pathname = usePathname().replace(/\/+$/, '') || '/';
  const route = routes.find((item) => item.path === pathname);
  const Page = route ? route.page : NotFoundPage;

  useEffect(() => {
    document.title = `${route ? route.label : 'Sayfa bulunamadı'} · ${studio.name}`;
  }, [route]);

  return (
    <DashboardLayout>
      <Page />
    </DashboardLayout>
  );
}

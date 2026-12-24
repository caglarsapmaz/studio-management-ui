import { useEffect } from 'react';
import './App.css';
import { studio } from './data/studioData.js';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { usePathname } from './router/navigation.js';
import { routes } from './routes.js';

// "/uyeler" → { route, id: null }, "/uyeler/5" → { route, id: 5 }
function matchRoute(pathname) {
  const exact = routes.find((item) => item.path === pathname);
  if (exact) return { route: exact, id: null };

  const [, path, id] = /^(\/[^/]+)\/(\d+)$/.exec(pathname) ?? [];
  return { route: routes.find((item) => item.hasId && item.path === path), id: Number(id) };
}

// App yalnızca adrese bakıp hangi sayfanın gösterileceğine karar verir.
// Ortak parçalar DashboardLayout'ta, veriler pages/ içindeki sayfalarda, API çağrıları api/ içindedir.
export default function App() {
  const pathname = usePathname().replace(/\/+$/, '') || '/';
  const { route, id } = matchRoute(pathname);
  const Page = route ? route.page : NotFoundPage;

  useEffect(() => {
    document.title = `${route ? route.label : 'Sayfa bulunamadı'} · ${studio.name}`;
  }, [route]);

  return (
    <DashboardLayout>
      {/* key sayfa değişince kutuyu yeniden oluşturur; giriş hareketleri böylece her sayfada bir kez oynar */}
      <div className="view" key={route ? route.path : pathname}>
        <Page id={id} />
      </div>
    </DashboardLayout>
  );
}

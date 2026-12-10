import Toolbar from '../components/Toolbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import AppFooter from '../components/AppFooter.jsx';

// Her sayfada aynı kalan üç parça (üst bar, menü, alt bilgi) burada bir kez yerleştirilir.
// Sayfalar yalnızca kendi içeriklerini children olarak verir.
export default function DashboardLayout({ children }) {
  return (
    <div className="page">
      <div className="frame">
        <Toolbar />
        <div className="layout">
          <Sidebar />
          <main className="content">{children}</main>
        </div>
        <AppFooter />
      </div>
    </div>
  );
}

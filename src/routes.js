import HomePage from './pages/HomePage.jsx';
import SchedulePage from './pages/SchedulePage.jsx';
import MembersPage from './pages/MembersPage.jsx';
import TrainersPage from './pages/TrainersPage.jsx';
import RoomsPage from './pages/RoomsPage.jsx';
import ReportsPage from './pages/ReportsPage.jsx';

// Uygulamadaki sayfalar. Hem menü (Sidebar) hem de sayfa seçimi (App) bu listeyi kullanır.
// hasId: adres sonunda kayıt kimliği alabilir (/uyeler/5 → sayfaya id={5} gider).
// service: sayfanın veri aldığı backend servisi (studio-management-api/Services).
export const routes = [
  { path: '/', label: 'Genel Bakış', icon: 'home', page: HomePage, service: 'DashboardService' },
  { path: '/program', label: 'Ders Programı', icon: 'calendar', page: SchedulePage, service: 'SessionService' },
  { path: '/uyeler', label: 'Üyeler', icon: 'users', page: MembersPage, hasId: true, service: 'MemberService, MemberLessonService, MembershipFeeService' },
  { path: '/egitmenler', label: 'Eğitmenler', icon: 'user', page: TrainersPage, hasId: true, service: 'TrainerService' },
  { path: '/salonlar', label: 'Salonlar', icon: 'door', page: RoomsPage, service: 'RoomService, LessonTypeService' },
  { path: '/raporlar', label: 'Raporlar', icon: 'wallet', page: ReportsPage, service: 'ReportService' }
];

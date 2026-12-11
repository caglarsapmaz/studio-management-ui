import HomePage from './pages/HomePage.jsx';
import SchedulePage from './pages/SchedulePage.jsx';
import MembersPage from './pages/MembersPage.jsx';
import TrainersPage from './pages/TrainersPage.jsx';
import RoomsPage from './pages/RoomsPage.jsx';

// Uygulamadaki sayfalar. Hem menü (Sidebar) hem de sayfa seçimi (App) bu listeyi kullanır.
// service: sayfanın veri aldığı backend servisi (studio-management-api/Services).
export const routes = [
  { path: '/', label: 'Genel Bakış', icon: 'home', page: HomePage, service: 'DashboardService' },
  { path: '/program', label: 'Ders Programı', icon: 'calendar', page: SchedulePage, service: 'SessionService' },
  { path: '/uyeler', label: 'Üyeler', icon: 'users', page: MembersPage, service: 'MemberService, MemberLessonService, MembershipFeeService' },
  { path: '/egitmenler', label: 'Eğitmenler', icon: 'user', page: TrainersPage, service: 'TrainerService' },
  { path: '/salonlar', label: 'Salonlar', icon: 'door', page: RoomsPage, service: 'RoomService, LessonTypeService' }
];

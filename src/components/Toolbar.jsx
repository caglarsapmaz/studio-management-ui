import { studio } from '../data/studioData.js';
import useNow from '../hooks/useNow.js';
import { toIsoDate } from '../utils/format.js';
import Icon from './Icon.jsx';
import NavLink from './NavLink.jsx';

function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2c.8 5.5 4.5 9.2 10 10-5.5.8-9.2 4.5-10 10-.8-5.5-4.5-9.2-10-10 5.5-.8 9.2-4.5 10-10Z" />
    </svg>
  );
}

// Üst bar: stüdyo adı yerel veriden gelir (backend'de karşılığı yok).
export default function Toolbar() {
  const now = useNow();
  const dayMonth = new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long'
  }).format(now);
  const weekday = new Intl.DateTimeFormat('tr-TR', { weekday: 'long' }).format(now);

  return (
    <header className="topbar">
      <NavLink to="/" className="brand pill">
        <LogoMark />
        <span>{studio.name}</span>
      </NavLink>

      <div className="account pill">
        <span className="today">
          <Icon name="calendar" />
          <time dateTime={toIsoDate(now)}>
            {dayMonth}
            <span className="weekday"> {weekday}</span>
          </time>
        </span>
        <span className="avatar avatar-dark" aria-hidden="true">Y</span>
        <span className="account-name">Yönetici</span>
      </div>
    </header>
  );
}

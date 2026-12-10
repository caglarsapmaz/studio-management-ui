import { routes } from '../routes.js';
import Icon from './Icon.jsx';
import NavLink from './NavLink.jsx';

// Menü routes.js'ten üretilir; yeni sayfa eklemek için yalnızca o listeye satır eklenir.
export default function Sidebar() {
  return (
    <nav className="sidebar" aria-label="Panel">
      <ul>
        {routes.map((route) => (
          <li key={route.path}>
            <NavLink to={route.path} className="side-link">
              <Icon name={route.icon} />
              <span>{route.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

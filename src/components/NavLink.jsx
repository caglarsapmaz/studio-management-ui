import { navigate, usePathname } from '../router/navigation.js';

// Normal bir <a> gibi davranır; tıklanınca sayfayı yeniden yüklemeden adresi değiştirir.
// Cmd/Ctrl ile tıklamak (yeni sekmede açmak) tarayıcının kendi davranışında kalır.
export default function NavLink({ to, className, children }) {
  const pathname = usePathname();

  function handleClick(event) {
    const modified =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (event.defaultPrevented || event.button !== 0 || modified) return;
    event.preventDefault();
    navigate(to);
  }

  return (
    <a
      href={to}
      className={className}
      aria-current={pathname === to ? 'page' : undefined}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}

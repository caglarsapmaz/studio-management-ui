import { useSyncExternalStore } from 'react';

// Kütüphanesiz küçük yönlendirici: adres çubuğu tarayıcının History API'si ile değişir,
// sayfa yeniden yüklenmez. Geri / ileri tuşları "popstate" olayıyla yakalanır.
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener('popstate', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('popstate', listener);
  };
}

export function navigate(path) {
  if (path === window.location.pathname) return;
  window.history.pushState(null, '', path);
  listeners.forEach((listener) => listener());
  window.scrollTo({ top: 0 });
}

export function usePathname() {
  return useSyncExternalStore(subscribe, () => window.location.pathname);
}

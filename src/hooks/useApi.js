import { useCallback, useEffect, useState } from 'react';

// Bir API fonksiyonunu çağırır ve sonucunu { data, error, loading, reload } olarak verir.
// fetcher değişirse (ör. başka bir tarih seçilince) istek yeniden atılır;
// bu yüzden parametreli fetcher'lar useCallback ile oluşturulmalıdır.
export default function useApi(fetcher) {
  const [reloadCount, setReloadCount] = useState(0);
  const [result, setResult] = useState({
    fetcher: null,
    reloadCount: -1,
    data: null,
    error: null
  });

  useEffect(() => {
    let active = true;

    fetcher().then(
      (data) => active && setResult({ fetcher, reloadCount, data, error: null }),
      (error) => active && setResult({ fetcher, reloadCount, data: null, error })
    );

    // Sayfa değişince ya da yeni istek başlayınca eski yanıt ekrana yazılmaz.
    return () => {
      active = false;
    };
  }, [fetcher, reloadCount]);

  const reload = useCallback(() => setReloadCount((count) => count + 1), []);
  const sameRequest = result.fetcher === fetcher;
  const loading = !sameRequest || result.reloadCount !== reloadCount;

  return {
    // Yeniden yüklerken eski veri ekranda kalır; farklı bir istekte gösterilmez.
    data: sameRequest ? result.data : null,
    error: loading ? null : result.error,
    loading,
    reload
  };
}

import { useEffect, useState } from 'react';

// Ders durumlarının (Sıradaki, Başladı...) güncel kalması için saati dakikada bir yeniler.
export default function useNow() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  return now;
}

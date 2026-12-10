// STATUS_LABELS: durum kodunu (next, planned...) ekranda görünen Türkçe yazıya çeviren sözlük.
export const STATUS_LABELS = {
  next: 'Sıradaki',
  planned: 'Planlı',
  started: 'Başladı',
  past: 'Geçti'
};

// API saati "17.00" biçiminde metin olarak gönderir.
export function toMinutes(time) {
  const [hours, minutes] = time.split('.').map(Number);
  return hours * 60 + minutes;
}

// Ders bitiş saati API'de olmadığı için durum yalnızca başlangıç saatine göre belirlenir.
export function withStatus(sessions, now) {
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const sorted = [...sessions].sort(
    (a, b) => toMinutes(a.time) - toMinutes(b.time)
  );
  const nextIndex = sorted.findIndex(
    (session) => toMinutes(session.time) > nowMinutes
  );
  const lastStartedIndex =
    nextIndex === -1 ? sorted.length - 1 : nextIndex - 1;

  const items = sorted.map((session, index) => {
    let status = 'past';
    if (index === nextIndex) status = 'next';
    else if (nextIndex !== -1 && index > nextIndex) status = 'planned';
    else if (index === lastStartedIndex) status = 'started';
    return { ...session, status };
  });

  const featured =
    nextIndex === -1 ? items[items.length - 1] : items[nextIndex];

  return { items, featured };
}

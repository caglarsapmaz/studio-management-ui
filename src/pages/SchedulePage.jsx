import { useCallback, useState } from 'react';
import { getRooms, getSessions } from '../api/studioApi.js';
import useApi from '../hooks/useApi.js';
import { addDays, formatLongDate, toIsoDate } from '../utils/format.js';
import AsyncState from '../components/AsyncState.jsx';
import Icon from '../components/Icon.jsx';
import NewSessionForm from '../components/NewSessionForm.jsx';
import PageHeader from '../components/PageHeader.jsx';
import ScheduleTable from '../components/ScheduleTable.jsx';

// Ders Programı → SessionService (GetSessions, Create) + CatalogService.GetRooms
// Ağ istekleri: GET /api/rooms (bir kez), GET /api/sessions?date=…&roomId=… (filtre değişince).
export default function SchedulePage() {
  const todayIso = toIsoDate(new Date());
  const [date, setDate] = useState(todayIso);
  const [roomId, setRoomId] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [notice, setNotice] = useState('');

  const rooms = useApi(getRooms);
  const loadSessions = useCallback(() => getSessions({ date, roomId }), [date, roomId]);
  const sessions = useApi(loadSessions);

  function changeDate(next) {
    if (next) setDate(next);
    setNotice('');
  }

  function handleCreated(session) {
    setFormOpen(false);
    setNotice(
      `${session.lesson} dersi ${formatLongDate(session.date)} saat ${session.time} için eklendi.`
    );
    const visible =
      session.date === date && (!roomId || Number(roomId) === session.roomId);
    if (visible) {
      sessions.reload();
    } else {
      setDate(session.date);
      setRoomId('');
    }
  }

  return (
    <>
      <PageHeader title="Ders Programı" description={formatLongDate(date)}>
        {!formOpen && (
          <button type="button" className="btn btn-primary" onClick={() => setFormOpen(true)}>
            <Icon name="plus" />
            Yeni ders
          </button>
        )}
      </PageHeader>

      {formOpen && (
        <NewSessionForm
          rooms={rooms.data}
          defaultDate={date}
          onCreated={handleCreated}
          onCancel={() => setFormOpen(false)}
        />
      )}

      <section className="panel" aria-label="Ders listesi">
        <div className="filters">
          <div className="day-switch">
            <button
              type="button"
              className="icon-btn"
              onClick={() => changeDate(addDays(date, -1))}
              aria-label="Önceki gün"
            >
              <Icon name="chevronLeft" />
            </button>
            <label className="field">
              <span>Tarih</span>
              <input type="date" value={date} onChange={(event) => changeDate(event.target.value)} />
            </label>
            <button
              type="button"
              className="icon-btn"
              onClick={() => changeDate(addDays(date, 1))}
              aria-label="Sonraki gün"
            >
              <Icon name="chevronRight" />
            </button>
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => changeDate(todayIso)}
              disabled={date === todayIso}
            >
              Bugün
            </button>
          </div>

          {/* Segment kontrolü; uiverse.io/Yaya12085 radio buttons'tan uyarlandı. */}
          <fieldset className="segmented-field">
            <legend>Salon</legend>
            <div className="segmented">
              {[{ id: '', name: 'Tümü' }, ...(rooms.data ?? [])].map((room) => (
                <label key={room.id || 'all'} className="segment">
                  <input
                    type="radio"
                    name="room"
                    value={room.id}
                    checked={roomId === String(room.id)}
                    onChange={(event) => setRoomId(event.target.value)}
                  />
                  <span>{room.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {notice && (
          <p className="notice" role="status">
            {notice}
          </p>
        )}

        <AsyncState
          state={sessions}
          isEmpty={(rows) => rows.length === 0}
          emptyText={
            roomId
              ? 'Seçilen salonda bu gün için ders yok.'
              : 'Bu gün için planlanmış ders yok. "Yeni ders" ile ekleyebilirsiniz.'
          }
        >
          {(rows) => <ScheduleTable rows={rows} />}
        </AsyncState>
      </section>
    </>
  );
}

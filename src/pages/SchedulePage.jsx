import { useCallback, useState } from 'react';
import { getRooms } from '../services/room.service.js';
import { deleteSession, getSessions } from '../services/session.service.js';
import useApi from '../hooks/useApi.js';
import { addDays, formatLongDate, toIsoDate } from '../utils/format.js';
import AsyncState from '../components/AsyncState.jsx';
import Icon from '../components/Icon.jsx';
import PageHeader from '../components/PageHeader.jsx';
import ScheduleTable from '../components/ScheduleTable.jsx';
import SessionForm from '../components/SessionForm.jsx';
import SessionMembers from '../components/SessionMembers.jsx';

// Ders Programı → SessionService (oturum CRUD ve katılımcılar) + RoomService.GetRooms
// Ağ istekleri: getRooms (bir kez), getSessions?date=…&roomId=… (filtre değişince).
export default function SchedulePage() {
  const todayIso = toIsoDate(new Date());
  const [date, setDate] = useState(todayIso);
  const [roomId, setRoomId] = useState('');
  // Açık olan panel: null, { type: 'new' }, { type: 'edit', session } veya { type: 'members', session }
  const [panel, setPanel] = useState(null);
  const [notice, setNotice] = useState('');

  const rooms = useApi(getRooms);
  const loadSessions = useCallback(() => getSessions({ date, roomId }), [date, roomId]);
  const sessions = useApi(loadSessions);

  function changeDate(next) {
    if (next) setDate(next);
    setPanel(null);
    setNotice('');
  }

  function openPanel(next) {
    setPanel(next);
    setNotice('');
    // Panel tablonun üstünde açılır; uzun listede görünür kalsın.
    window.scrollTo({ top: 0 });
  }

  function handleSaved(session) {
    setPanel(null);
    setNotice(
      `${session.lesson} dersi ${formatLongDate(session.date)} saat ${session.time} için kaydedildi.`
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

  async function handleDelete(session) {
    await deleteSession(session.id);
    setPanel(null);
    setNotice(`${session.time} ${session.lesson} oturumu silindi.`);
    sessions.reload();
  }

  return (
    <>
      <PageHeader title="Ders Programı" description={formatLongDate(date)}>
        {panel?.type !== 'new' && (
          <button type="button" className="btn btn-primary" onClick={() => openPanel({ type: 'new' })}>
            <Icon name="plus" />
            Yeni ders
          </button>
        )}
      </PageHeader>

      {panel?.type === 'members' && (
        <SessionMembers
          key={panel.session.id}
          session={panel.session}
          onClose={() => setPanel(null)}
        />
      )}
      {(panel?.type === 'new' || panel?.type === 'edit') && (
        <SessionForm
          key={panel.session?.id ?? 'new'}
          session={panel.session}
          rooms={rooms.data}
          defaultDate={date}
          onSaved={handleSaved}
          onCancel={() => setPanel(null)}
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
          {(rows) => (
            <ScheduleTable
              rows={rows}
              onEdit={(session) => openPanel({ type: 'edit', session })}
              onMembers={(session) => openPanel({ type: 'members', session })}
              onDelete={handleDelete}
            />
          )}
        </AsyncState>
      </section>
    </>
  );
}

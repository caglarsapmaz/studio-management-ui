import { getLessonTypes, getRooms, getTodaySessions } from '../api/studioApi.js';
import useApi from '../hooks/useApi.js';
import useNow from '../hooks/useNow.js';
import { withStatus } from '../utils/schedule.js';
import AsyncState from '../components/AsyncState.jsx';
import PageHeader from '../components/PageHeader.jsx';
import SessionList from '../components/SessionList.jsx';

// Salonlar → RoomService.GetRooms + LessonTypeService.GetLessonTypes + SessionService.GetToday
// Bugünkü dersler tek istekle alınır ve salona göre burada gruplanır
// (her salon için ayrı getSessions?roomId= isteği atılmaz).
export default function RoomsPage() {
  const now = useNow();
  const rooms = useApi(getRooms);
  const today = useApi(getTodaySessions);
  const lessonTypes = useApi(getLessonTypes);

  const todayItems = today.data ? withStatus(today.data, now).items : null;

  return (
    <>
      <PageHeader
        title="Salonlar"
        description="Salonlar, bugünkü kullanımları ve stüdyoda verilen ders türleri"
      />

      <section className="panel panel-wide" aria-label="Salonlar">
        <AsyncState
          state={rooms}
          isEmpty={(data) => data.length === 0}
          emptyText="Kayıtlı salon yok."
        >
          {(data) => (
            <ul className="room-list">
              {data.map((room) => {
                const roomSessions = todayItems?.filter((s) => s.room === room.name);
                return (
                  <li key={room.id} className="room">
                    <div className="room-head">
                      <h2>{room.name}</h2>
                      {roomSessions && (
                        <span className="count">{roomSessions.length} ders</span>
                      )}
                    </div>
                    {!roomSessions ? (
                      <p className="hint">Bugünkü dersler yükleniyor…</p>
                    ) : roomSessions.length === 0 ? (
                      <p className="hint">Bugün bu salonda ders yok.</p>
                    ) : (
                      <SessionList items={roomSessions} hideRoom />
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </AsyncState>
        {today.error && (
          <p className="form-error" role="alert">
            Bugünkü dersler alınamadı: {today.error.message}
          </p>
        )}
      </section>

      <section className="panel panel-wide" aria-label="Ders türleri">
        <div className="section-head">
          <h2>Ders türleri</h2>
          {lessonTypes.data && <span className="count">{lessonTypes.data.length} tür</span>}
        </div>
        <AsyncState
          state={lessonTypes}
          isEmpty={(data) => data.length === 0}
          emptyText="Tanımlı ders türü yok."
          lines={1}
        >
          {(data) => (
            <ul className="chips lesson-types">
              {data.map((type) => (
                <li key={type.id} className="chip chip-outline">
                  {type.name}
                </li>
              ))}
            </ul>
          )}
        </AsyncState>
      </section>
    </>
  );
}

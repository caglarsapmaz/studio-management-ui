import {
  createLessonType,
  deleteLessonType,
  getLessonTypes,
  updateLessonType
} from '../services/lessonType.service.js';
import { createRoom, deleteRoom, getRooms, updateRoom } from '../services/room.service.js';
import { getSessions } from '../services/session.service.js';
import useApi from '../hooks/useApi.js';
import useNow from '../hooks/useNow.js';
import { toIsoDate } from '../utils/format.js';
import { withStatus } from '../utils/schedule.js';
import AsyncState from '../components/AsyncState.jsx';
import NameForm from '../components/NameForm.jsx';
import PageHeader from '../components/PageHeader.jsx';
import RecordActions from '../components/RecordActions.jsx';
import SessionList from '../components/SessionList.jsx';

// Tam DTO istenir: eşleştirme adla değil roomId ile yapılır.
const loadToday = () => getSessions({ date: toIsoDate(new Date()) });

// Salonlar → RoomService (CRUD) + LessonTypeService (CRUD) + SessionService.GetSessions
// Bugünkü dersler tek istekle alınır ve salona göre burada gruplanır
// (her salon için ayrı getSessions?roomId= isteği atılmaz).
export default function RoomsPage() {
  const now = useNow();
  const rooms = useApi(getRooms);
  const today = useApi(loadToday);
  const lessonTypes = useApi(getLessonTypes);

  const todayItems = today.data ? withStatus(today.data, now).items : null;

  return (
    <>
      <PageHeader
        title="Salonlar"
        description="Salonlar, bugünkü kullanımları ve stüdyoda verilen ders türleri"
      />

      <section className="panel panel-wide" aria-label="Salonlar">
        <NameForm
          label="Yeni salon"
          placeholder="Salon adı"
          submitLabel="Salon ekle"
          onSave={async (name) => {
            await createRoom(name);
            rooms.reload();
          }}
        />
        <AsyncState
          state={rooms}
          isEmpty={(data) => data.length === 0}
          emptyText="Kayıtlı salon yok."
        >
          {(data) => (
            <ul className="room-list">
              {data.map((room) => {
                const roomSessions = todayItems?.filter((s) => s.roomId === room.id);
                return (
                  <li key={room.id} className="room">
                    <div className="room-head">
                      <h2>{room.name}</h2>
                      {roomSessions && (
                        <span className="count">{roomSessions.length} ders</span>
                      )}
                    </div>
                    {!roomSessions ? (
                      // Hata olursa nedeni listenin altında bir kez yazılır.
                      !today.error && <p className="hint">Bugünkü dersler yükleniyor…</p>
                    ) : roomSessions.length === 0 ? (
                      <p className="hint">Bugün bu salonda ders yok.</p>
                    ) : (
                      <SessionList items={roomSessions} hideRoom />
                    )}
                    <RecordActions
                      name={room.name}
                      label="Salon adı"
                      question={`${room.name} silinsin mi?`}
                      onRename={async (name) => {
                        await updateRoom(room.id, name);
                        rooms.reload();
                      }}
                      onDelete={async () => {
                        await deleteRoom(room.id);
                        rooms.reload();
                      }}
                    />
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
        <NameForm
          label="Yeni ders türü"
          placeholder="Ders türü adı"
          submitLabel="Ders türü ekle"
          onSave={async (name) => {
            await createLessonType(name);
            lessonTypes.reload();
          }}
        />
        <AsyncState
          state={lessonTypes}
          isEmpty={(data) => data.length === 0}
          emptyText="Tanımlı ders türü yok."
          lines={1}
        >
          {(data) => (
            <ul className="record-list">
              {data.map((type) => (
                <li key={type.id} className="record">
                  <strong>{type.name}</strong>
                  <RecordActions
                    name={type.name}
                    label="Ders türü adı"
                    question={`${type.name} ders türü silinsin mi?`}
                    onRename={async (name) => {
                      await updateLessonType(type.id, name);
                      lessonTypes.reload();
                      today.reload();
                    }}
                    onDelete={async () => {
                      await deleteLessonType(type.id);
                      lessonTypes.reload();
                    }}
                  />
                </li>
              ))}
            </ul>
          )}
        </AsyncState>
      </section>
    </>
  );
}

import { useCallback } from 'react';
import { getSessions } from '../services/session.service.js';
import {
  createTrainer,
  deleteTrainer,
  getTrainerFee,
  getTrainers,
  updateTrainer,
  updateTrainerFee
} from '../services/trainer.service.js';
import useApi from '../hooks/useApi.js';
import useNow from '../hooks/useNow.js';
import { formatMoney, initial, toIsoDate } from '../utils/format.js';
import { withStatus } from '../utils/schedule.js';
import AsyncState from '../components/AsyncState.jsx';
import MoneyForm from '../components/MoneyForm.jsx';
import NameForm from '../components/NameForm.jsx';
import PageHeader from '../components/PageHeader.jsx';
import RecordActions from '../components/RecordActions.jsx';
import SessionList from '../components/SessionList.jsx';
import { navigate } from '../router/navigation.js';

// Tam DTO istenir: eşleştirme adla değil trainerId ile yapılır (aynı adlı iki eğitmen karışmaz).
const loadToday = () => getSessions({ date: toIsoDate(new Date()) });

// Saatlik ücret yalnızca seçilen eğitmen için istenir (her eğitmene ayrı istek atılmaz).
function TrainerDetail({ trainer, sessions, sessionsError, onRenamed, onDeleted }) {
  const loadFee = useCallback(() => getTrainerFee(trainer.id), [trainer.id]);
  const fee = useApi(loadFee);

  async function saveFee(amount) {
    await updateTrainerFee(trainer.id, amount);
    fee.reload();
  }

  return (
    <div className="detail">
      <div className="detail-head">
        <span className="avatar avatar-lg tone-1" aria-hidden="true">
          {initial(trainer.name)}
        </span>
        <div>
          <h2>{trainer.name}</h2>
          <p>
            {fee.data
              ? `Saatlik ücret ${formatMoney(fee.data.hourlyFee)}`
              : fee.error
                ? 'Ücret bilgisi alınamadı'
                : 'Ücret bilgisi yükleniyor'}
          </p>
        </div>
      </div>

      <section className="detail-section">
        <h3>Eğitmen kaydı</h3>
        <RecordActions
          name={trainer.name}
          label="Eğitmen adı"
          rule="person"
          question={`${trainer.name} silinsin mi?`}
          onRename={async (name) => {
            await updateTrainer(trainer.id, name);
            onRenamed();
          }}
          onDelete={async () => {
            await deleteTrainer(trainer.id);
            onDeleted();
          }}
        />
      </section>

      <section className="detail-section">
        <h3>Saatlik ücret</h3>
        <AsyncState state={fee} lines={1}>
          {(data) => (
            <MoneyForm
              key={data.hourlyFee}
              label="Saatlik ücret"
              value={data.hourlyFee}
              onSave={saveFee}
            />
          )}
        </AsyncState>
      </section>

      <section className="detail-section">
        <h3>Bugünkü dersleri</h3>
        {sessionsError ? (
          <p className="form-error" role="alert">
            Bugünkü dersler alınamadı: {sessionsError.message}
          </p>
        ) : sessions === null ? (
          <p className="hint">Bugünkü dersler yükleniyor…</p>
        ) : sessions.length === 0 ? (
          <p className="hint">Bugün dersi yok.</p>
        ) : (
          <SessionList items={sessions} hideTrainer />
        )}
      </section>
    </div>
  );
}

// Eğitmenler → TrainerService (CRUD ve saatlik ücret) + SessionService.GetSessions
// id adresten gelir (/egitmenler/2): App.jsx → matchRoute.
export default function TrainersPage({ id }) {
  const now = useNow();
  const trainers = useApi(getTrainers);
  const today = useApi(loadToday);

  const list = trainers.data ?? [];
  const selected = (id ? list.find((t) => t.id === id) : list[0]) ?? null;
  const todayItems = today.data ? withStatus(today.data, now).items : null;
  const sessionsOf = (trainerId) =>
    todayItems?.filter((s) => s.trainerId === trainerId) ?? null;

  async function handleCreate(name) {
    const created = await createTrainer(name);
    trainers.reload();
    navigate(`/egitmenler/${created.id}`);
  }

  return (
    <>
      <PageHeader
        title="Eğitmenler"
        description={
          trainers.data
            ? `${trainers.data.length} eğitmen`
            : trainers.error
              ? 'Eğitmen listesi alınamadı'
              : 'Eğitmen listesi yükleniyor'
        }
      />

      <div className="split">
        <section className="panel list-panel" aria-label="Eğitmen listesi">
          <NameForm
            label="Yeni eğitmen"
            placeholder="Ad"
            submitLabel="Eğitmen ekle"
            rule="person"
            onSave={handleCreate}
          />
          <AsyncState
            state={trainers}
            isEmpty={(data) => data.length === 0}
            emptyText="Kayıtlı eğitmen yok."
            lines={4}
          >
            {() => (
              <ul className="pick-list">
                {list.map((trainer) => {
                  const count = sessionsOf(trainer.id)?.length;
                  return (
                    <li key={trainer.id}>
                      <button
                        type="button"
                        className="pick"
                        aria-pressed={trainer.id === selected?.id}
                        onClick={() => navigate(`/egitmenler/${trainer.id}`)}
                      >
                        <span className="avatar tone-1" aria-hidden="true">
                          {initial(trainer.name)}
                        </span>
                        <span>{trainer.name}</span>
                        {count !== undefined && (
                          <span className={`badge ${count ? 'badge-started' : 'badge-planned'}`}>
                            {count ? `Bugün ${count} ders` : 'Bugün boş'}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </AsyncState>
        </section>

        <section className="panel" aria-label="Eğitmen ayrıntısı">
          {selected ? (
            <TrainerDetail
              key={selected.id}
              trainer={selected}
              sessions={sessionsOf(selected.id)}
              sessionsError={today.error}
              onRenamed={trainers.reload}
              onDeleted={() => {
                trainers.reload();
                navigate('/egitmenler');
              }}
            />
          ) : (
            <p className="state state-empty">
              {trainers.loading
                ? 'Eğitmen yükleniyor…'
                : id && trainers.data
                  ? `${id} numaralı eğitmen bulunamadı; silinmiş olabilir.`
                  : 'Ayrıntılarını görmek için bir eğitmen seçin.'}
            </p>
          )}
        </section>
      </div>
    </>
  );
}

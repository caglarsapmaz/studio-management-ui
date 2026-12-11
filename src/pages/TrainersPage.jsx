import { useCallback, useState } from 'react';
import { getTodaySessions, getTrainerFee, getTrainers, updateTrainerFee } from '../api/studioApi.js';
import useApi from '../hooks/useApi.js';
import useNow from '../hooks/useNow.js';
import { formatMoney, initial } from '../utils/format.js';
import { withStatus } from '../utils/schedule.js';
import AsyncState from '../components/AsyncState.jsx';
import MoneyForm from '../components/MoneyForm.jsx';
import PageHeader from '../components/PageHeader.jsx';
import SessionList from '../components/SessionList.jsx';

// Saatlik ücret yalnızca seçilen eğitmen için istenir (her eğitmene ayrı istek atılmaz).
function TrainerDetail({ trainer, sessions }) {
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
            {fee.data ? `Saatlik ücret ${formatMoney(fee.data.hourlyFee)}` : 'Ücret bilgisi yükleniyor'}
          </p>
        </div>
      </div>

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
        {sessions === null ? (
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

// Eğitmenler → TrainerService (GetTrainers, Get/UpdateTrainerFee) + SessionService.GetToday
export default function TrainersPage() {
  const now = useNow();
  const trainers = useApi(getTrainers);
  const today = useApi(getTodaySessions);
  const [selectedId, setSelectedId] = useState(null);

  const list = trainers.data ?? [];
  const selected = list.find((t) => t.id === selectedId) ?? list[0] ?? null;
  const todayItems = today.data ? withStatus(today.data, now).items : null;
  const sessionsOf = (name) => todayItems?.filter((s) => s.trainer === name) ?? null;

  return (
    <>
      <PageHeader
        title="Eğitmenler"
        description={trainers.data ? `${trainers.data.length} eğitmen` : 'Eğitmen listesi yükleniyor'}
      />

      <div className="split">
        <section className="panel list-panel" aria-label="Eğitmen listesi">
          <AsyncState
            state={trainers}
            isEmpty={(data) => data.length === 0}
            emptyText="Kayıtlı eğitmen yok."
            lines={4}
          >
            {() => (
              <ul className="pick-list">
                {list.map((trainer) => {
                  const count = sessionsOf(trainer.name)?.length;
                  return (
                    <li key={trainer.id}>
                      <button
                        type="button"
                        className="pick"
                        aria-pressed={trainer.id === selected?.id}
                        onClick={() => setSelectedId(trainer.id)}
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
              sessions={sessionsOf(selected.name)}
            />
          ) : (
            <p className="state state-empty">Ayrıntılarını görmek için bir eğitmen seçin.</p>
          )}
        </section>
      </div>
    </>
  );
}

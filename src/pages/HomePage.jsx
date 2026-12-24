import { getSummary } from '../services/dashboard.service.js';
import { getTodaySessions } from '../services/session.service.js';
import useApi from '../hooks/useApi.js';
import useNow from '../hooks/useNow.js';
import { STATUS_LABELS, withStatus } from '../utils/schedule.js';
import AsyncState from '../components/AsyncState.jsx';
import Gauge from '../components/Gauge.jsx';
import Icon from '../components/Icon.jsx';
import Landscape from '../components/Landscape.jsx';
import NavLink from '../components/NavLink.jsx';
import SessionList from '../components/SessionList.jsx';
import StatCard from '../components/StatCard.jsx';

// Genel Bakış → DashboardService + SessionService.GetToday
// Ağ istekleri: getDashboardSummary, getTodaySessions (toplam 2).
export default function HomePage() {
  const now = useNow();
  const summary = useApi(getSummary);
  const today = useApi(getTodaySessions);

  const schedule = today.data ? withStatus(today.data, now) : null;
  const featured = schedule?.featured;
  const busyTrainers = today.data ? new Set(today.data.map((s) => s.trainer)).size : 0;

  return (
    <div className="home-grid">
      <section className="panel panel-left" aria-label="Bugünün dersleri">
        <div className="hero">
          <Landscape />

          {featured && (
            <article className="feature-card">
              <div className="feature-head">
                <h2>{featured.lesson}</h2>
                <span className={`badge badge-${featured.status}`}>
                  {featured.status === 'next' ? STATUS_LABELS.next : 'Son ders'}
                </span>
              </div>
              <p className="feature-room">{featured.room}</p>
              <dl className="feature-tiles">
                <div>
                  <dt>
                    <Icon name="clock" />
                    <span className="visually-hidden">Saat</span>
                  </dt>
                  <dd>{featured.time}</dd>
                </div>
                <div>
                  <dt>
                    <Icon name="user" />
                    <span className="visually-hidden">Eğitmen</span>
                  </dt>
                  <dd>{featured.trainer}</dd>
                </div>
              </dl>
            </article>
          )}

          <NavLink to="/program" className="hero-link">
            <span className="hero-link-icon">
              <Icon name="arrow" />
            </span>
            Ders programı
          </NavLink>
        </div>

        <div className="schedule">
          <div className="section-head">
            <h2>Bugünün Ders Programı</h2>
            {today.data && <span className="count">{today.data.length} ders</span>}
          </div>
          <AsyncState
            state={today}
            isEmpty={(rows) => rows.length === 0}
            emptyText="Bugün için planlanmış ders yok."
          >
            {() => <SessionList items={schedule.items} />}
          </AsyncState>
        </div>
      </section>

      <section className="panel panel-right" aria-label="Stüdyo özeti">
        <div className="headline">
          <h1 className="display">
            Bugün stüdyoda{' '}
            <span className="outlined">{today.data ? today.data.length : '…'} ders</span>{' '}
            var
          </h1>
          {schedule && schedule.items.length > 0 && (
            <p className="lede">
              İlk ders saat {schedule.items[0].time}, son ders saat{' '}
              {schedule.items[schedule.items.length - 1].time}. Bugün {busyTrainers}{' '}
              eğitmen derste.
            </p>
          )}
        </div>

        <AsyncState state={summary} lines={2}>
          {(data) => (
            <div className="home-summary">
              <div className="stats">
                <StatCard label="Salon" value={data.rooms} />
                <StatCard label="Üye" value={data.members} />
                <StatCard label="Eğitmen" value={data.trainers} />
              </div>

              {today.data && (
                <article className="card trainers-card">
                  <h2>Bugün derste olan eğitmenler</h2>
                  <Gauge value={busyTrainers} total={data.trainers} unit="eğitmen" />
                  <NavLink to="/egitmenler" className="text-link">
                    Eğitmenleri gör
                  </NavLink>
                </article>
              )}
            </div>
          )}
        </AsyncState>
      </section>
    </div>
  );
}

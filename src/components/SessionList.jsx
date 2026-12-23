import Icon from './Icon.jsx';
import { STATUS_LABELS } from '../utils/schedule.js';

// Bugünün derslerini durum rozetiyle listeler. items, withStatus() çıktısıdır.
export default function SessionList({ items, hideRoom = false, hideTrainer = false }) {
  return (
    <ol className="session-list">
      {items.map((session) => (
        <li key={session.id} className={`session session-${session.status}`}>
          <time className="session-time">{session.time}</time>
          <div className="session-body">
            <strong>{session.lesson}</strong>
            <span className="meta">
              {!hideRoom && (
                <span>
                  <Icon name="door" />
                  {session.room}
                </span>
              )}
              {!hideTrainer && (
                <span>
                  <Icon name="user" />
                  {session.trainer}
                </span>
              )}
            </span>
          </div>
          {/* Örn. session.status = 'next' ise rozette 'Sıradaki' yazar. */}
          <span className={`badge badge-${session.status}`}>
            {STATUS_LABELS[session.status]}
          </span>
        </li>
      ))}
    </ol>
  );
}

import { useCallback, useState } from 'react';
import { getMembers } from '../services/member.service.js';
import {
  addSessionMember,
  getSessionMembers,
  removeSessionMember
} from '../services/session.service.js';
import useApi from '../hooks/useApi.js';
import AsyncState from './AsyncState.jsx';
import ConfirmButton from './ConfirmButton.jsx';
import NavLink from './NavLink.jsx';

// Bir oturuma kayıtlı üyeler: SessionService → getSessionMembers, addSessionMember, removeSessionMember
export default function SessionMembers({ session, onClose }) {
  const loadParticipants = useCallback(() => getSessionMembers(session.id), [session.id]);
  const participants = useApi(loadParticipants);
  const members = useApi(getMembers);
  const [memberId, setMemberId] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const registered = new Set(participants.data?.map((member) => member.id));
  const available = members.data?.filter((member) => !registered.has(member.id)) ?? [];

  async function handleSubmit(event) {
    event.preventDefault();
    if (!memberId) {
      setError('Kaydedilecek üyeyi seçin.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await addSessionMember(session.id, memberId);
      setMemberId('');
      participants.reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="form-card" aria-label="Katılımcılar">
      <div className="section-head">
        <h2>
          {session.time} {session.lesson} katılımcıları
        </h2>
        {participants.data && <span className="count">{participants.data.length} üye</span>}
      </div>

      <form className="inline-form" onSubmit={handleSubmit} noValidate>
        <label className="field grow">
          <span>Üye</span>
          <select value={memberId} onChange={(event) => setMemberId(event.target.value)}>
            <option value="">{members.data ? 'Seçin' : 'Yükleniyor…'}</option>
            {available.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name} (no {member.id})
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn btn-primary" disabled={saving} aria-busy={saving}>
          {saving ? 'Kaydediliyor…' : 'Oturuma kaydet'}
        </button>
        {(error || members.error) && (
          <p className="form-error" role="alert">
            {error || members.error.message}
          </p>
        )}
      </form>

      <AsyncState
        state={participants}
        isEmpty={(rows) => rows.length === 0}
        emptyText="Bu oturuma kayıtlı üye yok."
      >
        {(rows) => (
          <ul className="record-list">
            {rows.map((member) => (
              <li key={member.id} className="record">
                {/* Üye kimliği adresle Üyeler sayfasına taşınır. */}
                <NavLink to={`/uyeler/${member.id}`} className="text-link">
                  {member.name}
                </NavLink>
                <ConfirmButton
                  label="Kaydı kaldır"
                  question={`${member.name} bu oturumdan çıkarılsın mı? Üye ve oturum silinmez.`}
                  onConfirm={async () => {
                    await removeSessionMember(session.id, member.id);
                    participants.reload();
                  }}
                />
              </li>
            ))}
          </ul>
        )}
      </AsyncState>

      <div className="form-actions">
        <button type="button" className="btn btn-soft" onClick={onClose}>
          Kapat
        </button>
      </div>
    </section>
  );
}

import { useCallback, useState } from 'react';
import {
  getMemberDue,
  getMemberLessons,
  getMemberMonthlyFee,
  updateMemberDue,
  updateMemberLessons,
  updateMemberMonthlyFee
} from '../api/studioApi.js';
import useApi from '../hooks/useApi.js';
import { formatMoney, formatPeriod, initial, toPeriod } from '../utils/format.js';
import AsyncState from './AsyncState.jsx';
import MoneyForm from './MoneyForm.jsx';

// Ders kayıtları: MemberLessonService → getMemberLessons/{id}, updateMemberLessons/{id}
function LessonsEditor({ memberId, lessonTypes, selectedIds, onSaved }) {
  const [selected, setSelected] = useState(() => new Set(selectedIds));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const changed =
    selected.size !== selectedIds.length || selectedIds.some((id) => !selected.has(id));

  function toggle(id) {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function save() {
    setSaving(true);
    setError('');
    try {
      await updateMemberLessons(memberId, [...selected]);
      onSaved();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <>
      <div className="check-chips" role="group" aria-label="Kayıtlı dersler">
        {lessonTypes.map((type) => (
          <label key={type.id} className="check-chip">
            <input
              type="checkbox"
              checked={selected.has(type.id)}
              onChange={() => toggle(type.id)}
            />
            {/* Yuvarlak tik; uiverse.io/Praashoo7 checkbox'ından uyarlandı. */}
            <span className="chip-label">
              <span className="check-dot" aria-hidden="true" />
              {type.name}
            </span>
          </label>
        ))}
      </div>
      {selected.size === 0 && <p className="hint">Üye hiçbir derse kayıtlı değil.</p>}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button
        type="button"
        className="btn btn-primary"
        onClick={save}
        disabled={!changed || saving}
        aria-busy={saving}
      >
        {saving && <span className="spinner" aria-hidden="true" />}
        {saving ? 'Kaydediliyor…' : 'Dersleri kaydet'}
      </button>
    </>
  );
}

// Dönem ödemesi: MembershipFeeService → getMemberDue/{id}/{yyyy-MM}, updateMemberDue/{id}/{yyyy-MM}
function DueStatus({ memberId, period, due, onSaved }) {
  // Anahtar tıklanınca hemen döner; kayıt başarısız olursa eski hâline geri alınır.
  const [paid, setPaid] = useState(due.isPaid);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function toggle() {
    const next = !paid;
    setPaid(next);
    setSaving(true);
    setError('');
    try {
      await updateMemberDue(memberId, period, { amount: due.amount, isPaid: next });
      onSaved();
    } catch (err) {
      setPaid(!next);
      setError(err.message);
      setSaving(false);
    }
  }

  let badge = { className: 'badge-planned', text: 'Kayıt yok' };
  if (due.isPaid) badge = { className: 'badge-paid', text: 'Ödendi' };
  else if (due.isRecorded) badge = { className: 'badge-next', text: 'Ödenmedi' };

  return (
    <div className="due">
      <div className="due-row">
        <strong className="due-amount">{formatMoney(due.amount)}</strong>
        <span className={`badge ${badge.className}`}>{badge.text}</span>
      </div>
      {!due.isRecorded && (
        <p className="hint">Bu dönem henüz kaydedilmedi; tutar aylık aidattan önerildi.</p>
      )}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {/* Hap biçimli anahtar; uiverse.io/TCdesign-dev toggle switch'inden tema renklerine uyarlandı. */}
      <label className="switch">
        <input type="checkbox" role="switch" checked={paid} onChange={toggle} disabled={saving} />
        <span className="switch-track" aria-hidden="true" />
        <span>{saving ? 'Kaydediliyor…' : 'Bu dönem ödendi'}</span>
      </label>
    </div>
  );
}

// lessonTypes: MembersPage'in bir kez aldığı GET /api/lesson-types/getLessonTypes sonucu (üye değişince tekrar istenmez).
export default function MemberDetail({ member, lessonTypes }) {
  const period = toPeriod(new Date());

  const loadLessons = useCallback(() => getMemberLessons(member.id), [member.id]);
  const loadFee = useCallback(() => getMemberMonthlyFee(member.id), [member.id]);
  const loadDue = useCallback(() => getMemberDue(member.id, period), [member.id, period]);

  const lessons = useApi(loadLessons);
  const fee = useApi(loadFee);
  const due = useApi(loadDue);

  async function saveFee(amount) {
    await updateMemberMonthlyFee(member.id, amount);
    fee.reload();
    // Dönem kaydı yoksa önerilen tutar aylık aidattan gelir; onu da tazele.
    due.reload();
  }

  return (
    <div className="detail">
      <div className="detail-head">
        <span className="avatar avatar-lg tone-0" aria-hidden="true">
          {initial(member.name)}
        </span>
        <div>
          <h2>{member.name}</h2>
          <p>Üye no {member.id}</p>
        </div>
      </div>

      <section className="detail-section">
        <h3>Ders kayıtları</h3>
        <AsyncState state={lessons} lines={1}>
          {(data) =>
            lessonTypes ? (
              <LessonsEditor
                key={data.lessons.map((lesson) => lesson.id).join(',')}
                memberId={member.id}
                lessonTypes={lessonTypes}
                selectedIds={data.lessons.map((lesson) => lesson.id)}
                onSaved={lessons.reload}
              />
            ) : (
              <ul className="chips">
                {data.lessons.map((lesson) => (
                  <li key={lesson.id} className="chip chip-outline">
                    {lesson.name}
                  </li>
                ))}
              </ul>
            )
          }
        </AsyncState>
      </section>

      <section className="detail-section">
        <h3>Aylık aidat</h3>
        <AsyncState state={fee} lines={1}>
          {(data) => (
            <MoneyForm
              key={data.monthlyFee}
              label="Aylık aidat tutarı"
              value={data.monthlyFee}
              onSave={saveFee}
            />
          )}
        </AsyncState>
      </section>

      <section className="detail-section">
        <h3>{formatPeriod(period)} ödemesi</h3>
        <AsyncState state={due} lines={1}>
          {(data) => (
            <DueStatus
              key={`${data.amount}-${data.isPaid}-${data.isRecorded}`}
              memberId={member.id}
              period={period}
              due={data}
              onSaved={due.reload}
            />
          )}
        </AsyncState>
      </section>
    </div>
  );
}

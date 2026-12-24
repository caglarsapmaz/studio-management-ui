import { useCallback, useState } from 'react';
import { deleteMember, updateMember } from '../services/member.service.js';
import { getMemberLessons, updateMemberLessons } from '../services/memberLesson.service.js';
import {
  deleteMemberDue,
  getMemberDue,
  getMemberMonthlyFee,
  updateMemberDue,
  updateMemberMonthlyFee
} from '../services/membershipFee.service.js';
import useApi from '../hooks/useApi.js';
import { addMonths, formatMoney, formatPeriod, formatShortDate, initial, toPeriod } from '../utils/format.js';
import AsyncState from './AsyncState.jsx';
import ConfirmButton from './ConfirmButton.jsx';
import Icon from './Icon.jsx';
import MoneyForm from './MoneyForm.jsx';
import RecordActions from './RecordActions.jsx';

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

// Dönem aidatı: MembershipFeeService → getMemberDue, updateMemberDue, deleteMemberDue (/{id}/{yyyy-MM})
function DueStatus({ memberId, period, due, onSaved }) {
  // Anahtar tıklanınca hemen döner; kayıt başarısız olursa eski hâline geri alınır.
  const [paid, setPaid] = useState(due.isPaid);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function saveAmount(amount) {
    await updateMemberDue(memberId, period, { amount, isPaid: due.isPaid });
    onSaved();
  }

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

  if (!due.isRecorded) {
    return (
      <div className="due">
        <p className="hint">Bu dönem için aidat kaydı yok; tutar aylık aidattan önerildi.</p>
        <MoneyForm
          label="Aidat tutarı"
          value={due.amount}
          submitLabel="Aidat ekle"
          allowUnchanged
          onSave={saveAmount}
        />
      </div>
    );
  }

  return (
    <div className="due">
      <div className="due-row">
        <strong className="due-amount">{formatMoney(due.amount)}</strong>
        <span className={`badge ${due.isPaid ? 'badge-paid' : 'badge-next'}`}>
          {due.isPaid ? 'Ödendi' : 'Bekliyor'}
        </span>
      </div>
      {due.paidOn && <p className="hint">Ödeme tarihi: {formatShortDate(due.paidOn)}</p>}
      {/* Hap biçimli anahtar; uiverse.io/TCdesign-dev toggle switch'inden tema renklerine uyarlandı. */}
      <label className="switch">
        <input type="checkbox" role="switch" checked={paid} onChange={toggle} disabled={saving} />
        <span className="switch-track" aria-hidden="true" />
        <span>{saving ? 'Kaydediliyor…' : 'Bu dönem ödendi'}</span>
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <MoneyForm label="Tutarı düzelt" value={due.amount} onSave={saveAmount} />
      <ConfirmButton
        label="Aidat kaydını sil"
        question={`${formatPeriod(period)} aidat kaydı silinsin mi?`}
        onConfirm={async () => {
          await deleteMemberDue(memberId, period);
          onSaved();
        }}
      />
    </div>
  );
}

// lessonTypes: MembersPage'in bir kez aldığı GET /api/lesson-types/getLessonTypes sonucu (üye değişince tekrar istenmez).
export default function MemberDetail({ member, lessonTypes, onRenamed, onDeleted }) {
  const [period, setPeriod] = useState(() => toPeriod(new Date()));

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
        <h3>Üye kaydı</h3>
        <RecordActions
          name={member.name}
          label="Üye adı"
          rule="fullName"
          question={`${member.name} (no ${member.id}) silinsin mi? Ders kayıtları ve bekleyen aidatları da silinir.`}
          onRename={async (name) => {
            await updateMember(member.id, name);
            onRenamed();
          }}
          onDelete={async () => {
            await deleteMember(member.id);
            onDeleted();
          }}
        />
      </section>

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
        <div className="period-switch">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setPeriod(addMonths(period, -1))}
            aria-label="Önceki ay"
          >
            <Icon name="chevronLeft" />
          </button>
          <h3>{formatPeriod(period)} aidatı</h3>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setPeriod(addMonths(period, 1))}
            aria-label="Sonraki ay"
          >
            <Icon name="chevronRight" />
          </button>
        </div>
        <AsyncState state={due} lines={1}>
          {(data) => (
            <DueStatus
              key={`${period}-${data.amount}-${data.isPaid}-${data.isRecorded}`}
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

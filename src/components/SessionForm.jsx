import { useState } from 'react';
import { getLessonTypes } from '../services/lessonType.service.js';
import { createSession, updateSession } from '../services/session.service.js';
import { getTrainers } from '../services/trainer.service.js';
import useApi from '../hooks/useApi.js';

// session verilmezse yeni oturum ekler (createSession), verilirse onu düzenler (updateSession/{id}).
// Ders türü ve eğitmen listeleri yalnızca form açıldığında istenir.
export default function SessionForm({ session, rooms, defaultDate, onSaved, onCancel }) {
  const lessonTypes = useApi(getLessonTypes);
  const trainers = useApi(getTrainers);
  const [form, setForm] = useState({
    date: session?.date ?? defaultDate,
    time: session?.time.replace('.', ':') ?? '19:00',
    lessonTypeId: session?.lessonTypeId ?? '',
    roomId: session?.roomId ?? '',
    trainerId: session?.trainerId ?? ''
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const update = (field) => (event) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const body = {
        date: form.date,
        // Tarayıcı saati "19:00" verir; API "19.00" bekler.
        time: form.time.replace(':', '.'),
        lessonTypeId: Number(form.lessonTypeId),
        roomId: Number(form.roomId),
        trainerId: Number(form.trainerId)
      };
      onSaved(session ? await updateSession(session.id, body) : await createSession(body));
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  const listError = lessonTypes.error || trainers.error;
  const ready = lessonTypes.data && trainers.data && rooms;

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{session ? 'Dersi düzenle' : 'Yeni ders'}</h2>

      {listError && (
        <p className="form-error" role="alert">
          Seçim listeleri alınamadı: {listError.message}
        </p>
      )}

      <div className="form-grid">
        <label className="field">
          <span>Tarih</span>
          <input type="date" required value={form.date} onChange={update('date')} />
        </label>
        <label className="field">
          <span>Saat</span>
          <input type="time" required step="300" value={form.time} onChange={update('time')} />
        </label>
        <label className="field">
          <span>Ders türü</span>
          <select required value={form.lessonTypeId} onChange={update('lessonTypeId')} disabled={!lessonTypes.data}>
            <option value="" disabled>
              {lessonTypes.data ? 'Seçin' : 'Yükleniyor…'}
            </option>
            {lessonTypes.data?.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Salon</span>
          <select required value={form.roomId} onChange={update('roomId')} disabled={!rooms}>
            <option value="" disabled>
              {rooms ? 'Seçin' : 'Yükleniyor…'}
            </option>
            {rooms?.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Eğitmen</span>
          <select required value={form.trainerId} onChange={update('trainerId')} disabled={!trainers.data}>
            <option value="" disabled>
              {trainers.data ? 'Seçin' : 'Yükleniyor…'}
            </option>
            {trainers.data?.map((trainer) => (
              <option key={trainer.id} value={trainer.id}>
                {trainer.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="form-actions">
        <button type="button" className="btn btn-soft" onClick={onCancel}>
          Vazgeç
        </button>
        <button type="submit" className="btn btn-primary" disabled={!ready || saving} aria-busy={saving}>
          {saving && <span className="spinner" aria-hidden="true" />}
          {saving ? 'Kaydediliyor…' : 'Dersi kaydet'}
        </button>
      </div>
    </form>
  );
}

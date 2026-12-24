import { useState } from 'react';
import { moneyError } from '../utils/validation.js';

// Tek bir TL tutarını düzenleyen küçük form (aylık aidat, eğitmen saatlik ücreti).
// allowUnchanged: önerilen tutar değiştirilmeden de kaydedilebilsin (yeni aidat eklerken).
// Kaydedilen değer değişince üst bileşen key ile yeniden oluşturur, alan güncel değerle açılır.
export default function MoneyForm({ label, value, submitLabel = 'Kaydet', allowUnchanged = false, onSave }) {
  const [text, setText] = useState(String(value));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const amount = Number(text.replace(',', '.'));
  const invalid = moneyError(text, amount);
  // Geçersiz tutarda düğme açık kalır ki basınca nedeni görünsün.
  const unchanged = !invalid && amount === value;

  async function handleSubmit(event) {
    event.preventDefault();
    if (invalid) {
      setError(invalid);
      return;
    }
    setSaving(true);
    setError('');
    try {
      await onSave(amount);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="inline-form" onSubmit={handleSubmit} noValidate>
      <label className="field grow">
        <span>{label}</span>
        <span className="input-affix">
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={text}
            onChange={(event) => setText(event.target.value)}
            aria-invalid={error ? 'true' : undefined}
          />
          <span aria-hidden="true">TL</span>
        </span>
      </label>
      <button type="submit" className="btn btn-primary" disabled={(unchanged && !allowUnchanged) || saving} aria-busy={saving}>
        {saving && <span className="spinner" aria-hidden="true" />}
        {saving ? 'Kaydediliyor…' : submitLabel}
      </button>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

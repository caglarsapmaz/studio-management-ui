import { useState } from 'react';
import { nameError } from '../utils/validation.js';

// Tek bir ad alanı olan form: üye, salon, eğitmen ve ders türü eklerken veya adını düzenlerken.
// rule kişi adlarında verilir (utils/validation.js); aynı kurallar backend'de InputRules ile tekrar kontrol edilir.
export default function NameForm({ label, value = '', placeholder, submitLabel = 'Kaydet', rule, onSave, onCancel }) {
  const [name, setName] = useState(value);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = name.trim().replace(/\s+/g, ' ');
    const invalid = nameError(trimmed, rule);
    if (invalid) {
      setError(invalid);
      return;
    }
    setSaving(true);
    setError('');
    try {
      await onSave(trimmed);
      if (!value) setName('');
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
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={placeholder}
          maxLength={100}
          autoFocus={Boolean(onCancel)}
          aria-invalid={error ? 'true' : undefined}
        />
      </label>
      {onCancel && (
        <button type="button" className="btn btn-soft" onClick={onCancel}>
          Vazgeç
        </button>
      )}
      <button type="submit" className="btn btn-primary" disabled={saving} aria-busy={saving}>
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

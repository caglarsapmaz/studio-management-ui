import { useState } from 'react';

// Tek bir ad alanı olan form: üye, salon, eğitmen ve ders türü eklerken veya adını düzenlerken.
// Aynı kural (2-100 karakter) backend'de InputRules.Name ile tekrar kontrol edilir.
export default function NameForm({ label, value = '', placeholder, submitLabel = 'Kaydet', onSave, onCancel }) {
  const [name, setName] = useState(value);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError('Ad boş olamaz; en az 2 karakter girin.');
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

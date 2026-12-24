import { useState } from 'react';

// Silme gibi geri alınamayan işlemler için iki adımlı düğme: önce sorar, sonra çalıştırır.
// İstek başarısız olursa backend'in açıklaması (ör. "salona bağlı 2 oturum var") burada görünür.
export default function ConfirmButton({ label = 'Sil', question, onConfirm }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  function close() {
    setOpen(false);
    setError('');
  }

  async function confirm() {
    setBusy(true);
    setError('');
    try {
      await onConfirm();
      setOpen(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button type="button" className="btn btn-small btn-danger" onClick={() => setOpen(true)}>
        {label}
      </button>
    );
  }

  return (
    <div className="confirm" role="group" aria-label={question}>
      <p>{question}</p>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button type="button" className="btn btn-small btn-soft" onClick={close} disabled={busy} autoFocus>
        Vazgeç
      </button>
      <button
        type="button"
        className="btn btn-small btn-danger"
        onClick={confirm}
        disabled={busy}
        aria-busy={busy}
      >
        {busy ? 'Siliniyor…' : 'Evet, sil'}
      </button>
    </div>
  );
}

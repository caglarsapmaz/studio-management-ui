import { useState } from 'react';
import ConfirmButton from './ConfirmButton.jsx';
import NameForm from './NameForm.jsx';

// Adı olan her kaydın (üye, salon, eğitmen, ders türü) Düzenle / Sil düğmeleri.
export default function RecordActions({ name, label, rule, question, onRename, onDelete }) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <NameForm
        label={label}
        value={name}
        rule={rule}
        onCancel={() => setEditing(false)}
        onSave={async (next) => {
          await onRename(next);
          setEditing(false);
        }}
      />
    );
  }

  return (
    <div className="record-actions">
      <button type="button" className="btn btn-small btn-soft" onClick={() => setEditing(true)}>
        Düzenle
      </button>
      <ConfirmButton question={question} onConfirm={onDelete} />
    </div>
  );
}

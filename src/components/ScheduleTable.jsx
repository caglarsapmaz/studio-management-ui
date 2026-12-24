import ConfirmButton from './ConfirmButton.jsx';

// rows: GET /api/sessions/getSessions yanıtı → { id, date, time, lesson, room, trainer, ... }
export default function ScheduleTable({ rows, onEdit, onMembers, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th scope="col">Saat</th>
            <th scope="col">Ders</th>
            <th scope="col">Salon</th>
            <th scope="col">Eğitmen</th>
            <th scope="col">İşlem</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.id}>
              <td className="cell-time">{s.time}</td>
              <td className="cell-strong">{s.lesson}</td>
              <td>{s.room}</td>
              <td>{s.trainer}</td>
              <td className="cell-actions">
                <div className="record-actions">
                  <button type="button" className="btn btn-small btn-soft" onClick={() => onMembers(s)}>
                    Katılımcılar
                  </button>
                  <button type="button" className="btn btn-small btn-soft" onClick={() => onEdit(s)}>
                    Düzenle
                  </button>
                  <ConfirmButton
                    question={`${s.time} ${s.lesson} oturumu silinsin mi? Katılımcı kayıtları da silinir.`}
                    onConfirm={() => onDelete(s)}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// rows: GET /api/sessions/getSessions yanıtı → { id, date, time, lesson, room, trainer, ... }
export default function ScheduleTable({ rows }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th scope="col">Saat</th>
            <th scope="col">Ders</th>
            <th scope="col">Salon</th>
            <th scope="col">Eğitmen</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.id}>
              <td className="cell-time">{s.time}</td>
              <td className="cell-strong">{s.lesson}</td>
              <td>{s.room}</td>
              <td>{s.trainer}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

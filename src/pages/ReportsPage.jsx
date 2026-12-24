import { useCallback, useState } from 'react';
import { getCollectionReport } from '../services/report.service.js';
import useApi from '../hooks/useApi.js';
import { formatMoney, formatPeriod, formatShortDate, toIsoDate } from '../utils/format.js';
import { downloadCsv } from '../utils/csv.js';
import AsyncState from '../components/AsyncState.jsx';
import NavLink from '../components/NavLink.jsx';
import PageHeader from '../components/PageHeader.jsx';
import StatCard from '../components/StatCard.jsx';

const formatRange = ({ from, to }) => `${formatShortDate(from)} – ${formatShortDate(to)}`;

function exportReport(data) {
  downloadCsv(`tahsilat-${data.month.from.slice(0, 7)}.csv`, [
    ['Tahsilat', 'Başlangıç', 'Bitiş', 'Tutar (TL)', 'Ödeme sayısı'],
    ['Haftalık', data.week.from, data.week.to, data.week.amount, data.week.count],
    ['Aylık', data.month.from, data.month.to, data.month.amount, data.month.count],
    [],
    ['Bekleyen aidat', 'Üye no', 'Dönem', 'Tutar (TL)'],
    ...data.pending.map((due) => [due.memberName, due.memberId, due.period, due.amount]),
    ['Toplam bekleyen', '', '', data.pendingAmount]
  ]);
}

// Raporlar → ReportService.GetCollectionReport. Toplamlar API'de hesaplanır, burada yalnızca gösterilir.
export default function ReportsPage() {
  const [date, setDate] = useState(() => toIsoDate(new Date()));
  const loadReport = useCallback(() => getCollectionReport(date), [date]);
  const report = useApi(loadReport);

  return (
    <>
      <PageHeader title="Raporlar" description="Ödeme tarihine göre tahsilat ve bekleyen aidatlar">
        <button
          type="button"
          className="btn btn-primary"
          disabled={!report.data}
          onClick={() => exportReport(report.data)}
        >
          Excel'e aktar (CSV)
        </button>
      </PageHeader>

      <section className="panel panel-wide" aria-label="Tahsilat">
        <label className="field report-date">
          <span>Haftası ve ayı gösterilecek gün</span>
          <input
            type="date"
            value={date}
            onChange={(event) => event.target.value && setDate(event.target.value)}
          />
        </label>
        <AsyncState state={report} lines={2}>
          {(data) => (
            <div className="report-stats">
              <StatCard
                label={`Haftalık tahsilat · ${data.week.count} ödeme · ${formatRange(data.week)}`}
                value={formatMoney(data.week.amount)}
              />
              <StatCard
                label={`Aylık tahsilat · ${data.month.count} ödeme · ${formatPeriod(data.month.from.slice(0, 7))}`}
                value={formatMoney(data.month.amount)}
              />
              <StatCard
                label={`Bekleyen aidat · ${data.pending.length} kayıt · tahsilata dahil değil`}
                value={formatMoney(data.pendingAmount)}
              />
            </div>
          )}
        </AsyncState>
      </section>

      <section className="panel panel-wide" aria-label="Bekleyen aidatlar">
        <div className="section-head">
          <h2>Bekleyen aidatlar</h2>
          {report.data && <span className="count">{report.data.pending.length} kayıt</span>}
        </div>
        <AsyncState
          state={report}
          isEmpty={(data) => data.pending.length === 0}
          emptyText="Bekleyen aidat yok."
        >
          {(data) => (
            <ul className="record-list">
              {data.pending.map((due) => (
                <li key={`${due.memberId}-${due.period}`} className="record">
                  {/* Üye kimliği adresle Üyeler sayfasına taşınır. */}
                  <NavLink to={`/uyeler/${due.memberId}`} className="text-link">
                    {due.memberName}
                  </NavLink>
                  <span className="hint">{formatPeriod(due.period)}</span>
                  <strong>{formatMoney(due.amount)}</strong>
                </li>
              ))}
            </ul>
          )}
        </AsyncState>
      </section>
    </>
  );
}

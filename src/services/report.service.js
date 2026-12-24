import { apiGet } from '../api/client.js';

// Backend'deki ReportService işlemleri.
// Toplamları backend hesaplar: { week, month, pendingAmount, pending: [...] }
export const getCollectionReport = (date) =>
  apiGet(`/api/reports/getCollectionReport?date=${date}`);

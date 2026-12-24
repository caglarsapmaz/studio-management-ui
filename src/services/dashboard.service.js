import { apiGet } from '../api/client.js';

// Backend'deki DashboardService işlemleri.
// Sayıları sunucu hesaplar; kart için üye/eğitmen listelerini indirmeye gerek yok.
export const getSummary = () => apiGet('/api/dashboard/getDashboardSummary');

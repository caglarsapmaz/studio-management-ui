import { apiGet, apiSend } from './client.js';

// Her fonksiyon tek bir backend endpoint'ine karşılık gelir ve backend'deki
// servis adına göre gruplanmıştır. Sayfalar fetch'i doğrudan çağırmaz;
// adres değişirse yalnızca bu dosya değişir.

// ── DashboardService ──────────────────────────────────────────────
// Sayıları sunucu hesaplar; kart için üye/eğitmen listelerini indirmeye gerek yok.
export const getSummary = () => apiGet('/api/dashboard/summary');

// ── SessionService ────────────────────────────────────────────────
// Bugünün dersleri (kısa DTO). Genel Bakış, Eğitmenler ve Salonlar bunu kullanır.
export const getTodaySessions = () => apiGet('/api/sessions/today');

// Ders Programı: seçilen gün ve isteğe bağlı salon filtresi (kimlikli tam DTO).
export function getSessions({ date, roomId } = {}) {
  const query = new URLSearchParams();
  if (date) query.set('date', date);
  if (roomId) query.set('roomId', roomId);
  const text = query.toString();
  return apiGet(`/api/sessions${text ? `?${text}` : ''}`);
}

// body: { date: "2026-12-10", time: "19.00", lessonTypeId, roomId, trainerId }
export const createSession = (body) => apiSend('POST', '/api/sessions', body);

// ── CatalogService ────────────────────────────────────────────────
export const getRooms = () => apiGet('/api/rooms');
export const getLessonTypes = () => apiGet('/api/lesson-types');
export const getTrainers = () => apiGet('/api/trainers');
export const getTrainerFee = (id) => apiGet(`/api/trainers/${id}/fee`);
export const updateTrainerFee = (id, hourlyFee) =>
  apiSend('PUT', `/api/trainers/${id}/fee`, { hourlyFee });

// ── MemberService ─────────────────────────────────────────────────
export const getMembers = () => apiGet('/api/members');
export const createMember = (name) => apiSend('POST', '/api/members', { name });

export const getMemberLessons = (id) => apiGet(`/api/members/${id}/lessons`);
// PUT listeyi tamamen değiştirir; [] tüm ders kayıtlarını kaldırır.
export const updateMemberLessons = (id, lessonTypeIds) =>
  apiSend('PUT', `/api/members/${id}/lessons`, { lessonTypeIds });

export const getMemberMonthlyFee = (id) =>
  apiGet(`/api/members/${id}/monthly-fee`);
export const updateMemberMonthlyFee = (id, monthlyFee) =>
  apiSend('PUT', `/api/members/${id}/monthly-fee`, { monthlyFee });

// Dönem kaydı yoksa backend aylık aidatı önerilen tutar olarak döndürür (isRecorded: false).
export const getMemberDue = (id, period) =>
  apiGet(`/api/members/${id}/dues/${period}`);
export const updateMemberDue = (id, period, { amount, isPaid }) =>
  apiSend('PUT', `/api/members/${id}/dues/${period}`, { amount, isPaid });

import { apiGet, apiSend } from './client.js';

// Her fonksiyon tek bir backend endpoint'ine karşılık gelir ve backend'deki
// servis adına göre gruplanmıştır. Sayfalar fetch'i doğrudan çağırmaz;
// adres değişirse yalnızca bu dosya değişir.
// Route'lar eylem adını taşır (getMembers, updateTrainerFee…); Network panelinde
// isteğin ne yaptığı URL'den okunur.

// ── DashboardService ──────────────────────────────────────────────
// Sayıları sunucu hesaplar; kart için üye/eğitmen listelerini indirmeye gerek yok.
export const getSummary = () => apiGet('/api/dashboard/getDashboardSummary');

// ── SessionService ────────────────────────────────────────────────
// Bugünün dersleri (kısa DTO). Genel Bakış, Eğitmenler ve Salonlar bunu kullanır.
export const getTodaySessions = () => apiGet('/api/sessions/getTodaySessions');

// Ders Programı: seçilen gün ve isteğe bağlı salon filtresi (kimlikli tam DTO).
export function getSessions({ date, roomId } = {}) {
  const query = new URLSearchParams();
  if (date) query.set('date', date);
  if (roomId) query.set('roomId', roomId);
  const text = query.toString();
  return apiGet(`/api/sessions/getSessions${text ? `?${text}` : ''}`);
}

// body: { date: "2026-12-10", time: "19.00", lessonTypeId, roomId, trainerId }
export const createSession = (body) => apiSend('POST', '/api/sessions/createSession', body);

// ── RoomService ───────────────────────────────────────────────────
export const getRooms = () => apiGet('/api/rooms/getRooms');

// ── LessonTypeService ─────────────────────────────────────────────
export const getLessonTypes = () => apiGet('/api/lesson-types/getLessonTypes');

// ── TrainerService ────────────────────────────────────────────────
export const getTrainers = () => apiGet('/api/trainers/getTrainers');
export const getTrainerFee = (id) => apiGet(`/api/trainers/getTrainerFee/${id}`);
export const updateTrainerFee = (id, hourlyFee) =>
  apiSend('PUT', `/api/trainers/updateTrainerFee/${id}`, { hourlyFee });

// ── MemberService ─────────────────────────────────────────────────
export const getMembers = () => apiGet('/api/members/getMembers');
export const createMember = (name) => apiSend('POST', '/api/members/createMember', { name });

// ── MemberLessonService ───────────────────────────────────────────
export const getMemberLessons = (id) => apiGet(`/api/members/getMemberLessons/${id}`);
// PUT listeyi tamamen değiştirir; [] tüm ders kayıtlarını kaldırır.
export const updateMemberLessons = (id, lessonTypeIds) =>
  apiSend('PUT', `/api/members/updateMemberLessons/${id}`, { lessonTypeIds });

// ── MembershipFeeService ──────────────────────────────────────────
export const getMemberMonthlyFee = (id) =>
  apiGet(`/api/members/getMemberMonthlyFee/${id}`);
export const updateMemberMonthlyFee = (id, monthlyFee) =>
  apiSend('PUT', `/api/members/updateMemberMonthlyFee/${id}`, { monthlyFee });

// Dönem kaydı yoksa backend aylık aidatı önerilen tutar olarak döndürür (isRecorded: false).
export const getMemberDue = (id, period) =>
  apiGet(`/api/members/getMemberDue/${id}/${period}`);
export const updateMemberDue = (id, period, { amount, isPaid }) =>
  apiSend('PUT', `/api/members/updateMemberDue/${id}/${period}`, { amount, isPaid });

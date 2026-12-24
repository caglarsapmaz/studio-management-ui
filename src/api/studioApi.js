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
export const updateSession = (id, body) => apiSend('PUT', `/api/sessions/updateSession/${id}`, body);
export const deleteSession = (id) => apiSend('DELETE', `/api/sessions/deleteSession/${id}`);
// Üye-oturum kaydı: kaldırınca yalnızca bu bağ silinir, üye ve oturum durur.
export const getSessionMembers = (id) => apiGet(`/api/sessions/getSessionMembers/${id}`);
export const addSessionMember = (id, memberId) =>
  apiSend('POST', `/api/sessions/addSessionMember/${id}/${memberId}`);
export const removeSessionMember = (id, memberId) =>
  apiSend('DELETE', `/api/sessions/removeSessionMember/${id}/${memberId}`);

// ── RoomService ───────────────────────────────────────────────────
export const getRooms = () => apiGet('/api/rooms/getRooms');
export const createRoom = (name) => apiSend('POST', '/api/rooms/createRoom', { name });
export const updateRoom = (id, name) => apiSend('PUT', `/api/rooms/updateRoom/${id}`, { name });
export const deleteRoom = (id) => apiSend('DELETE', `/api/rooms/deleteRoom/${id}`);

// ── LessonTypeService ─────────────────────────────────────────────
export const getLessonTypes = () => apiGet('/api/lesson-types/getLessonTypes');
export const createLessonType = (name) =>
  apiSend('POST', '/api/lesson-types/createLessonType', { name });
export const updateLessonType = (id, name) =>
  apiSend('PUT', `/api/lesson-types/updateLessonType/${id}`, { name });
export const deleteLessonType = (id) =>
  apiSend('DELETE', `/api/lesson-types/deleteLessonType/${id}`);

// ── TrainerService ────────────────────────────────────────────────
export const getTrainers = () => apiGet('/api/trainers/getTrainers');
export const createTrainer = (name) => apiSend('POST', '/api/trainers/createTrainer', { name });
export const updateTrainer = (id, name) =>
  apiSend('PUT', `/api/trainers/updateTrainer/${id}`, { name });
export const deleteTrainer = (id) => apiSend('DELETE', `/api/trainers/deleteTrainer/${id}`);
export const getTrainerFee = (id) => apiGet(`/api/trainers/getTrainerFee/${id}`);
export const updateTrainerFee = (id, hourlyFee) =>
  apiSend('PUT', `/api/trainers/updateTrainerFee/${id}`, { hourlyFee });

// ── MemberService ─────────────────────────────────────────────────
export const getMembers = () => apiGet('/api/members/getMembers');
export const createMember = (name) => apiSend('POST', '/api/members/createMember', { name });
export const updateMember = (id, name) => apiSend('PUT', `/api/members/updateMember/${id}`, { name });
export const deleteMember = (id) => apiSend('DELETE', `/api/members/deleteMember/${id}`);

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
export const deleteMemberDue = (id, period) =>
  apiSend('DELETE', `/api/members/deleteMemberDue/${id}/${period}`);

// ── ReportService ─────────────────────────────────────────────────
// Toplamları backend hesaplar: { week, month, pendingAmount, pending: [...] }
export const getCollectionReport = (date) =>
  apiGet(`/api/reports/getCollectionReport?date=${date}`);

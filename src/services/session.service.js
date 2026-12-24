import { apiGet, apiSend } from '../api/client.js';

// Backend'deki SessionService işlemleri.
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

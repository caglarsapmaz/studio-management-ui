import { apiGet, apiSend } from '../api/client.js';

// Backend'deki MemberLessonService işlemleri.
export const getMemberLessons = (id) => apiGet(`/api/members/getMemberLessons/${id}`);
// PUT listeyi tamamen değiştirir; [] tüm ders kayıtlarını kaldırır.
export const updateMemberLessons = (id, lessonTypeIds) =>
  apiSend('PUT', `/api/members/updateMemberLessons/${id}`, { lessonTypeIds });

import { apiGet, apiSend } from '../api/client.js';

// Backend'deki LessonTypeService işlemleri.
export const getLessonTypes = () => apiGet('/api/lesson-types/getLessonTypes');
export const createLessonType = (name) =>
  apiSend('POST', '/api/lesson-types/createLessonType', { name });
export const updateLessonType = (id, name) =>
  apiSend('PUT', `/api/lesson-types/updateLessonType/${id}`, { name });
export const deleteLessonType = (id) =>
  apiSend('DELETE', `/api/lesson-types/deleteLessonType/${id}`);

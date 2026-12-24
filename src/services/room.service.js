import { apiGet, apiSend } from '../api/client.js';

// Backend'deki RoomService işlemleri.
export const getRooms = () => apiGet('/api/rooms/getRooms');
export const createRoom = (name) => apiSend('POST', '/api/rooms/createRoom', { name });
export const updateRoom = (id, name) => apiSend('PUT', `/api/rooms/updateRoom/${id}`, { name });
export const deleteRoom = (id) => apiSend('DELETE', `/api/rooms/deleteRoom/${id}`);

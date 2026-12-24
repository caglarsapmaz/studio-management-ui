import { apiGet, apiSend } from '../api/client.js';

// Backend'deki MemberService işlemleri.
export const getMembers = () => apiGet('/api/members/getMembers');
export const createMember = (name) => apiSend('POST', '/api/members/createMember', { name });
export const updateMember = (id, name) => apiSend('PUT', `/api/members/updateMember/${id}`, { name });
export const deleteMember = (id) => apiSend('DELETE', `/api/members/deleteMember/${id}`);

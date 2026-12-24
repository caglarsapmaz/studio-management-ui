import { apiGet, apiSend } from '../api/client.js';

// Backend'deki MembershipFeeService işlemleri.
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

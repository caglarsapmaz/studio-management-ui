import { apiGet, apiSend } from '../api/client.js';

// Backend'deki TrainerService işlemleri.
export const getTrainers = () => apiGet('/api/trainers/getTrainers');
export const createTrainer = (name) => apiSend('POST', '/api/trainers/createTrainer', { name });
export const updateTrainer = (id, name) =>
  apiSend('PUT', `/api/trainers/updateTrainer/${id}`, { name });
export const deleteTrainer = (id) => apiSend('DELETE', `/api/trainers/deleteTrainer/${id}`);
export const getTrainerFee = (id) => apiGet(`/api/trainers/getTrainerFee/${id}`);
export const updateTrainerFee = (id, hourlyFee) =>
  apiSend('PUT', `/api/trainers/updateTrainerFee/${id}`, { hourlyFee });

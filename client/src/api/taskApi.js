import api from './axios.js';

/**
 * Fetches tasks for the authenticated user.
 */
export function getTasks(params = {}) {
  return api.get('/tasks', { params }).then((response) => response.data);
}

/**
 * Creates a task.
 */
export function createTask(payload) {
  return api.post('/tasks', payload).then((response) => response.data);
}

/**
 * Updates a task.
 */
export function updateTask(taskId, payload) {
  return api.put(`/tasks/${taskId}`, payload).then((response) => response.data);
}

/**
 * Deletes a task.
 */
export function deleteTask(taskId) {
  return api.delete(`/tasks/${taskId}`).then((response) => response.data);
}

/**
 * Fetches summary counts for dashboard statistics.
 */
export function getTaskSummaryStats() {
  return api.get('/tasks/stats/summary').then((response) => response.data);
}


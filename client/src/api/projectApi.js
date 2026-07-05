import api from './axios.js';

/**
 * Fetches projects for the authenticated user.
 */
export function getProjects(params = {}) {
  return api.get('/projects', { params }).then((response) => response.data);
}

/**
 * Fetches one project by id.
 */
export function getProjectById(projectId) {
  return api.get(`/projects/${projectId}`).then((response) => response.data);
}

/**
 * Creates a project.
 */
export function createProject(payload) {
  return api.post('/projects', payload).then((response) => response.data);
}

/**
 * Updates a project.
 */
export function updateProject(projectId, payload) {
  return api.put(`/projects/${projectId}`, payload).then((response) => response.data);
}

/**
 * Deletes a project and related tasks.
 */
export function deleteProject(projectId) {
  return api.delete(`/projects/${projectId}`).then((response) => response.data);
}


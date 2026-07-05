import api from './axios.js';

/**
 * Fetches notes for one project.
 */
export function getProjectNotes(projectId) {
  return api.get(`/projects/${projectId}/notes`).then((response) => response.data);
}

/**
 * Creates a note for one project.
 */
export function createProjectNote(projectId, payload) {
  return api.post(`/projects/${projectId}/notes`, payload).then((response) => response.data);
}

/**
 * Deletes one note.
 */
export function deleteNote(noteId) {
  return api.delete(`/notes/${noteId}`).then((response) => response.data);
}


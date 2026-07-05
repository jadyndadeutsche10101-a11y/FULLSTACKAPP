import { validationResult } from 'express-validator';
import Note from '../models/Note.js';
import Project from '../models/Project.js';

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

/**
 * Extracts validation errors from note routes.
 */
function validationErrors(req) {
  const result = validationResult(req);
  return result.isEmpty() ? null : result.array().map((error) => error.msg);
}

/**
 * Ensures notes can only be read or written for projects owned by the active user.
 */
async function findOwnedProject(projectId, ownerId) {
  return Project.findOne({ _id: projectId, owner: ownerId });
}

/**
 * Lists notes for one owned project.
 */
export const getProjectNotes = asyncHandler(async (req, res) => {
  const errors = validationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const project = await findOwnedProject(req.params.projectId, req.user._id);
  if (!project) {
    return res.status(404).json({ success: false, message: 'Project not found' });
  }

  const notes = await Note.find({ project: project._id, owner: req.user._id }).sort('-createdAt');
  res.status(200).json({ success: true, count: notes.length, data: notes });
});

/**
 * Creates a note for one owned project.
 */
export const createProjectNote = asyncHandler(async (req, res) => {
  const errors = validationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const project = await findOwnedProject(req.params.projectId, req.user._id);
  if (!project) {
    return res.status(404).json({ success: false, message: 'Project not found' });
  }

  const note = await Note.create({
    content: req.body.content.trim(),
    project: project._id,
    owner: req.user._id
  });

  res.status(201).json({ success: true, data: note });
});

/**
 * Deletes one owned note.
 */
export const deleteNote = asyncHandler(async (req, res) => {
  const errors = validationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const note = await Note.findOneAndDelete({ _id: req.params.id, owner: req.user._id });

  if (!note) {
    return res.status(404).json({ success: false, message: 'Note not found' });
  }

  res.status(200).json({ success: true, message: 'Note deleted' });
});

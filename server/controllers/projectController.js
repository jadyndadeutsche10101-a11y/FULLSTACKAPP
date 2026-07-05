import { validationResult } from 'express-validator';
import Project from '../models/Project.js';
import Task from '../models/Task.js';
import Note from '../models/Note.js';

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

/**
 * Extracts validation errors from route middleware.
 */
function validationErrors(req) {
  const result = validationResult(req);
  return result.isEmpty() ? null : result.array().map((error) => error.msg);
}

/**
 * Whitelists project fields so clients cannot overwrite protected ownership data.
 */
function pickProjectFields(body) {
  const allowedFields = ['title', 'description', 'category', 'deadline', 'status'];

  return allowedFields.reduce((projectData, field) => {
    if (body[field] !== undefined) {
      projectData[field] = body[field];
    }

    return projectData;
  }, {});
}

/**
 * Lists projects owned by the authenticated user.
 */
export const getProjects = asyncHandler(async (req, res) => {
  const { search, status, category, sort = '-createdAt' } = req.query;
  const query = { owner: req.user._id };

  if (status) query.status = status;
  if (category) query.category = category;
  if (search) query.$text = { $search: search };

  const projects = await Project.find(query).sort(sort);

  res.status(200).json({
    success: true,
    count: projects.length,
    data: projects
  });
});

/**
 * Creates a project for the authenticated user.
 */
export const createProject = asyncHandler(async (req, res) => {
  const errors = validationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const project = await Project.create({
    ...pickProjectFields(req.body),
    owner: req.user._id
  });

  res.status(201).json({ success: true, data: project });
});

/**
 * Returns one owned project by id.
 */
export const getProjectById = asyncHandler(async (req, res) => {
  const errors = validationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const project = await Project.findOne({ _id: req.params.id, owner: req.user._id });

  if (!project) {
    return res.status(404).json({ success: false, message: 'Project not found' });
  }

  res.status(200).json({ success: true, data: project });
});

/**
 * Updates one owned project by id.
 */
export const updateProject = asyncHandler(async (req, res) => {
  const errors = validationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const project = await Project.findOneAndUpdate(
    { _id: req.params.id, owner: req.user._id },
    pickProjectFields(req.body),
    { new: true, runValidators: true }
  );

  if (!project) {
    return res.status(404).json({ success: false, message: 'Project not found' });
  }

  res.status(200).json({ success: true, data: project });
});

/**
 * Deletes one owned project and its related tasks and notes.
 */
export const deleteProject = asyncHandler(async (req, res) => {
  const errors = validationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const project = await Project.findOneAndDelete({ _id: req.params.id, owner: req.user._id });

  if (!project) {
    return res.status(404).json({ success: false, message: 'Project not found' });
  }

  await Task.deleteMany({ project: project._id, owner: req.user._id });
  await Note.deleteMany({ project: project._id, owner: req.user._id });

  res.status(200).json({
    success: true,
    message: 'Project and related tasks and notes deleted'
  });
});

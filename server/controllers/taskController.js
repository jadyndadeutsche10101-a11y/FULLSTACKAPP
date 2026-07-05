import { validationResult } from 'express-validator';
import Project from '../models/Project.js';
import Task from '../models/Task.js';

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

/**
 * Extracts validation errors from route middleware.
 */
function validationErrors(req) {
  const result = validationResult(req);
  return result.isEmpty() ? null : result.array().map((error) => error.msg);
}

/**
 * Whitelists task fields before create/update operations.
 */
function pickTaskFields(body) {
  const allowedFields = ['title', 'description', 'priority', 'status', 'deadline', 'project'];

  return allowedFields.reduce((taskData, field) => {
    if (body[field] !== undefined) {
      taskData[field] = body[field];
    }

    return taskData;
  }, {});
}

async function findOwnedProject(projectId, ownerId) {
  return Project.findOne({ _id: projectId, owner: ownerId });
}

/**
 * Lists tasks owned by the authenticated user.
 */
export const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, project, sort = '-createdAt' } = req.query;
  const query = { owner: req.user._id };

  if (status) query.status = status;
  if (priority) query.priority = priority;
  if (project) query.project = project;

  const tasks = await Task.find(query).populate('project', 'title status').sort(sort);

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks
  });
});

/**
 * Creates a task under an owned project.
 */
export const createTask = asyncHandler(async (req, res) => {
  const errors = validationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const project = await findOwnedProject(req.body.project, req.user._id);
  if (!project) {
    return res.status(404).json({ success: false, message: 'Project not found for this user' });
  }

  const task = await Task.create({
    ...pickTaskFields(req.body),
    owner: req.user._id
  });

  res.status(201).json({ success: true, data: task });
});

/**
 * Returns one owned task by id.
 */
export const getTaskById = asyncHandler(async (req, res) => {
  const errors = validationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const task = await Task.findOne({ _id: req.params.id, owner: req.user._id }).populate('project', 'title status');

  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found' });
  }

  res.status(200).json({ success: true, data: task });
});

/**
 * Updates one owned task by id.
 */
export const updateTask = asyncHandler(async (req, res) => {
  const errors = validationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  if (req.body.project) {
    const project = await findOwnedProject(req.body.project, req.user._id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found for this user' });
    }
  }

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, owner: req.user._id },
    pickTaskFields(req.body),
    { new: true, runValidators: true }
  );

  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found' });
  }

  res.status(200).json({ success: true, data: task });
});

/**
 * Deletes one owned task by id.
 */
export const deleteTask = asyncHandler(async (req, res) => {
  const errors = validationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user._id });

  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found' });
  }

  res.status(200).json({ success: true, message: 'Task deleted' });
});

/**
 * Provides task totals for dashboard statistics.
 */
export const getTaskStats = asyncHandler(async (req, res) => {
  // Aggregation keeps dashboard statistics consistent with the database instead of calculating them in the client.
  const [summary] = await Task.aggregate([
    { $match: { owner: req.user._id } },
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        pending: { $sum: { $cond: [{ $eq: ['$status', 'Pending'] }, 1, 0] } },
        inProgress: { $sum: { $cond: [{ $eq: ['$status', 'In Progress'] }, 1, 0] } },
        completed: { $sum: { $cond: [{ $eq: ['$status', 'Completed'] }, 1, 0] } },
        highPriority: { $sum: { $cond: [{ $eq: ['$priority', 'High'] }, 1, 0] } }
      }
    },
    {
      $project: {
        _id: 0,
        total: 1,
        pending: 1,
        inProgress: 1,
        completed: 1,
        highPriority: 1,
        completionRate: {
          $cond: [{ $eq: ['$total', 0] }, 0, { $round: [{ $multiply: [{ $divide: ['$completed', '$total'] }, 100] }, 0] }]
        }
      }
    }
  ]);

  res.status(200).json({
    success: true,
    data: summary || {
      total: 0,
      pending: 0,
      inProgress: 0,
      completed: 0,
      highPriority: 0,
      completionRate: 0
    }
  });
});

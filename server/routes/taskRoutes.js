import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  getTaskStats,
  updateTask
} from '../controllers/taskController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

const taskValidation = [
  body('title').trim().isLength({ min: 2 }).withMessage('Task title must be at least 2 characters'),
  body('description').optional().trim().isLength({ max: 1200 }).withMessage('Description must be under 1200 characters'),
  body('priority').optional().isIn(['Low', 'Medium', 'High']).withMessage('Priority must be Low, Medium, or High'),
  body('status')
    .optional()
    .isIn(['Pending', 'In Progress', 'Completed'])
    .withMessage('Status must be Pending, In Progress, or Completed'),
  body('deadline').optional({ nullable: true }).isISO8601().withMessage('Deadline must be a valid date'),
  body('project').isMongoId().withMessage('Project id is required')
];

const taskUpdateValidation = [
  body('title').optional().trim().isLength({ min: 2 }).withMessage('Task title must be at least 2 characters'),
  body('description').optional().trim().isLength({ max: 1200 }).withMessage('Description must be under 1200 characters'),
  body('priority').optional().isIn(['Low', 'Medium', 'High']).withMessage('Priority must be Low, Medium, or High'),
  body('status')
    .optional()
    .isIn(['Pending', 'In Progress', 'Completed'])
    .withMessage('Status must be Pending, In Progress, or Completed'),
  body('deadline').optional({ nullable: true }).isISO8601().withMessage('Deadline must be a valid date'),
  body('project').optional().isMongoId().withMessage('Project id is invalid')
];

const taskIdValidation = [param('id').isMongoId().withMessage('Task id is invalid')];

router.use(requireAuth);

router.get('/stats/summary', getTaskStats);
router.route('/').get(getTasks).post(taskValidation, createTask);
router
  .route('/:id')
  .get(taskIdValidation, getTaskById)
  .put([...taskIdValidation, ...taskUpdateValidation], updateTask)
  .delete(taskIdValidation, deleteTask);

export default router;


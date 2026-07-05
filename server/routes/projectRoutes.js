import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  createProject,
  deleteProject,
  getProjectById,
  getProjects,
  updateProject
} from '../controllers/projectController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

const projectValidation = [
  body('title').trim().isLength({ min: 2 }).withMessage('Project title must be at least 2 characters'),
  body('description').optional().trim().isLength({ max: 1200 }).withMessage('Description must be under 1200 characters'),
  body('category')
    .optional()
    .isIn(['Web Development', 'Research', 'Design', 'Coursework', 'Other'])
    .withMessage('Category is not supported'),
  body('deadline').optional({ nullable: true }).isISO8601().withMessage('Deadline must be a valid date'),
  body('status')
    .optional()
    .isIn(['Not Started', 'In Progress', 'Completed'])
    .withMessage('Status must be Not Started, In Progress, or Completed')
];

const projectUpdateValidation = [
  body('title').optional().trim().isLength({ min: 2 }).withMessage('Project title must be at least 2 characters'),
  body('description').optional().trim().isLength({ max: 1200 }).withMessage('Description must be under 1200 characters'),
  body('category')
    .optional()
    .isIn(['Web Development', 'Research', 'Design', 'Coursework', 'Other'])
    .withMessage('Category is not supported'),
  body('deadline').optional({ nullable: true }).isISO8601().withMessage('Deadline must be a valid date'),
  body('status')
    .optional()
    .isIn(['Not Started', 'In Progress', 'Completed'])
    .withMessage('Status must be Not Started, In Progress, or Completed')
];

const projectIdValidation = [param('id').isMongoId().withMessage('Project id is invalid')];

router.use(requireAuth);

router.route('/').get(getProjects).post(projectValidation, createProject);
router
  .route('/:id')
  .get(projectIdValidation, getProjectById)
  .put([...projectIdValidation, ...projectUpdateValidation], updateProject)
  .delete(projectIdValidation, deleteProject);

export default router;

import { Router } from 'express';
import { body, param } from 'express-validator';
import { createProjectNote, deleteNote, getProjectNotes } from '../controllers/noteController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

const projectIdValidation = [param('projectId').isMongoId().withMessage('Project id is invalid')];
const noteIdValidation = [param('id').isMongoId().withMessage('Note id is invalid')];
const noteValidation = [
  body('content')
    .trim()
    .isLength({ min: 2, max: 1200 })
    .withMessage('Note must be between 2 and 1200 characters')
];

router.use(requireAuth);

router.route('/projects/:projectId/notes').get(projectIdValidation, getProjectNotes).post([...projectIdValidation, ...noteValidation], createProjectNote);
router.delete('/notes/:id', noteIdValidation, deleteNote);

export default router;


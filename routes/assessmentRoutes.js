import express from 'express';
import {
  startAssessment,
  submitAnswer,
  completeAssessment,
  getAssessment,
  getUserAssessments,
  getLatestAssessment,
} from '../controllers/assessmentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protected routes
router.post('/start', protect, startAssessment);
router.post('/:assessmentId/answer', protect, submitAnswer);
router.post('/:assessmentId/complete', protect, completeAssessment);
router.get('/:assessmentId', protect, getAssessment);
router.get('/', protect, getUserAssessments);
router.get('/latest', protect, getLatestAssessment);

export default router;

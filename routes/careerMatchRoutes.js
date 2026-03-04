import express from 'express';
import {
  calculateCareerMatches,
  getCareerMatch,
  getUserCareerMatch,
  shareCareerResults,
  addSkillsToDevelop,
  createRoadmapFromCareerMatch,
  getUserRoadmap,
} from '../controllers/careerMatchController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protected routes
router.get('/roadmap', protect, getUserRoadmap);
router.post('/:assessmentId/calculate', protect, calculateCareerMatches);
router.get('/:assessmentId', protect, getCareerMatch);
router.get('/', protect, getUserCareerMatch);
router.post('/:careerMatchId/share', protect, shareCareerResults);
router.post('/:careerMatchId/skills', protect, addSkillsToDevelop);
router.post('/:careerMatchId/create-roadmap', protect, createRoadmapFromCareerMatch);

export default router;

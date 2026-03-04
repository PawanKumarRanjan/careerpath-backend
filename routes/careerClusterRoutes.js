import express from 'express';
import {
  getAllCareerClusters,
  getCareerClusterById,
  getCareerByName,
  createCareerCluster,
  updateCareerCluster,
  deleteCareerCluster,
} from '../controllers/careerClusterController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getAllCareerClusters);
router.get('/:id', getCareerClusterById);
router.get('/name/:name', getCareerByName);

// Admin routes
router.post('/', protect, createCareerCluster);
router.put('/:id', protect, updateCareerCluster);
router.delete('/:id', protect, deleteCareerCluster);

export default router;

import express from 'express';
import { getJobs, getJobById, toggleSaveJob } from '../controllers/jobController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getJobs);
router.get('/:id', getJobById);
router.post('/save/:id', protect, toggleSaveJob);

export default router;

import express from 'express';
import { matchJobDescription } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/match-job', protect, matchJobDescription);

export default router;

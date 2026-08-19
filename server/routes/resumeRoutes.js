import express from 'express';
import { uploadAndAnalyzeResume, getActiveResume, deleteResume } from '../controllers/resumeController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/upload', protect, upload.single('resume'), uploadAndAnalyzeResume);
router.get('/active', protect, getActiveResume);
router.delete('/:id', protect, deleteResume);

export default router;

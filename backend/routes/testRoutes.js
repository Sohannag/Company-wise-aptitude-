import express from 'express';
import { generateTest, submitTest, getAttemptById, getUserAttempts } from '../controllers/testController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Generate test (accessible with or without auth)
router.get('/generate', generateTest);

// Protected routes for submission and history
router.post('/submit', protect, submitTest);
router.get('/history', protect, getUserAttempts);
router.get('/attempt/:id', protect, getAttemptById);

export default router;

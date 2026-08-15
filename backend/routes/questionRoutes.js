import express from 'express';
import { getQuestions, getQuestionById, getQuestionStats } from '../controllers/questionController.js';

const router = express.Router();

router.get('/', getQuestions);
router.get('/stats/summary', getQuestionStats);
router.get('/:id', getQuestionById);

export default router;

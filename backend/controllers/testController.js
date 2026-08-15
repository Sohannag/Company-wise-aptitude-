import Question from '../models/Question.js';
import TestAttempt from '../models/TestAttempt.js';

// @desc    Generate a random test by company / category / difficulty
// @route   GET /api/tests/generate
// @access  Public / Private
export const generateTest = async (req, res) => {
  try {
    const {
      company = 'all',
      category = 'all',
      difficulty = 'all',
      count = 10,
      duration = 10, // minutes
    } = req.query;

    const limit = Math.min(Math.max(parseInt(count) || 10, 5), 35);
    const query = {};

    if (category && category !== 'all' && category !== 'mixed') {
      query.category = category.toLowerCase();
    }

    if (company && company !== 'all') {
      query.companyTags = { $regex: new RegExp(`^${company}$`, 'i') };
    }

    if (difficulty && difficulty !== 'all') {
      query.difficulty = difficulty.toLowerCase();
    }

    // Use MongoDB aggregation sample for random questions
    let questions = await Question.aggregate([
      { $match: query },
      { $sample: { size: limit } }
    ]);

    // If company specific query has fewer questions than requested, supplement from general pool
    if (questions.length < limit) {
      const existingIds = questions.map(q => q._id);
      const remainingNeeded = limit - questions.length;
      
      const fallbackQuery = { _id: { $nin: existingIds } };
      if (category && category !== 'all' && category !== 'mixed') {
        fallbackQuery.category = category.toLowerCase();
      }

      const supplement = await Question.aggregate([
        { $match: fallbackQuery },
        { $sample: { size: remainingNeeded } }
      ]);

      questions = [...questions, ...supplement];
    }

    // Map questions to client-safe representation (omit correctAnswer & explanation during test)
    const clientSafeQuestions = questions.map((q) => ({
      _id: q._id,
      text: q.text,
      options: q.options,
      category: q.category,
      difficulty: q.difficulty,
      companyTags: q.companyTags,
    }));

    const durationSeconds = (parseInt(duration) || 10) * 60;
    const testTitle = company !== 'all' 
      ? `${company.toUpperCase()} Placement Aptitude Mock` 
      : category !== 'all' 
        ? `${category.toUpperCase()} Mastery Test` 
        : 'Comprehensive Placement Mock Test';

    res.json({
      success: true,
      data: {
        title: testTitle,
        company: company === 'all' ? 'General' : company,
        category: category === 'all' ? 'mixed' : category,
        durationSeconds,
        totalQuestions: clientSafeQuestions.length,
        questions: clientSafeQuestions,
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Submit test attempt & auto-grade
// @route   POST /api/tests/submit
// @access  Private
export const submitTest = async (req, res) => {
  try {
    const {
      title,
      company = 'General',
      category = 'mixed',
      timeTaken = 0,
      totalTimeLimit = 600,
      answers = [], // [{ questionId, selectedOption, timeSpentSeconds }]
    } = req.body;

    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ success: false, message: 'Invalid or empty test submission' });
    }

    const questionIds = answers.map(a => a.questionId || a.question);
    const dbQuestions = await Question.find({ _id: { $in: questionIds } });
    const questionMap = new Map(dbQuestions.map(q => [q._id.toString(), q]));

    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;

    const categoryStats = {
      quant: { total: 0, correct: 0, incorrect: 0, unattempted: 0 },
      logical: { total: 0, correct: 0, incorrect: 0, unattempted: 0 },
      verbal: { total: 0, correct: 0, incorrect: 0, unattempted: 0 },
    };

    const gradedAnswers = [];
    const fullSolutions = [];

    for (const ans of answers) {
      const qId = (ans.questionId || ans.question).toString();
      const question = questionMap.get(qId);

      if (!question) continue;

      const qCategory = question.category || 'quant';
      if (!categoryStats[qCategory]) {
        categoryStats[qCategory] = { total: 0, correct: 0, incorrect: 0, unattempted: 0 };
      }
      categoryStats[qCategory].total += 1;

      const isAttempted = ans.selectedOption !== null && ans.selectedOption !== undefined && ans.selectedOption !== -1;
      const isCorrect = isAttempted && ans.selectedOption === question.correctAnswer;

      if (!isAttempted) {
        unattemptedCount += 1;
        categoryStats[qCategory].unattempted += 1;
      } else if (isCorrect) {
        correctCount += 1;
        categoryStats[qCategory].correct += 1;
      } else {
        incorrectCount += 1;
        categoryStats[qCategory].incorrect += 1;
      }

      gradedAnswers.push({
        question: question._id,
        selectedOption: isAttempted ? ans.selectedOption : null,
        correctAnswer: question.correctAnswer,
        isCorrect,
        timeSpentSeconds: ans.timeSpentSeconds || 0,
      });

      fullSolutions.push({
        _id: question._id,
        text: question.text,
        options: question.options,
        correctAnswer: question.correctAnswer,
        selectedOption: isAttempted ? ans.selectedOption : null,
        isCorrect,
        category: question.category,
        difficulty: question.difficulty,
        companyTags: question.companyTags,
        explanation: question.explanation,
        timeSpentSeconds: ans.timeSpentSeconds || 0,
      });
    }

    const totalQuestions = answers.length;
    const accuracy = totalQuestions > 0 ? Number(((correctCount / totalQuestions) * 100).toFixed(1)) : 0;
    const score = correctCount; // 1 mark per question

    // Calculate category breakdown accuracies
    const categoryBreakdown = {};
    for (const [cat, stats] of Object.entries(categoryStats)) {
      categoryBreakdown[cat] = {
        total: stats.total,
        correct: stats.correct,
        incorrect: stats.incorrect,
        accuracy: stats.total > 0 ? Number(((stats.correct / stats.total) * 100).toFixed(1)) : 0,
      };
    }

    // Save test attempt to MongoDB
    const attempt = await TestAttempt.create({
      user: req.user._id,
      title: title || 'Placement Practice Test',
      category,
      company,
      questions: questionIds,
      answers: gradedAnswers,
      totalQuestions,
      attemptedCount: correctCount + incorrectCount,
      correctCount,
      incorrectCount,
      unattemptedCount,
      score,
      maxScore: totalQuestions,
      accuracy,
      timeTaken,
      totalTimeLimit,
      categoryBreakdown,
    });

    res.status(201).json({
      success: true,
      data: {
        attemptId: attempt._id,
        title: attempt.title,
        company: attempt.company,
        category: attempt.category,
        score,
        maxScore: totalQuestions,
        accuracy,
        totalQuestions,
        correctCount,
        incorrectCount,
        unattemptedCount,
        timeTaken,
        totalTimeLimit,
        categoryBreakdown,
        completedAt: attempt.completedAt,
        solutions: fullSolutions,
      }
    });
  } catch (error) {
    console.error('Submit test error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's past test attempt by ID with solutions
// @route   GET /api/tests/attempt/:id
// @access  Private
export const getAttemptById = async (req, res) => {
  try {
    const attempt = await TestAttempt.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate('questions');

    if (!attempt) {
      return res.status(404).json({ success: false, message: 'Test attempt not found' });
    }

    // Reconstruct solution list
    const solutions = attempt.questions.map((q) => {
      const userAns = attempt.answers.find(a => a.question.toString() === q._id.toString());
      return {
        _id: q._id,
        text: q.text,
        options: q.options,
        correctAnswer: q.correctAnswer,
        selectedOption: userAns ? userAns.selectedOption : null,
        isCorrect: userAns ? userAns.isCorrect : false,
        category: q.category,
        difficulty: q.difficulty,
        companyTags: q.companyTags,
        explanation: q.explanation,
        timeSpentSeconds: userAns ? userAns.timeSpentSeconds : 0,
      };
    });

    res.json({
      success: true,
      data: {
        ...attempt.toObject(),
        solutions,
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all attempts for logged-in candidate
// @route   GET /api/tests/history
// @access  Private
export const getUserAttempts = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const attempts = await TestAttempt.find({ user: req.user._id })
      .sort({ completedAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await TestAttempt.countDocuments({ user: req.user._id });

    res.json({
      success: true,
      total,
      count: attempts.length,
      data: attempts,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

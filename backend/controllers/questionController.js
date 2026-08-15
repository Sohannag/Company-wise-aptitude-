import Question from '../models/Question.js';

// @desc    Get all questions with optional filters
// @route   GET /api/questions
// @access  Public / Private
export const getQuestions = async (req, res) => {
  try {
    const { category, company, difficulty, search, limit = 50, page = 1 } = req.query;

    const query = {};

    if (category && category !== 'all') {
      query.category = category.toLowerCase();
    }

    if (company && company !== 'all') {
      query.companyTags = { $regex: new RegExp(`^${company}$`, 'i') };
    }

    if (difficulty && difficulty !== 'all') {
      query.difficulty = difficulty.toLowerCase();
    }

    if (search) {
      query.$or = [
        { text: { $regex: search, $options: 'i' } },
        { explanation: { $regex: search, $options: 'i' } }
      ];
    }

    const total = await Question.countDocuments(query);
    const questions = await Question.find(query)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    res.json({
      success: true,
      count: questions.length,
      total,
      data: questions,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get question by ID
// @route   GET /api/questions/:id
// @access  Public / Private
export const getQuestionById = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }
    res.json({ success: true, data: question });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get summary statistics of available questions (categories, companies count)
// @route   GET /api/questions/stats/summary
// @access  Public
export const getQuestionStats = async (req, res) => {
  try {
    const total = await Question.countDocuments();
    const quantCount = await Question.countDocuments({ category: 'quant' });
    const logicalCount = await Question.countDocuments({ category: 'logical' });
    const verbalCount = await Question.countDocuments({ category: 'verbal' });

    // Distinct companies
    const companies = await Question.distinct('companyTags');

    res.json({
      success: true,
      data: {
        totalQuestions: total,
        categories: {
          quant: quantCount,
          logical: logicalCount,
          verbal: verbalCount,
        },
        companies,
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

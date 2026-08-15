import TestAttempt from '../models/TestAttempt.js';

// @desc    Get user's complete performance analytics & trend data
// @route   GET /api/analytics/dashboard
// @access  Private
export const getUserAnalytics = async (req, res) => {
  try {
    const userId = req.user._id;

    const attempts = await TestAttempt.find({ user: userId }).sort({ completedAt: 1 });

    if (attempts.length === 0) {
      return res.json({
        success: true,
        data: {
          totalTests: 0,
          averageAccuracy: 0,
          totalQuestionsSolved: 0,
          totalCorrect: 0,
          totalTimeSpentMinutes: 0,
          bestCategory: 'None',
          weakestCategory: 'None',
          accuracyTrend: [],
          categoryStats: {
            quant: { total: 0, correct: 0, accuracy: 0, level: 'Not Started' },
            logical: { total: 0, correct: 0, accuracy: 0, level: 'Not Started' },
            verbal: { total: 0, correct: 0, accuracy: 0, level: 'Not Started' },
          },
          companyStats: [],
          recentAttempts: [],
        }
      });
    }

    // 1. Overall stats aggregation
    let totalQuestions = 0;
    let totalCorrect = 0;
    let totalTimeTakenSeconds = 0;
    let sumAccuracy = 0;

    const categoryAggregation = {
      quant: { total: 0, correct: 0 },
      logical: { total: 0, correct: 0 },
      verbal: { total: 0, correct: 0 },
    };

    const companyAggregation = {};

    // 2. Build accuracy trend over time
    const accuracyTrend = attempts.map((att, index) => {
      totalQuestions += att.totalQuestions || 0;
      totalCorrect += att.correctCount || 0;
      totalTimeTakenSeconds += att.timeTaken || 0;
      sumAccuracy += att.accuracy || 0;

      // Category breakdown rollup
      if (att.categoryBreakdown) {
        ['quant', 'logical', 'verbal'].forEach((cat) => {
          if (att.categoryBreakdown[cat]) {
            categoryAggregation[cat].total += att.categoryBreakdown[cat].total || 0;
            categoryAggregation[cat].correct += att.categoryBreakdown[cat].correct || 0;
          }
        });
      }

      // Company breakdown rollup
      const company = att.company || 'General';
      if (!companyAggregation[company]) {
        companyAggregation[company] = { tests: 0, totalScore: 0, totalMaxScore: 0, accuracies: [] };
      }
      companyAggregation[company].tests += 1;
      companyAggregation[company].totalScore += att.score;
      companyAggregation[company].totalMaxScore += att.maxScore;
      companyAggregation[company].accuracies.push(att.accuracy);

      const d = new Date(att.completedAt);
      const formattedDate = `${d.getDate()} ${d.toLocaleString('default', { month: 'short' })}`;

      return {
        testIndex: index + 1,
        id: att._id,
        title: att.title,
        company: att.company,
        date: formattedDate,
        fullDate: att.completedAt,
        accuracy: att.accuracy,
        score: att.score,
        maxScore: att.maxScore,
        timeTakenMinutes: Number((att.timeTaken / 60).toFixed(1)),
      };
    });

    const averageAccuracy = Number((sumAccuracy / attempts.length).toFixed(1));
    const totalTimeSpentMinutes = Math.round(totalTimeTakenSeconds / 60);

    // Compute Category Stats & Mastery Level
    const getMastery = (acc) => {
      if (acc >= 85) return 'Mastered';
      if (acc >= 70) return 'Proficient';
      if (acc >= 50) return 'Developing';
      return 'Needs Focus';
    };

    const categoryStats = {};
    let highestAcc = -1;
    let lowestAcc = 101;
    let bestCategory = 'None';
    let weakestCategory = 'None';

    ['quant', 'logical', 'verbal'].forEach((cat) => {
      const { total, correct } = categoryAggregation[cat];
      const acc = total > 0 ? Number(((correct / total) * 100).toFixed(1)) : 0;
      categoryStats[cat] = {
        total,
        correct,
        accuracy: acc,
        level: total > 0 ? getMastery(acc) : 'Not Started',
      };

      if (total > 0) {
        if (acc > highestAcc) {
          highestAcc = acc;
          bestCategory = cat === 'quant' ? 'Quantitative Aptitude' : cat === 'logical' ? 'Logical Reasoning' : 'Verbal Ability';
        }
        if (acc < lowestAcc) {
          lowestAcc = acc;
          weakestCategory = cat === 'quant' ? 'Quantitative Aptitude' : cat === 'logical' ? 'Logical Reasoning' : 'Verbal Ability';
        }
      }
    });

    // Format Company Stats
    const companyStats = Object.entries(companyAggregation).map(([company, data]) => {
      const avgAcc = data.accuracies.length > 0 
        ? Number((data.accuracies.reduce((a, b) => a + b, 0) / data.accuracies.length).toFixed(1))
        : 0;
      return {
        company,
        testsTaken: data.tests,
        totalScore: data.totalScore,
        totalMaxScore: data.totalMaxScore,
        averageAccuracy: avgAcc,
        readiness: avgAcc >= 75 ? 'Placement Ready' : avgAcc >= 50 ? 'Moderate' : 'Needs Practice',
      };
    });

    // Recent attempts (last 5)
    const recentAttempts = [...attempts].reverse().slice(0, 5);

    res.json({
      success: true,
      data: {
        totalTests: attempts.length,
        averageAccuracy,
        totalQuestionsSolved: totalQuestions,
        totalCorrect,
        totalIncorrect: totalQuestions - totalCorrect,
        totalTimeSpentMinutes,
        bestCategory,
        weakestCategory,
        accuracyTrend,
        categoryStats,
        companyStats,
        recentAttempts,
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

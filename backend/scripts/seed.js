import dotenv from 'dotenv';
dotenv.config();

import { connectDB, disconnectDB } from '../config/db.js';
import Question from '../models/Question.js';
import User from '../models/User.js';
import TestAttempt from '../models/TestAttempt.js';
import { sampleQuestions } from '../data/seedQuestions.js';

export const seedDatabase = async () => {
  try {
    console.log('Seeding Placement Preparation database...');
    
    // Connect if not already connected
    await connectDB();

    // 1. Clear existing questions & seed fresh
    await Question.deleteMany({});
    const createdQuestions = await Question.insertMany(sampleQuestions);
    console.log(`[Seed] Successfully seeded ${createdQuestions.length} Questions.`);

    // 2. Ensure Demo User exists
    let demoUser = await User.findOne({ email: 'demo@placement.com' });
    if (!demoUser) {
      demoUser = await User.create({
        name: 'Demo Candidate',
        email: 'demo@placement.com',
        password: 'password123',
        targetCompanies: ['TCS', 'Infosys', 'Wipro', 'Accenture'],
      });
      console.log('[Seed] Created Demo Candidate user (demo@placement.com / password123)');
    }

    // 3. Create initial sample test attempts for demo user if none exist
    const existingAttempts = await TestAttempt.find({ user: demoUser._id });
    if (existingAttempts.length === 0) {
      const qSample = createdQuestions.slice(0, 10);
      const answers = qSample.map((q, idx) => {
        const isCorrect = idx % 4 !== 0; // Simulate 75% accuracy
        return {
          question: q._id,
          selectedOption: isCorrect ? q.correctAnswer : (q.correctAnswer + 1) % q.options.length,
          correctAnswer: q.correctAnswer,
          isCorrect,
          timeSpentSeconds: 35 + (idx * 5)
        };
      });

      const correctCount = answers.filter(a => a.isCorrect).length;
      const incorrectCount = answers.length - correctCount;

      await TestAttempt.create({
        user: demoUser._id,
        title: 'TCS National Qualifier Mock',
        category: 'mixed',
        company: 'TCS',
        questions: qSample.map(q => q._id),
        answers,
        totalQuestions: 10,
        attemptedCount: 10,
        correctCount,
        incorrectCount,
        unattemptedCount: 0,
        score: correctCount * 1,
        maxScore: 10,
        accuracy: (correctCount / 10) * 100,
        timeTaken: 420,
        totalTimeLimit: 600,
        categoryBreakdown: {
          quant: { total: 4, correct: 3, incorrect: 1, accuracy: 75 },
          logical: { total: 3, correct: 2, incorrect: 1, accuracy: 66.7 },
          verbal: { total: 3, correct: 3, incorrect: 0, accuracy: 100 }
        },
        completedAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
      });

      // Second past attempt
      const qSample2 = createdQuestions.slice(10, 20);
      const answers2 = qSample2.map((q, idx) => {
        const isCorrect = idx % 5 !== 0; // 80% accuracy
        return {
          question: q._id,
          selectedOption: isCorrect ? q.correctAnswer : (q.correctAnswer + 1) % q.options.length,
          correctAnswer: q.correctAnswer,
          isCorrect,
          timeSpentSeconds: 40
        };
      });
      const correctCount2 = answers2.filter(a => a.isCorrect).length;

      await TestAttempt.create({
        user: demoUser._id,
        title: 'Infosys Reasoning & Verbal Test',
        category: 'mixed',
        company: 'Infosys',
        questions: qSample2.map(q => q._id),
        answers: answers2,
        totalQuestions: 10,
        attemptedCount: 10,
        correctCount: correctCount2,
        incorrectCount: 10 - correctCount2,
        unattemptedCount: 0,
        score: correctCount2,
        maxScore: 10,
        accuracy: (correctCount2 / 10) * 100,
        timeTaken: 480,
        totalTimeLimit: 600,
        categoryBreakdown: {
          quant: { total: 2, correct: 2, incorrect: 0, accuracy: 100 },
          logical: { total: 5, correct: 4, incorrect: 1, accuracy: 80 },
          verbal: { total: 3, correct: 2, incorrect: 1, accuracy: 66.7 }
        },
        completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
      });

      console.log('[Seed] Created initial demo mock attempts for analytics showcase.');
    }

    console.log('[Seed] Database initialization finished successfully.');
  } catch (error) {
    console.error('[Seed Error]:', error);
  }
};

// If run directly from CLI
if (process.argv[1]?.endsWith('seed.js')) {
  (async () => {
    await seedDatabase();
    await disconnectDB();
    process.exit(0);
  })();
}

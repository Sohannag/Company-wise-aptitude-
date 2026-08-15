import mongoose from 'mongoose';
import { getIsMongooseConnected } from '../config/db.js';
import { localTestAttemptStore } from '../data/store.js';

const answerItemSchema = new mongoose.Schema({
  question: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Question',
    required: true,
  },
  selectedOption: {
    type: Number,
    default: null,
  },
  correctAnswer: {
    type: Number,
    required: true,
  },
  isCorrect: {
    type: Boolean,
    default: false,
  },
  timeSpentSeconds: {
    type: Number,
    default: 0,
  }
}, { _id: false });

const testAttemptSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    default: 'Aptitude Practice Test',
  },
  category: {
    type: String,
    default: 'mixed',
  },
  company: {
    type: String,
    default: 'General',
  },
  questions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Question',
  }],
  answers: [answerItemSchema],
  totalQuestions: {
    type: Number,
    required: true,
  },
  attemptedCount: {
    type: Number,
    default: 0,
  },
  correctCount: {
    type: Number,
    default: 0,
  },
  incorrectCount: {
    type: Number,
    default: 0,
  },
  unattemptedCount: {
    type: Number,
    default: 0,
  },
  score: {
    type: Number,
    required: true,
  },
  maxScore: {
    type: Number,
    required: true,
  },
  accuracy: {
    type: Number,
    default: 0,
  },
  timeTaken: {
    type: Number,
    required: true,
  },
  totalTimeLimit: {
    type: Number,
    default: 900,
  },
  categoryBreakdown: {
    quant: {
      total: { type: Number, default: 0 },
      correct: { type: Number, default: 0 },
      incorrect: { type: Number, default: 0 },
      accuracy: { type: Number, default: 0 },
    },
    logical: {
      total: { type: Number, default: 0 },
      correct: { type: Number, default: 0 },
      incorrect: { type: Number, default: 0 },
      accuracy: { type: Number, default: 0 },
    },
    verbal: {
      total: { type: Number, default: 0 },
      correct: { type: Number, default: 0 },
      incorrect: { type: Number, default: 0 },
      accuracy: { type: Number, default: 0 },
    }
  },
  completedAt: {
    type: Date,
    default: Date.now,
  }
});

testAttemptSchema.index({ user: 1, completedAt: -1 });

const MongooseTestAttempt = mongoose.models.TestAttempt || mongoose.model('TestAttempt', testAttemptSchema);

const TestAttemptProxy = new Proxy(MongooseTestAttempt, {
  get(target, prop) {
    if (getIsMongooseConnected()) {
      return target[prop];
    }
    if (prop in localTestAttemptStore) {
      const val = localTestAttemptStore[prop];
      return typeof val === 'function' ? val.bind(localTestAttemptStore) : val;
    }
    return target[prop];
  }
});

export default TestAttemptProxy;

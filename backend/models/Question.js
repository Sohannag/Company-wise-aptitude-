import mongoose from 'mongoose';
import { getIsMongooseConnected } from '../config/db.js';
import { localQuestionStore } from '../data/store.js';

const questionSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Question text is required'],
    trim: true,
  },
  options: {
    type: [String],
    required: [true, 'Options are required'],
    validate: [val => val.length >= 2, 'Question must have at least 2 options'],
  },
  correctAnswer: {
    type: Number,
    required: [true, 'Correct answer index is required'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['quant', 'logical', 'verbal'],
    lowercase: true,
  },
  companyTags: {
    type: [String],
    default: [],
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium',
  },
  explanation: {
    type: String,
    default: 'Step-by-step solution will be provided soon.',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

questionSchema.index({ category: 1, difficulty: 1 });
questionSchema.index({ companyTags: 1 });

const MongooseQuestion = mongoose.models.Question || mongoose.model('Question', questionSchema);

const QuestionProxy = new Proxy(MongooseQuestion, {
  get(target, prop) {
    if (getIsMongooseConnected()) {
      return target[prop];
    }
    if (prop in localQuestionStore) {
      const val = localQuestionStore[prop];
      return typeof val === 'function' ? val.bind(localQuestionStore) : val;
    }
    return target[prop];
  }
});

export default QuestionProxy;

import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    questionNumber: {
      type: Number,
      required: true,
      unique: true,
    },
    category: {
      type: String,
      enum: ['interest', 'aptitude', 'personality', 'values', 'academic'],
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
    },
    description: String,
    type: {
      type: String,
      enum: ['likert', 'multiple-choice', 'ranking'],
      default: 'likert',
    },
    options: [
      {
        value: {
          type: String,
          required: true,
        },
        label: {
          type: String,
          required: true,
        },
        weight: {
          type: Number,
          default: 0,
        },
      },
    ],
    dimension: {
      type: String,
      required: true,
      description: 'Linked dimension for scoring',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Question = mongoose.model('Question', questionSchema);
export default Question;

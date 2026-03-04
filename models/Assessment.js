import mongoose from 'mongoose';

const assessmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ['in-progress', 'completed', 'abandoned'],
      default: 'in-progress',
    },
    answers: [
      {
        questionId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Question',
          required: true,
        },
        selectedOption: String,
        score: Number,
        timeSpent: Number, // in seconds
      },
    ],
    scores: {
      interest: {
        type: Number,
        default: 0,
      },
      aptitude: {
        type: Number,
        default: 0,
      },
      personality: {
        type: Number,
        default: 0,
      },
      values: {
        type: Number,
        default: 0,
      },
      academic: {
        type: Number,
        default: 0,
      },
    },
    totalScore: {
      type: Number,
      default: 0,
    },
    percentageScore: {
      type: Number,
      default: 0,
    },
    ipAddress: String,
    deviceInfo: String,
  },
  { timestamps: true }
);

const Assessment = mongoose.model('Assessment', assessmentSchema);
export default Assessment;

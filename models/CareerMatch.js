import mongoose from 'mongoose';

const careerMatchSchema = new mongoose.Schema(
  {
    assessmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Assessment',
      required: true,
      unique: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    matches: [
      {
        careerClusterId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'CareerCluster',
          required: true,
        },
        matchPercentage: {
          type: Number,
          min: 0,
          max: 100,
          required: true,
        },
        rank: {
          type: Number,
          enum: [1, 2, 3],
        },
        matchingDimensions: {
          interest: {
            score: Number,
            matched: [String],
          },
          aptitude: {
            score: Number,
            matched: [String],
          },
          personality: {
            score: Number,
            matched: [String],
          },
          values: {
            score: Number,
            matched: [String],
          },
          academic: {
            score: Number,
            matched: [String],
          },
        },
        whyThisCareer: String,
        strengths: [String],
        areasToImprove: [String],
        nextSteps: [String],
      },
    ],
    recommendedStream: {
      type: String,
      enum: ['science', 'commerce', 'arts'],
    },
    streamJustification: String,
    actionPlan: {
      immediate: [String], // 0-3 months
      shortTerm: [String], // 3-12 months
      mediumTerm: [String], // 1-3 years
      longTerm: [String], // 3-5 years
    },
    skillsToDevelop: [
      {
        skill: String,
        currentLevel: String,
        targetLevel: String,
        resources: [String],
      },
    ],
    recommendedCourses: [
      {
        courseId: mongoose.Schema.Types.ObjectId,
        courseName: String,
        provider: String,
        duration: String,
      },
    ],
    relevantEntranceExams: [String],
    scholarshipOpportunities: [String],
    isShared: {
      type: Boolean,
      default: false,
    },
    sharedWith: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
  },
  { timestamps: true }
);

const CareerMatch = mongoose.model('CareerMatch', careerMatchSchema);
export default CareerMatch;

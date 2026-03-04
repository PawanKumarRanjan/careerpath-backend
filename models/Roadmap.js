import mongoose from 'mongoose';

const roadmapSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    careerMatchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CareerMatch',
      required: true,
    },
    selectedCareer: {
      careerClusterId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'CareerCluster',
      },
      careerName: String,
      matchPercentage: Number,
    },
    milestones: [
      {
        year: Number,
        period: String, // e.g., "Year 1", "12-18 months"
        title: String,
        description: String,
        activities: [String],
        skills: [String],
        qualifications: [String],
        courses: [String],
        checkpoints: [String],
        completed: {
          type: Boolean,
          default: false,
        },
        completionDate: Date,
      },
    ],
    skillDevelopmentPlan: [
      {
        skill: String,
        currentLevel: {
          type: String,
          enum: ['beginner', 'intermediate', 'advanced'],
        },
        targetLevel: String,
        timeline: String,
        resources: [String],
        practiceActivities: [String],
      },
    ],
    educationPath: [
      {
        step: Number,
        education: String,
        institution: String,
        duration: String,
        cost: Number,
        scholarshipAvailable: Boolean,
        admissionCriteria: [String],
      },
    ],
    internshipPlan: [
      {
        step: Number,
        title: String,
        duration: String,
        skills: [String],
        companies: [String],
      },
    ],
    networkingGoals: [
      {
        type: String,
        actions: [String],
        timeline: String,
      },
    ],
    budget: {
      educationCost: Number,
      skillDevelopment: Number,
      certifications: Number,
      other: Number,
      currency: {
        type: String,
        default: 'USD',
      },
    },
    reviews: [
      {
        date: Date,
        notes: String,
        adjustments: [String],
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
    lastUpdated: Date,
  },
  { timestamps: true }
);

const Roadmap = mongoose.model('Roadmap', roadmapSchema);
export default Roadmap;

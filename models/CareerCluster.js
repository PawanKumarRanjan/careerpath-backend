import mongoose from 'mongoose';

const careerClusterSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    icon: String,
    color: String,
    skills: [String],
    qualifications: [String],
    averageSalary: {
      min: Number,
      max: Number,
      currency: {
        type: String,
        default: 'USD',
      },
    },
    jobMarketOutlook: {
      type: String,
      enum: ['declining', 'stable', 'growing', 'rapidly-growing'],
    },
    topColleges: [String],
    topCompanies: [String],
    stream: {
      type: String,
      enum: ['science', 'commerce', 'arts'],
    },
    relatedDimensions: {
      interest: [String],
      aptitude: [String],
      personality: [String],
      values: [String],
      academic: [String],
    },
    courses: [
      {
        name: String,
        duration: String,
        provider: String,
        difficulty: String,
      },
    ],
    entranceExams: [String],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const CareerCluster = mongoose.model('CareerCluster', careerClusterSchema);
export default CareerCluster;

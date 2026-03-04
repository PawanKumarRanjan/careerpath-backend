import mongoose from 'mongoose';

const dimensionMapSchema = new mongoose.Schema(
  {
    dimensionName: {
      type: String,
      required: true,
      unique: true,
      enum: ['interest', 'aptitude', 'personality', 'values', 'academic'],
    },
    description: String,
    subdimensions: [
      {
        name: String,
        description: String,
        weight: Number,
        attributes: [String],
      },
    ],
    careerMappings: [
      {
        careerClusterId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'CareerCluster',
        },
        relevantAttributes: [String],
        importanceWeight: Number,
      },
    ],
    scoringRules: [
      {
        questionId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Question',
        },
        optionWeights: {
          type: Map,
          of: Number,
        },
      },
    ],
    benchmarks: {
      low: Number,
      medium: Number,
      high: Number,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const DimensionMap = mongoose.model('DimensionMap', dimensionMapSchema);
export default DimensionMap;

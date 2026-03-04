import mongoose from 'mongoose';

const studentProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
      required: true,
    },
    currentStream: {
      type: String,
      enum: ['science', 'commerce', 'arts', 'other'],
      required: true,
    },
    currentGrade: {
      type: String,
      required: true,
    },
    cgpa: {
      type: Number,
      min: 0,
      max: 10,
    },
    strengths: [String],
    weaknesses: [String],
    hobbies: [String],
    languages: [String],
    location: {
      city: String,
      state: String,
      country: String,
    },
    parentalEducation: {
      type: String,
      enum: ['10th', '12th', 'bachelor', 'master', 'phd', 'other'],
    },
    familyIncome: {
      type: String,
      enum: ['low', 'lower-middle', 'middle', 'upper-middle', 'high'],
    },
    scholarshipNeeded: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const StudentProfile = mongoose.model('StudentProfile', studentProfileSchema);
export default StudentProfile;

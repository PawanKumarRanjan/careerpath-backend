import Assessment from '../models/Assessment.js';
import Question from '../models/Question.js';
import User from '../models/User.js';

// Start Assessment
export const startAssessment = async (req, res) => {
  try {
    const assessment = await Assessment.create({
      userId: req.user.id,
      status: 'in-progress',
      ipAddress: req.ip,
      deviceInfo: req.headers['user-agent'],
    });

    res.status(201).json({
      success: true,
      message: 'Assessment started',
      assessment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Submit Answer
export const submitAnswer = async (req, res) => {
  try {
    const { assessmentId } = req.params;
    const { questionId, selectedOption, timeSpent } = req.body;

    // Validate assessment exists and belongs to user
    const assessment = await Assessment.findById(assessmentId);
    if (!assessment || assessment.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized',
      });
    }

    // Get question for scoring
    const question = await Question.findById(questionId);
    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found',
      });
    }

    // Calculate score
    const selectedObj = question.options.find(opt => opt.value === selectedOption);
    const score = selectedObj ? selectedObj.weight : 0;

    // Add answer
    assessment.answers.push({
      questionId,
      selectedOption,
      score,
      timeSpent,
    });

    // Update dimension scores
    if (question.dimension) {
      assessment.scores[question.dimension] =
        (assessment.scores[question.dimension] || 0) + score;
    }

    await assessment.save();

    res.status(200).json({
      success: true,
      message: 'Answer recorded',
      assessment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Complete Assessment
export const completeAssessment = async (req, res) => {
  try {
    const { assessmentId } = req.params;

    const assessment = await Assessment.findById(assessmentId);
    if (!assessment || assessment.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized',
      });
    }

    // Calculate total and percentage
    const dimensionKeys = ['interest', 'aptitude', 'personality', 'values', 'academic'];
    const totalScore = dimensionKeys.reduce((acc, current) => {
      const score = assessment.scores[current] || 0;
      return acc + (typeof score === 'number' ? score : 0);
    }, 0);

    const maxScorePerDimension = 60; // 12 questions * 5 weight
    const totalMaxScore = dimensionKeys.length * maxScorePerDimension;
    const percentageScore = (totalScore / totalMaxScore) * 100;

    assessment.status = 'completed';
    assessment.completedAt = new Date();
    assessment.totalScore = totalScore;
    assessment.percentageScore = percentageScore;

    await assessment.save();

    // Link to user's assessments
    await User.findByIdAndUpdate(req.user.id, {
      $push: { assessmentIds: assessment._id },
    });

    res.status(200).json({
      success: true,
      message: 'Assessment completed',
      assessment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Assessment
export const getAssessment = async (req, res) => {
  try {
    const { assessmentId } = req.params;

    const assessment = await Assessment.findById(assessmentId)
      .populate('userId', 'name email')
      .populate('answers.questionId');

    if (!assessment || assessment.userId._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized',
      });
    }

    res.status(200).json({
      success: true,
      assessment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get User Assessments
export const getUserAssessments = async (req, res) => {
  try {
    const assessments = await Assessment.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .select('-answers');

    res.status(200).json({
      success: true,
      count: assessments.length,
      assessments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Latest Assessment
export const getLatestAssessment = async (req, res) => {
  try {
    const assessment = await Assessment.findOne({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .populate('answers.questionId');

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'No assessment found',
      });
    }

    res.status(200).json({
      success: true,
      assessment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

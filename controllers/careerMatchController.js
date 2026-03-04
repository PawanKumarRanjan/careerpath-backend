import CareerMatch from '../models/CareerMatch.js';
import Assessment from '../models/Assessment.js';
import CareerCluster from '../models/CareerCluster.js';
import Roadmap from '../models/Roadmap.js';

// Calculate Career Matches from Assessment
export const calculateCareerMatches = async (req, res) => {
  try {
    const { assessmentId } = req.params;

    // Get assessment
    const assessment = await Assessment.findById(assessmentId);
    if (!assessment || assessment.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized',
      });
    }

    // Get all career clusters
    const careers = await CareerCluster.find({ isActive: true });

    // Calculate match percentage for each career
    const matches = [];
    const dimensionKeys = ['interest', 'aptitude', 'personality', 'values', 'academic'];

    careers.forEach((career) => {
      let matchScore = 0;
      const matchingDimensions = {};
      const strongestDimensions = [];

      dimensionKeys.forEach(dimension => {
        const assessmentScore = assessment.scores[dimension] || 0;
        const normalizedScore = (assessmentScore / 60) * 100; // 0-100 scale for each dimension

        // A dimension is relevant if it's listed in the career's profile
        const isDimensionRelevant =
          career.relatedDimensions &&
          career.relatedDimensions[dimension] &&
          career.relatedDimensions[dimension].length > 0;

        if (isDimensionRelevant) {
          // Weight: If a dimension is relevant, its normalized score contributes more strongly
          // 15 points per relevant dimension (Max 75 from 5 dimensions)
          matchScore += (normalizedScore / 100) * 15;

          if (normalizedScore > 50) {
            strongestDimensions.push(dimension);
          }
        } else {
          // Even if not directly relevant, still contributes a small amount (Max 25 total)
          matchScore += (normalizedScore / 100) * 5;
        }

        matchingDimensions[dimension] = {
          score: assessmentScore,
          matched: career.relatedDimensions?.[dimension] || [],
        };
      });

      // Future Scope Factor (Max 15)
      let futureScopeBoost = 0;
      switch (career.jobMarketOutlook) {
        case 'rapidly-growing': futureScopeBoost = 15; break;
        case 'growing': futureScopeBoost = 10; break;
        case 'stable': futureScopeBoost = 5; break;
        default: futureScopeBoost = 0;
      }

      // Stream Alignment Boost (Max 10)
      let streamBoost = 0;
      const academicScore = assessment.scores.academic || 0;
      const aptitudeScore = assessment.scores.aptitude || 0;
      const sciencePotential = (academicScore + aptitudeScore) / 2;
      const userStream = sciencePotential > 35 ? 'science' : 'commerce';

      if (career.stream === userStream) {
        streamBoost = 10;
      }

      // Final match percentage calculation
      // Adding a more significant variance based on the career cluster ID for stable tie-breaking
      const tieBreaker = (parseInt(career._id.toString().slice(-4), 16) % 100) / 10;

      // Base match (5) + matchScore + streamBoost + futureScopeBoost + tieBreaker
      let finalMatch = Math.round(matchScore + streamBoost + futureScopeBoost + 5 + tieBreaker);

      // Cap at 96% and floor at 40%
      const matchPercentage = Math.min(96, Math.max(40, finalMatch));

      matches.push({
        careerClusterId: career._id,
        matchPercentage,
        matchingDimensions,
        whyThisCareer: `This field is a great fit because your ${strongestDimensions.slice(0, 2).join(' and ') || 'skills'} align perfectly with its requirements.`,
        strengths: career.skills.slice(0, 3),
        areasToImprove: ['Gain practical experience', 'Attend industry workshops'],
        nextSteps: [
          `Explore top ${career.name} colleges`,
          'Enroll in certification programs',
          'Build a professional portfolio',
        ],
      });
    });

    // Sort by match percentage and get top 3
    const topMatches = matches
      .sort((a, b) => b.matchPercentage - a.matchPercentage)
      .slice(0, 3);

    // Explicitly force distinct percentages if they are identical
    topMatches.forEach((match, index) => {
      match.rank = index + 1;
      if (index > 0 && match.matchPercentage >= topMatches[index - 1].matchPercentage) {
        match.matchPercentage = topMatches[index - 1].matchPercentage - (1 + index);
      }
    });

    // Determine recommended stream based on scientific/logical performance
    const academicScore = assessment.scores.academic || 0;
    const aptitudeScore = assessment.scores.aptitude || 0;
    const sciencePotential = (academicScore + aptitudeScore) / 2;

    const recommendedStream = sciencePotential > 35 ? 'science' : 'commerce';
    const dynamicStreamJustification = `Your performance in ${sciencePotential > 35 ? 'STEM-related areas and logical reasoning' : 'commerce-aligned interest areas'} suggests that the ${recommendedStream} stream will best support your career goals.`;

    // Create or update career match record
    let careerMatch = await CareerMatch.findOne({ assessmentId });

    if (!careerMatch) {
      careerMatch = await CareerMatch.create({
        assessmentId,
        userId: req.user.id,
        matches: topMatches,
        recommendedStream,
        streamJustification: dynamicStreamJustification,
        actionPlan: {
          immediate: ['Discuss results with a counselor', 'Identify target colleges'],
          shortTerm: ['Focus on improving relevant subjects', 'Take online introductory courses'],
          mediumTerm: ['Prepare for entrance exams', 'Build core domain skills'],
          longTerm: ['Maintain high GPA', 'Seek mentorship in chosen field'],
        },
      });
    } else {
      careerMatch = await CareerMatch.findByIdAndUpdate(
        careerMatch._id,
        {
          matches: topMatches,
          recommendedStream,
          streamJustification: dynamicStreamJustification,
        },
        { new: true }
      );
    }

    // CRITICAL: Populate the career cluster information before sending
    await careerMatch.populate('matches.careerClusterId');

    res.status(200).json({
      success: true,
      message: 'Career matches calculated',
      careerMatch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Career Match Results
export const getCareerMatch = async (req, res) => {
  try {
    const { assessmentId } = req.params;

    const careerMatch = await CareerMatch.findOne({ assessmentId })
      .populate('matches.careerClusterId')
      .populate('userId', 'name email');

    if (!careerMatch || careerMatch.userId._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized',
      });
    }

    res.status(200).json({
      success: true,
      careerMatch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get User's Career Match
export const getUserCareerMatch = async (req, res) => {
  try {
    const careerMatch = await CareerMatch.findOne({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .populate('matches.careerClusterId');

    if (!careerMatch) {
      return res.status(404).json({
        success: false,
        message: 'No career match found. Please complete an assessment first.',
      });
    }

    res.status(200).json({
      success: true,
      careerMatch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Share Career Results
export const shareCareerResults = async (req, res) => {
  try {
    const { careerMatchId } = req.params;
    const { sharedWithUserIds } = req.body;

    const careerMatch = await CareerMatch.findByIdAndUpdate(
      careerMatchId,
      {
        isShared: true,
        sharedWith: sharedWithUserIds,
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Results shared successfully',
      careerMatch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add Skills to Develop
export const addSkillsToDevelop = async (req, res) => {
  try {
    const { careerMatchId } = req.params;
    const { skills } = req.body;

    const careerMatch = await CareerMatch.findByIdAndUpdate(
      careerMatchId,
      { skillsToDevelop: skills },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Skills added successfully',
      careerMatch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create Roadmap from Career Match
export const createRoadmapFromCareerMatch = async (req, res) => {
  try {
    const { careerMatchId } = req.params;
    const { selectedCareerRank } = req.body;

    const careerMatch = await CareerMatch.findById(careerMatchId);
    if (!careerMatch || careerMatch.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized',
      });
    }

    const selectedMatch = careerMatch.matches[selectedCareerRank - 1];

    const roadmap = await Roadmap.findOneAndUpdate(
      { userId: req.user.id, careerMatchId },
      {
        selectedCareer: {
          careerClusterId: selectedMatch.careerClusterId,
          careerName: selectedMatch.careerClusterId?.name,
          matchPercentage: selectedMatch.matchPercentage,
        },
        milestones: generateMilestones(selectedMatch),
        isActive: true,
        lastUpdated: new Date()
      },
      { new: true, upsert: true }
    );

    res.status(201).json({
      success: true,
      message: 'Roadmap created successfully',
      roadmap,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get User's Latest Roadmap
export const getUserRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findOne({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .populate('selectedCareer.careerClusterId');

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: 'No roadmap found',
      });
    }

    res.status(200).json({
      success: true,
      roadmap,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Helper function to generate milestones
const generateMilestones = (careerMatch) => {
  const careerName = careerMatch.careerClusterId?.name || 'Chosen Career';
  return [
    {
      year: 1,
      period: 'Year 1',
      title: 'Foundation Building',
      description: `Build fundamental knowledge and explore the core pillars of ${careerName}.`,
      activities: ['Study core subjects', 'Join student communities', 'Identify key industry trends'],
      skills: ['Critical Thinking', 'Basic Technical Skills', 'Time Management'],
      qualifications: [],
      courses: [],
      checkpoints: ['Complete introductory courses', 'Build a study plan'],
    },
    {
      year: 2,
      period: 'Year 2',
      title: 'Skill Consolidation',
      description: 'Strengthen your technical base and begin working on practical applications.',
      activities: ['Hands-on projects', 'Basic certifications', 'Networking with seniors'],
      skills: ['Advanced Technical Skills', 'Collaboration', 'Problem Solving'],
      qualifications: [],
      courses: [],
      checkpoints: ['First project portfolio ready', 'Obtain basic certification'],
    },
    {
      year: 3,
      period: 'Year 3',
      title: 'Professional Immersion',
      description: 'Gain real-world experience through internships and community engagement.',
      activities: ['Apply for internships', 'Contribution to open source/live projects', 'Advanced specialized learning'],
      skills: ['Industry-level Tools', 'Professional Etiquette', 'Project Management'],
      qualifications: [],
      courses: [],
      checkpoints: ['Secure an internship', 'Master professional tools'],
    },
    {
      year: 4,
      period: 'Year 4',
      title: 'Specialization & Launch',
      description: 'Focus on a specific niche within the industry and prepare for full-time entry.',
      activities: ['Final year projects', 'Job searching and prep', 'Portfolio refinement'],
      skills: ['Niche Expertise', 'Interviewing Skills', 'Public Presentation'],
      qualifications: [],
      courses: [],
      checkpoints: ['Get first job offer', 'Portfolio showcase completed'],
    },
    {
      year: 5,
      period: 'Year 5',
      title: 'Career Early Growth',
      description: 'Establish yourself as a professional and plan for long-term growth.',
      activities: ['Full-time employment', 'Professional networking', 'Lead smaller initiatives'],
      skills: ['Leadership', 'Strategic Decision Making', 'Mentoring'],
      qualifications: [],
      courses: [],
      checkpoints: ['Complete first year on job', 'Define long-term career goals'],
    },
  ];
};

import CareerCluster from '../models/CareerCluster.js';

// Get All Career Clusters
export const getAllCareerClusters = async (req, res) => {
  try {
    const { stream, page = 1, limit = 10 } = req.query;

    let query = { isActive: true };
    if (stream) {
      query.stream = stream;
    }

    const skip = (page - 1) * limit;
    const careers = await CareerCluster.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ name: 1 });

    const total = await CareerCluster.countDocuments(query);

    res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      careers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Career Cluster by ID
export const getCareerClusterById = async (req, res) => {
  try {
    const career = await CareerCluster.findById(req.params.id);

    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career cluster not found',
      });
    }

    res.status(200).json({
      success: true,
      career,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Career by Name
export const getCareerByName = async (req, res) => {
  try {
    const career = await CareerCluster.findOne({ 
      name: new RegExp(req.params.name, 'i') 
    });

    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career cluster not found',
      });
    }

    res.status(200).json({
      success: true,
      career,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create Career Cluster (Admin)
export const createCareerCluster = async (req, res) => {
  try {
    const career = await CareerCluster.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Career cluster created successfully',
      career,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Career Cluster (Admin)
export const updateCareerCluster = async (req, res) => {
  try {
    const career = await CareerCluster.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career cluster not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Career cluster updated successfully',
      career,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Career Cluster (Admin)
export const deleteCareerCluster = async (req, res) => {
  try {
    const career = await CareerCluster.findByIdAndDelete(req.params.id);

    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career cluster not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Career cluster deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

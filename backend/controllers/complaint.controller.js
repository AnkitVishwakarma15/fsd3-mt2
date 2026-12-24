const mongoose = require('mongoose');
const Complaint = require('../models/Complaint');

// Helper to escape user input before creating a RegExp
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// @desc    Submit a new complaint
// @route   POST /api/complaints
const createComplaint = async (req, res) => {
  try {
    const { studentName, rollNumber, email, category, location, description } =
      req.body;

    // Force initial status to 'Pending' as required by specification
    const complaint = await Complaint.create({
      studentName,
      rollNumber,
      email,
      category,
      location,
      description,
      status: 'Pending',
    });

    return res.status(201).json({
      message: 'Complaint submitted successfully',
      data: complaint,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        message: 'Validation failed',
        errors,
      });
    }
    return res.status(500).json({
      message: 'Failed to submit complaint',
      error: error.message,
    });
  }
};

// @desc    Get all complaints (supports optional rollNumber, category, status query filters)
// @route   GET /api/complaints
const getAllComplaints = async (req, res) => {
  try {
    const { rollNumber, category, status } = req.query;
    const filter = {};

    if (rollNumber && rollNumber.trim() !== '') {
      filter.rollNumber = {
        $regex: escapeRegex(rollNumber.trim()),
        $options: 'i',
      };
    }

    if (category && category.trim() !== '' && category !== 'All') {
      filter.category = category.trim();
    }

    if (status && status.trim() !== '' && status !== 'All') {
      filter.status = status.trim();
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch complaints',
      error: error.message,
    });
  }
};

// @desc    Get single complaint details by ID
// @route   GET /api/complaints/:id
const getComplaintById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID format' });
    }

    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json({ data: complaint });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch complaint details',
      error: error.message,
    });
  }
};

// @desc    Update complaint details and/or status
// @route   PUT /api/complaints/:id
const updateComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID format' });
    }

    const allowedFields = [
      'studentName',
      'rollNumber',
      'email',
      'category',
      'location',
      'description',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: 'Please provide at least one field to update',
      });
    }

    const updatedComplaint = await Complaint.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedComplaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json({
      message: 'Complaint updated successfully',
      data: updatedComplaint,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        message: 'Validation failed',
        errors,
      });
    }
    return res.status(500).json({
      message: 'Failed to update complaint',
      error: error.message,
    });
  }
};

// @desc    Delete a complaint
// @route   DELETE /api/complaints/:id
const deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID format' });
    }

    const deletedComplaint = await Complaint.findByIdAndDelete(id);

    if (!deletedComplaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json({
      message: 'Complaint deleted successfully',
      data: deletedComplaint,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to delete complaint',
      error: error.message,
    });
  }
};

module.exports = {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
};

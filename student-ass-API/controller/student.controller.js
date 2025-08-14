const Submission = require('../models/submission');
const Assignment = require('../models/assiment');
const multer = require('multer');
const path = require('path');
const upload = require('../middleware/studentmulter').single('file');

exports.submitAssignment = async (req, res) => {
  try {
    const { assignmentId, comment } = req.body;

    if (!req.file) {
      return res.status(400).json({ submission: false, msg: "File is required." });
    }
    const submission = await Submission.create({
      student: req.user.id,
      assignment: assignmentId,
      file: req.file.path,
      comment,
      status: 'Submitted'
    });

    res.status(201).json({ message: 'Assignment submitted', submission });
  } catch (error) {
    res.status(400).json({
      message: 'Error submitting assignment',
      error: error.message
    });
  }
};




exports.MyAssignments = async (req, res) => {
  try {
    const submissions = await Submission.find({ student: req.user.id })
      .populate('assignment')
      .sort({ submittedAt: -1 });
    res.json(submissions);
  } catch (err) {
    res.status(400).json({ message: 'Failed to fetch assignments' });
  }
};


exports.OneSubmission = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id)
      .populate('student', 'name email')
      .populate('assignment', 'title description deadline');
    if (!submission) return res.status(404).json({ message: 'Submission not found' });
    res.json(submission);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching submission' });
  }
};



exports.StatusSummary = async (req, res) => {
  try {
    console.log("user id",id);
    
    const summary = await Submission.aggregate([
      { $match: { student: req.user.id } },
      { $group: { id: '$status', count: { $sum: 1 } } }
    ]);
    res.json(summary);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get summary' });
  }
};

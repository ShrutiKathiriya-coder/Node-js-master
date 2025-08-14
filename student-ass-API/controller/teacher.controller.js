const Submission = require('../models/submission');
const user=require('../models/user');
const Assignment = require('../models/assiment');
const mongoose = require('mongoose');



exports.registerStudent = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const registeruser = await user.findOne({ email });
    if (registeruser) return res.status(400).json({ message: 'Email already registered' });

    const hash = await bcrypt.hash(password, 10);

    const student = new user({
      name,
      email,
      password: hash,
      role: 'Student'
    });

    await student.save();
    res.status(201).json({ message: 'Student registered successfully', student });
  } catch (err) {
    res.status(400).json({ message: 'Failed to register student' });
  }
};

exports.AllSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find()
      .populate('student', 'name email')
      .populate('assignment', 'title deadline');
    
    res.json(submissions);
  } catch (err) {
    console.error('Error fetching submissions:', err); 
    res.status(400).json({ message: 'Failed  submissions' });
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
    console.error("Fetch error:", err);
    res.status(400).json({ message: 'Error fetching submission' });
  }
};




exports.gradeAssignment = async (req, res) => {
  try {
    const { grade, feedback } = req.body;

    const submission = await Submission.findById(req.params.id);

    if (!submission) return res.status(404).json({ message: 'Submission not found' });

    submission.grade = grade;
    submission.feedback = feedback;
    submission.status = 'Graded';

    await submission.save();

    res.json({ message: 'Assignment graded successfully', submission });
  } catch (err) {
    console.error("Grading Error:", err);
    res.status(400).json({ message: 'Failed to grade assignment' });
  }
};



exports.Ungraded = async (req, res) => {
  try {
    const ungraded = await Submission.find({ status: { $ne: 'Graded' } })
      .populate('student', 'name')
      .populate('assignment', 'title');
    res.json(ungraded);
  } catch (err) {
    res.status(400).json({ message: 'Error fetching ungraded submissions' });
  }
};

exports.AssignmentsByStudent = async (req, res) => {
  try {
    const studentId = req.params.studentId;
    if (!mongoose.Types.ObjectId.isValid(studentId)) {
      return res.status(400).json({ message: 'Invalid student ID' });
    }

    const submissions = await Submission.find({ student: studentId })
      .populate('assignment');
    res.json(submissions);
  } catch (err) {
    res.status(400).json({ message: 'Error fetching student assignments' });
  }
};

exports.StatusSummary = async (req, res) => {
  try {
    const summary = await Submission.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);
    res.json(summary);
  } catch (err) {
    res.status(400).json({ message: 'Failed  status summary' });
  }
};

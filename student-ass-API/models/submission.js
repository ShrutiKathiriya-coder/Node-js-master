const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  assignment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Assignment'
  },
  file: {
    type: String,
  },
  comment: {
    type: String,
  },
  grade: {
    type: String,
  },
  feedback: {
    type: String,
  },
  status: {
    type: String,
    enum: ['Submitted', 'Graded', 'Pending'],
  },
  submittedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Submission', submissionSchema);

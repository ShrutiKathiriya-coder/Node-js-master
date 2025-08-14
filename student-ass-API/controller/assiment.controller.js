const Assignment = require('../models/assiment');


exports.createAssignment = async (req, res) => {
  try {
    const { title, description, deadline } = req.body;
    const newAssignment = await Assignment.create({
      title,
      description,
      deadline,
      createdBy: req.user.id
    });
    res.status(201).json({ message: 'Assignment created successfully', assignment: newAssignment });
  } catch (err) {
    res.status(400).json({ message: 'Failed to create assignment', error: err.message });
  }
};


exports.AvailableAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find();
    res.json(assignments);
  } catch (err) {
    res.status(400).json({ message: 'no avilable Assiment' });
  }
};


exports.deleteAssignment = async (req, res) => {
  try {
    const deleted = await Assignment.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Assignment not found' });
    res.json({ message: 'Assignment deleted successfully' });
  } catch (err) {
    res.status(400).json({ message: 'Deletee Assiment ' });
  }
};

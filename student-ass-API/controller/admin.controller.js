
const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const moment = require('moment');

//Admin Registers (admin role only)
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (await User.findOne({ email })) {
      return res.status(400).json({
        register: false,
        msg: "Email already exists.",
      });
    }

    const hash = await bcrypt.hash(password, 11);

    const userData = {
      name,
      email,
      password: hash,
      role: 'admin',
      createdDate: new Date(),
      UpdatedDate: new Date(),
    };

    const newUser = await User.create(userData);

    return res.status(201).json({
      register: true,
      msg: "Admin registered successfully.",
      user: newUser,
    });
  } catch (err) {
    return res.status(400).json({
      register: false,
      msg: "Something went wrong",
      error: err.message,
    });
  }
};

// Admin Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || user.role !== 'admin') return res.status(401).json({ error: 'Invalid  not admin' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ message: 'Login successful', token });
  } catch (err) {
    res.status(400).json({ error: 'Login failed', details: err.message });
  }
};

// Admin Adds Teacher
exports.addTeacher = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Teacher already exists' });

    const hash = await bcrypt.hash(password, 10);

    const newTeacher = new User({
      name,
      email,
      password: hash,
      role: 'teacher',
      createdAt: new Date(),
      updatedAt: new Date()
    });

    await newTeacher.save();
    res.status(201).json({ message: 'Teacher added successfully', teacher: newTeacher });
  } catch (err) {
    res.status(400).json({ message: 'Error adding teacher' });
  }
};

//  Admin Profile
exports.profile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: 'Failed to fetch profile' });
  }
};

exports.allTeachers = async (req, res) => {
  try {
    const teachers = await User.find({ role: 'teacher' })
    res.json(teachers);
  } catch (err) {
    res.status(400).json({ error: 'Error fetching teachers' });
  }
};

exports.changepassword = async (req, res) => {
  try {
        const { currentpassword, newpassword, conformpassword } = req.body;
    if (!(await bcrypt.compare(req.body.currentpassword, req.User.password)))
      return res.status(201).json({
        changepassword: false,
        msg: "current password no match",
      });

    if (req.body.currentpassword == req.body.newpassword)
      return res.status(201).json({
        changepassword: false,
        msg: "current password and new password same",
      });

    if (req.body.newpassword != req.body.conformpassword)
      return res.status(201).json({
        changepassword: false,
        msg: "new password and confoem password no eqaul",
      });

    req.body.newpassword = await bcrypt.hash(req.body.newpassword, 10);

    const updatePassword = await adminModel.findByIdAndUpdate(req.User._id, {
      password: req.body.newpassword,
    });

    return updatePassword
      ? res
          .status(201)
          .json({ changepassword: true, msg: "Password is changed" })
      : res
          .status(201)
          .json({ changepassword: false, msg: "Password is not changed" });
  } catch (e) {
    res.status(400).json({ msg: "Something went wrong", error: e });
  }
};

exports.updateTeacher = async (req, res) => {
  try {
    const teacher = await User.findOneAndUpdate(
      { _id: req.params.id, role: 'teacher' },
      req.body,
      { new: true }
    );
    if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
    res.json(teacher);
  } catch (err) {
    res.status(500).json({ message: 'Error updating teacher', error: err.message });
  }
};
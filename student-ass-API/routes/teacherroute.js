const express = require('express');
const route = express.Router();
const auth = require('../middleware/authmiddleware');

const {registerStudent,AllSubmissions,OneSubmission,gradeAssignment,Ungraded,AssignmentsByStudent,StatusSummary}=require('../controller/teacher.controller')
route.post('/registerStudent',registerStudent)
route.get('/all-assignments', auth, AllSubmissions);
route.get('/assignment/:id', auth, OneSubmission);
route.put('/grade/:id', auth, gradeAssignment);
route.get('/ungraded', auth, Ungraded);
route.get('/student/:studentId/assignments', auth, AssignmentsByStudent);
route.get('/status-summary', auth, StatusSummary);

module.exports = route;

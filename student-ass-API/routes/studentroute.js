const express=require('express');
const auth=require('../middleware/authmiddleware')
const upload=require('../middleware/studentmulter')
const route= express.Router();

console.log("routing");

const {submitAssignment,MyAssignments,OneSubmission,StatusSummary} =require('../controller/student.controller');



route.post('/submit-assignment', upload.single('file'),submitAssignment);
route.get('/my-assignments',MyAssignments);
route.get('/assignment/:id',OneSubmission);
route.get('/status-summary',StatusSummary);
module.exports=route;

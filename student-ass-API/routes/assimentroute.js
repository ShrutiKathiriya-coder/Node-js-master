const express = require('express');
const route = express.Router();
const auth = require('../middleware/authmiddleware');

const {createAssignment,AvailableAssignments,deleteAssignment}=require('../controller/assiment.controller')
route.post('/create', auth,createAssignment);
route.get('/available', auth,AvailableAssignments);
route.delete('/delete/:id', auth,deleteAssignment);

module.exports = route;

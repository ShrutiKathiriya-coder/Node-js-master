

const express = require('express');
const route = express.Router();
const auth = require('../middleware/authmiddleware')
const roleCheck = require('../middleware/rolemiddleware'); 

const { register, login, profile, addTeacher ,allTeachers,changepassword,updateTeacher} = require('../controller/admin.controller');


route.post('/register', register);

route.post('/login', login);

route.get('/profile', auth, roleCheck('admin'), profile);


route.post('/add-teacher', auth, roleCheck('admin'), addTeacher);

route.get('/allTeachers',auth,allTeachers);

route.post('/changepassword/:id',changepassword);

route.patch('/update-teacher/:id',auth,updateTeacher);

module.exports = route;

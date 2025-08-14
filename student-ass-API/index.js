
const express = require('express');
require('dotenv').config();
const path=require('path')
 require('./config/db');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
    

app.use('/admin',require('./routes/adminroute'))
app.use('/student',require('./routes/studentroute'));
app.use('/assiment',require('./routes/assimentroute'))
app.use('/teacher',require('./routes/teacherroute'))
app.listen(process.env.PORT, (err) => {
    if (err) {
        console.log("error", err);
        return false;
    }
    console.log("server is started😆");

});
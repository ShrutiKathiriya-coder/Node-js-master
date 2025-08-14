const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  title:{
    type:String,
    require:true,
  },
  description:{
    type:String,
    require:true,
  },
  deadline:{
    type:Date,
    require:true,
  },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('Assignment', assignmentSchema);

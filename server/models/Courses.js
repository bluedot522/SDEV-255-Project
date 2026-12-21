const mongoose = require('mongoose');
const CourseSchema = new mongoose.Schema({
    code: {
    type: String,
    required: true,
    unique: true,
    sparse: true,
    trim: true
  },
  name: {
    type: String,
    required: true
  },
  subjectArea: {
    type: String,
    required: true
  },
  credits: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    required: true
  }
});

const CourseModel = mongoose.model('courses', CourseSchema);
module.exports = CourseModel;

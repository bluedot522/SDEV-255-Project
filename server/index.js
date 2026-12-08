const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const CourseModel = require('./models/Courses');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
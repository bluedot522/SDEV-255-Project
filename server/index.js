const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const CourseModel = require('./models/Courses');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://sdev255:password255@sdev255.bfxlax9.mongodb.net/Courses")

app.post('/api/createCourse', async (req, res) => {
    const newCourse = new CourseModel(req.body)
    .then(courses => res.json(courses))
    .catch(err => res.status(400).json('Error: ' + err));
   
})


// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
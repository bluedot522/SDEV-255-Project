const express = require('express');
const cors = require('cors');
const CourseModel = require('./models/Courses');
const authRoutes = require('./auth');
const connectDB = require('./db');
const requireTeacher = require('./requireTeacher');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);

const router = express.Router();

function courseFields(body) {
  const { code, name, subjectArea, credits, description } = body;
  return { code, name, subjectArea, credits, description };
}

router.get("/", async(req, res) =>{
  try{
    res.send("hello!")
  }
  catch(err){
    console.log(err)
  }
})

router.get("/courses", async(req, res) =>{
  try{
    const courses = await CourseModel.find({})
    res.send(courses)
  }
  catch(err){
    res.status(500).json({ error: 'Unable to load courses' });
  }
})

router.get("/courses/:id", async(req, res) =>{
  try{
    const course = await CourseModel.findById(req.params.id)
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course)
  }
  catch(err){
    res.status(400).json({ error: 'Invalid course ID' });
  }
})

router.post("/courses", requireTeacher, async function(req, res){
  try{
    const course = new CourseModel(courseFields(req.body))
    await course.save();
    res.status(201).json(course)
  }
  catch(err){
    res.status(err.code === 11000 ? 409 : 400).json({ error: err.code === 11000 ? 'A course with that code already exists' : err.message });

  }
})

router.delete(["/delete/:id", "/courses/:id"], requireTeacher, async(req, res) =>{
  try{
    const result = await CourseModel.deleteOne({_id: req.params.id})
    if (result.deletedCount === 0){
      res.status(404).json({ error: 'Course not found' });
    }
    else{
      res.sendStatus(204)
    }
  }
  catch(err){
    res.status(400).json({ error: 'Unable to delete course' });
  }
})

router.put("/courses/:id", requireTeacher, async(req, res) =>{
  try{
    const course = await CourseModel.findByIdAndUpdate(req.params.id, courseFields(req.body), {
      new: true,
      runValidators: true
    });
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  }
  catch(err){
    res.status(err.code === 11000 ? 409 : 400).json({ error: err.code === 11000 ? 'A course with that code already exists' : err.message });

  }
})

app.use("/api", router)

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(error => {
        console.error('Database connection failed:', error.message);
        process.exitCode = 1;
    });

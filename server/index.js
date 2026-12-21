const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('./db');
const CourseModel = require('./models/Courses');
const UserModel = require('./models/User');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "development-only-course-portal-secret";

function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authentication required." });
  }

  try {
    req.user = jwt.verify(header.slice(7), JWT_SECRET);
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired session." });
  }
}

router.post("/auth/register", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const name = String(req.body.name || "").trim();

    if (!email || password.length < 8) {
      return res.status(400).json({ message: "Use a valid email and a password of at least 8 characters." });
    }

    if (await UserModel.findOne({ email })) {
      return res.status(409).json({ message: "An account already exists for that email." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await UserModel.create({ name, email, passwordHash });
    const token = jwt.sign({ sub: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: "1h" });
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    res.status(500).json({ message: "Unable to create account." });
  }
});

router.post("/auth/login", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const user = await UserModel.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = jwt.sign({ sub: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: "1h" });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    res.status(500).json({ message: "Unable to sign in." });
  }
});

router.get("/auth/me", requireAuth, async (req, res) => {
  const user = await UserModel.findById(req.user.sub).select("name email");
  if (!user) return res.status(401).json({ message: "Account not found." });
  res.json({ user: { id: user._id, name: user.name, email: user.email } });
});


//grabs courses from mongodb

router.get("/courses", async(req, res) =>{
  try{
    const courses = await CourseModel.find({})
    res.send(courses)
    console.log(courses)
  }
  catch(err){
    console.log(err)
  }
})

//grabs courses by id from mongodb

router.get("/courses/:id", async(req, res) =>{
  try{
    const course = await CourseModel.findById(req.params.id)
    res.json(course)
  }
  catch(err){
    res.status(400).send(err)
  }
})

//posts a new course submission to the database

router.post("/courses", requireAuth, async function(req, res){
  try{
    const course = new CourseModel({
      ...req.body,
      code: String(req.body.code || "").trim(),
    })
    await course.save();
    res.status(201).json(course)
  }
  catch(err){
    if (err.code === 11000) {
      return res.status(409).json({ message: "A course with that code already exists." })
    }
    res.status(400).json({ message: err.message })
  }
})

//deletes a course submission

router.delete("/courses/:id", requireAuth, async(req, res) =>{
  try{
    const result = await CourseModel.deleteOne({_id: req.params.id})
    if (result.deletedCount === 0){
      return res.status(404).json({ message: "Course not found." })
    }
    res.sendStatus(204)
  }
  catch(err){
    res.status(400).json({ message: "Invalid course ID." })
  }
})

//edits a course submission

router.put("/courses/:id", requireAuth, async(req, res) =>{
  try{
    const course = await CourseModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    )
    if (!course) return res.status(404).json({ message: "Course not found." })
    res.json(course)
  }
  catch(err){
    res.status(400).json({ message: err.message })
  }
})

app.use("/api", router)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
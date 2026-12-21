const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const connectDB = require('./db');
const CourseModel = require('./models/Courses');
const UserModel = require('./models/User');
const requireTeacher = require('./requireTeacher');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email, username: user.username, role: user.role || "student" };
}

function loginResponse(user) {
  const token = jwt.sign({ sub: user._id.toString() }, JWT_SECRET, { expiresIn: "1h" });
  return { token, role: user.role || "student", user: publicUser(user) };
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authentication required." });
  }

  try {
    req.user = jwt.verify(header.slice(7), JWT_SECRET, { algorithms: ["HS256"] });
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
    const username = String(req.body.username || "").trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8 || Buffer.byteLength(password) > 72) {
      return res.status(400).json({ message: "Use a valid email and a password of at least 8 characters." });
    }

    if (await UserModel.findOne({ email })) {
      return res.status(409).json({ message: "An account already exists for that email." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await UserModel.create({ name, email, ...(username ? { username } : {}), passwordHash, role: "student" });
    res.status(201).json(loginResponse(user));
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "An account already exists for that email or username." });
    res.status(500).json({ message: "Unable to create account." });
  }
});

router.post("/auth/login", async (req, res) => {
  try {
    const identifier = String(req.body.email || req.body.username || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (!identifier || !password) return res.status(400).json({ message: "Enter your email or username and password." });
    const user = await UserModel.findOne(identifier.includes("@") ? { email: identifier } : { username: identifier });

    if (!user || !(user.passwordHash || user.password) || !(await bcrypt.compare(password, user.passwordHash || user.password))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    res.json(loginResponse(user));
  } catch (error) {
    res.status(500).json({ message: "Unable to sign in." });
  }
});

router.get("/auth/me", requireAuth, async (req, res) => {
  const user = await UserModel.findById(req.user.sub || req.user.id).select("name email username role");
  if (!user) return res.status(401).json({ message: "Account not found." });
  res.json({ user: publicUser(user) });
});


//grabs courses from mongodb

router.get("/courses", async(req, res) =>{
  try{
    const courses = await CourseModel.find({})
    res.send(courses)
  }
  catch(err){
    res.status(500).json({ message: "Unable to load courses." });
  }
})

//grabs courses by id from mongodb

router.get("/courses/:id", async(req, res) =>{
  try{
    const course = await CourseModel.findById(req.params.id)
    if (!course) return res.status(404).json({ message: "Course not found." });
    res.json(course)
  }
  catch(err){
    res.status(400).send(err)
  }
})

//posts a new course submission to the database

router.post("/courses", requireTeacher, async function(req, res){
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

router.delete(["/courses/:id", "/delete/:id"], requireTeacher, async(req, res) =>{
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

router.put("/courses/:id", requireTeacher, async(req, res) =>{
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

if (!JWT_SECRET) throw new Error("JWT_SECRET is required");
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}).catch(error => {
  console.error("MongoDB connection failed:", error.message);
  process.exitCode = 1;
});

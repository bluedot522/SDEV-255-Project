const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const CourseModel = require('./models/Courses');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

const router = express()
express.Router()

// uncertain whether these routes work with the data

router.get("/courses", async(req, res) =>{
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
    console.log(courses)
  }
  catch(err){
    console.log(err)
  }
})

router.get("/courses/:id", async(req, res) =>{
  try{
    const course = await CourseModel.findById(req.params.id)
    res.json(course)
  }
  catch(err){
    res.status(400).send(err)
  }
})

router.post("/courses", async function(req, res){
  try{
    const course = new CourseModel(req.body)
    await course.save();
    res.status(201).json(course)
  }
  catch(err){
    res.status(400).send(err.message)

  }
})

router.delete("/delete/:id", async(req, res) =>{
  try{
    const result = await CourseModel.deleteOne({_id: req.params.id})
    if (result.deletedCount === 0){
      res.sendStatus(400)
    }
    else{
      res.sendStatus(204)
    }
  }
  catch(err){
    res.status(400).send(err)
  }
})

router.put("/courses/:id", async(req, res) =>{
  try{
    const course = req.body
    await CourseModel.updateOne({_id: req.params.id}, course)
    res.sendStatus(204)
  }
  catch(err){
    re.status(400).send(err)

  }
})

app.use("/api", router)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
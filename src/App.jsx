import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import AddCourse from "./pages/AddCourse";
import EditCourse from "./pages/EditCourse";
import "./App.css";
function App() {
  const [courses, setCourses] = useState([
    {
      id: 1,
      code: "SDEV 100",
      name: "Web Development",
      subjectArea: "Software Development",
      credits: 3,
      description: "Frontend and backend fundamentals for building web apps.",
    },
    {
      id: 2,
      code: "AI 101",
      name: "Artificial Intelligence",
      subjectArea: "Artificial Intelligence",
      credits: 3,
      description: "Introduction to machine learning and AI concepts.",
    },
    {
      id: 3,
      code: "SDEV 102",
      name: "Cloud Computing",
      subjectArea: "Software Development",
      credits: 3,
      description: "Deploy and manage applications using cloud services.",
    },
    {
      id: 4,
      code: "DBMS 103",
      name: "Intro to DataBase Management",
      subjectArea: "Database Management",
      credits: 3,
      description: "Design, organize, and query databases.",
    },
    {
      id: 5,
      code: "COMP 104",
      name: "Computer Science 201",
      subjectArea: "Computer Science",
      credits: 4,
      description: "Object oriented programming and data structures.",
    },
    {
      id: 6,
      code: "SDEV 105",
      name: "Programming with Python",
      subjectArea: "Software Development",
      credits: 3,
      description: "Core Python programming, functions, and file handling.",
    },
  ]);

  //what does this do? seems to accept information from the form being passed in
  //make this display the database courses instead

  function addCourse(newCourse) {
    setCourses([...courses, { ...newCourse, id: Date.now() }]);
  }
  function updateCourse(updatedCourse) {
    setCourses(
      courses.map((c) => (String(c.id) === String(updatedCourse.id) ? updatedCourse : c)),
    );
  }
  async function deleteCourse(id) {
    const courseID = id
    const response = await fetch("https://sdev-255-project.onrender.com/api/courses" + courseID,{
      method: "DELETE"
    })
    if(response.ok){
      alert("Deleted course.")
    }
    setCourses(courses.filter((c) => String(c.id) !== String(id)));
  }

  //unfinished attempt at getting database courses
  
  async function getAllCourses(){
    const response = await fetch("https://sdev-255-project.onrender.com/api/courses")
    const courses = await response.json()

    setCourses([courses])
  }
  return (
    <BrowserRouter>
      <nav className="navbar navbar-dark navy-nav mb-4">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/SDEV-255-Project/">
            Group 1 Course Portal
          </Link>
          <div className="d-flex gap-3">
            <Link className="nav-link text-white" to="/SDEV-255-Project/">
              Home
            </Link>
            <Link className="nav-link text-white" to="/SDEV-255-Project/courses">
              Courses
            </Link>
            <Link className="nav-link text-white" to="/SDEV-255-Project/add-course">
              Add Course
            </Link>
          </div>
        </div>
      </nav>

      <div className="container pb-5">
        <Routes>
          <Route path="/SDEV-255-Project/" element={<Home />} />
          <Route
            path="/SDEV-255-Project/courses"
            element={<Courses courses={courses} deleteCourse={deleteCourse} />}
          />
          <Route
            path="/SDEV-255-Project/courses/:id"
            element={
              <CourseDetails courses={courses} deleteCourse={deleteCourse} />
            }
          />
          <Route
            path="/SDEV-255-Project/add-course"
            element={<AddCourse addCourse={addCourse} />}
          />
          <Route
            path="/SDEV-255-Project/edit-course/:id"
            element={
              <EditCourse courses={courses} updateCourse={updateCourse} />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

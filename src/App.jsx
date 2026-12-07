import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import AddCourse from "./pages/AddCourse";
import EditCourse from "./pages/EditCourse";
import "./App.css";


function Home() {
  return (
    <main className="hero">
      <h1>Group 1 Project</h1>
      <p>Welcome to our index page</p>
    </main>
  );
}

function About() {
  return <h1>About Our Project</h1>;
}

function User(props){
  return <p className="username">Hello, {props.name}</p>
}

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

  function addCourse(newCourse) {
    setCourses([...courses, { ...newCourse, id: Date.now() }]);
  }
  function updateCourse(updated) {
    setCourses(
      courses.map((c) => (String(c.id) === String(updated.id) ? updated : c)),
    );
  }
  function deleteCourse(id) {
    setCourses(courses.filter((c) => String(c.id) !== String(id)));
  }
  return (
    <BrowserRouter>
      {/*Navigation Bar */}
      <nav className="navbar">
        <Link to="/SDEV-255-Project/">Home</Link>
        <Link to="/SDEV-255-Project/about">About</Link>
        <User name = "Group 1"></User>
      </nav>

      {/*Route Switcher swaps the content below the navbar */}
      <Routes>
        <Route path="/SDEV-255-Project/" element={<Home />} />
        <Route path="/SDEV-255-Project/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

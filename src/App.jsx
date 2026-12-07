import { useState } from 'react'

import './App.css'

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Courses from './Courses';
import CreateCourse from './CreateCourse';
import UpdateCourse from './UpdateCourse';


//function Home() {
  //return (
   // <main className="hero">
   //   <h1>Group 1 Project</h1>
   //   <p>Welcome to our index page</p>
  //  </main>
 // );
//}

//imported Courses module instead of Home

function About() {
  return <div>
    <h1>About Our Project</h1>
    <p>This is a project for SDEV 255</p>
  </div>
}

function User(props){
  return <p className="username">Hello, {props.name}</p>
}

function App() {
  return (
    <div className="App">
    <BrowserRouter>
      {/*Navigation Bar */}
      <nav className="navbar">
        <Link to="/SDEV-255-Project/">Home</Link>
        <Link to="/SDEV-255-Project/about">About</Link>
        <User name = "Group 1"></User>
      </nav>
      {/*Route Switcher swaps the content below the navbar */}
      <Routes>
        <Route path="/SDEV-255-Project/" element={<Courses />} />
        <Route path="/SDEV-255-Project/about" element={<About />} />
        <Route path="/SDEV-255-Project/create-course" element={<CreateCourse />} />
        <Route path="/SDEV-255-Project/update-course/:id" element={<UpdateCourse />} />
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;

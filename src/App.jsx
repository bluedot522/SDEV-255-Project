import { useState } from 'react'

import './App.css'

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";


function Home() {
  return (
    <main className="hero">
      <h1>Group 2 Project</h1>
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
  return (
    <BrowserRouter>
      {/*Navigation Bar */}
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <User name = "Group 2"></User>
      </nav>

      {/*Route Switcher swaps the content below the navbar */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

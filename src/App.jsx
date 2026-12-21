import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import AddCourse from "./pages/AddCourse";
import EditCourse from "./pages/EditCourse";
import Login from "./pages/Login";
import "./App.css";

const apiUrl = import.meta.env.VITE_API_URL || (import.meta.env.DEV
  ? "http://localhost:3000"
  : "https://sdev-255-project.onrender.com");

function App() {
  const [user, setUser] = useState(null);
  const isTeacher = user?.role === "teacher";
  const [courses, setCourses] = useState(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${apiUrl}/api/courses`, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error("Unable to load courses");
        return response.json();
      })
      .then(data => setCourses(data.map(normalizeCourse)))
      .catch(error => {
        if (error.name !== "AbortError") setLoadError(error.message);
      });
    return () => controller.abort();
  }, []);

  async function saveCourse(path, method, body) {
    if (!isTeacher) throw new Error("Teacher access required");
    const response = await fetch(`${apiUrl}/api/courses${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (response.status === 204) return;
    const data = await response.json();
    if (!response.ok) {
      if (response.status === 401) setUser(null);
      throw new Error(data.error || "Course request failed");
    }
    return normalizeCourse(data);
  }

  async function addCourse(newCourse) {
    const saved = await saveCourse("", "POST", newCourse);
    setCourses(current => [...current, saved]);
  }

  async function updateCourse(updatedCourse) {
    const { id, ...fields } = updatedCourse;
    const saved = await saveCourse(`/${id}`, "PUT", fields);
    setCourses(current => current.map(course => course.id === id ? saved : course));
  }

  async function deleteCourse(id) {
    await saveCourse(`/${id}`, "DELETE");
    setCourses(current => current.filter(course => course.id !== id));
  }

  const courseStatus = loadError ? <p role="alert" className="text-danger">{loadError}</p> : <p role="status">Loading courses…</p>;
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
            {isTeacher && (
              <Link className="nav-link text-white" to="/SDEV-255-Project/add-course">
                Add Course
              </Link>
            )}
            {user ? (
              <>
                <span className="navbar-text text-white">{user.role}</span>
                <button className="btn btn-outline-light" onClick={() => setUser(null)}>
                  Logout
                </button>
              </>
            ) : (
              <Link className="nav-link text-white" to="/SDEV-255-Project/login">
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>

      <div className="container pb-5">
        <Routes>
          <Route path="/SDEV-255-Project/" element={<Home isTeacher={isTeacher} />} />
          <Route
            path="/SDEV-255-Project/login"
            element={user ? (
              <Navigate to="/SDEV-255-Project/courses" replace />
            ) : (
              <Login onLogin={setUser} apiUrl={apiUrl} />
            )}
          />
          <Route
            path="/SDEV-255-Project/courses"
            element={courses === null ? courseStatus : <Courses courses={courses} deleteCourse={deleteCourse} isTeacher={isTeacher} />}
          />
          <Route
            path="/SDEV-255-Project/courses/:id"
            element={
              courses === null ? courseStatus : <CourseDetails courses={courses} deleteCourse={deleteCourse} isTeacher={isTeacher} />
            }
          />
          <Route
            path="/SDEV-255-Project/add-course"
            element={isTeacher ? (
              courses === null ? courseStatus : <AddCourse addCourse={addCourse} />
            ) : (
              <Navigate to="/SDEV-255-Project/courses" replace />
            )}
          />
          <Route
            path="/SDEV-255-Project/edit-course/:id"
            element={
              isTeacher ? (courses === null ? courseStatus : <EditCourse courses={courses} updateCourse={updateCourse} />) : (
                <Navigate to="/SDEV-255-Project/courses" replace />
              )
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

function normalizeCourse(course) {
  return { ...course, id: course._id, code: course.code ?? "" };
}

export default App;

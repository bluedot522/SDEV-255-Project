import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import AddCourse from "./pages/AddCourse";
import EditCourse from "./pages/EditCourse";
import Login from "./pages/Login";
import "./App.css";
function App() {
  const [token, setToken] = useState(() =>
    localStorage.getItem("coursePortalToken") || sessionStorage.getItem("coursePortalToken") || "",
  );
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("coursePortalUser") || sessionStorage.getItem("coursePortalUser");
    if (!storedUser) return null;
    try { return JSON.parse(storedUser); } catch { return null; }
  });
  const [courses, setCourses] = useState([]);

  function handleLogout() {
    setToken("");
    setUser(null);
    localStorage.removeItem("coursePortalToken");
    localStorage.removeItem("coursePortalUser");
    sessionStorage.removeItem("coursePortalToken");
    sessionStorage.removeItem("coursePortalUser");
  }

  function ProtectedRoute({ children }) {
    return token ? children : <Navigate to="/SDEV-255-Project/login" replace />;
  }

  //what does this do? seems to accept information from the form being passed in
  //make this display the database courses instead

  const API_BASE = import.meta.env.VITE_API_URL ||
    (window.location.hostname === "localhost"
      ? "http://localhost:3000/api"
      : "https://sdev-255-project.onrender.com/api");

  const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  });

  const normalizeCourse = (course) => ({ ...course, id: course.id || course._id });

  async function api(path, options = {}) {
    const response = await fetch(`${API_BASE}${path}`, options);
    const data = response.status === 204 ? null : await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
    return data;
  }

  useEffect(() => {
    api("/courses").then((data) => setCourses(data.map(normalizeCourse))).catch(console.error);
  }, []);

  async function addCourse(course) {
    const saved = normalizeCourse(await api("/courses", {
      method: "POST", headers: authHeaders(), body: JSON.stringify(course),
    }));
    setCourses((current) => [...current, saved]);
  }

  async function updateCourse(course) {
    const { id, ...fields } = course;
    const saved = normalizeCourse(await api(`/courses/${id}`, {
      method: "PUT", headers: authHeaders(), body: JSON.stringify(fields),
    }));
    setCourses((current) => current.map((item) => item.id === id ? saved : item));
  }

  async function deleteCourse(id) {
    await api(`/courses/${id}`, {
      method: "DELETE", headers: { Authorization: `Bearer ${token}` },
    });
    setCourses((current) => current.filter((course) => course.id !== id));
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
            {token ? (
              <button className="nav-link text-white border-0 bg-transparent" type="button" onClick={handleLogout}>
                Logout{user?.email ? ` (${user.email})` : ""}
              </button>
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
            element={<ProtectedRoute><AddCourse addCourse={addCourse} /></ProtectedRoute>}
          />
          <Route
            path="/SDEV-255-Project/edit-course/:id"
            element={
              <ProtectedRoute><EditCourse courses={courses} updateCourse={updateCourse} /></ProtectedRoute>
            }
          />
          <Route path="/SDEV-255-Project/login" element={<Login />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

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
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState(null);
  const [loadError, setLoadError] = useState("");
  const isTeacher = user?.role === "teacher";

  function handleLogout() {
    setToken("");
    setUser(null);
    localStorage.removeItem("coursePortalToken");
    localStorage.removeItem("coursePortalUser");
    sessionStorage.removeItem("coursePortalToken");
    sessionStorage.removeItem("coursePortalUser");
  }

  function handleLogin(data, remember) {
    handleLogout();
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem("coursePortalToken", data.token);
    storage.setItem("coursePortalUser", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  }

  //what does this do? seems to accept information from the form being passed in
  //make this display the database courses instead

  const API_BASE = (import.meta.env.VITE_API_URL ||
    (window.location.hostname === "localhost"
      ? "http://localhost:3000/api"
      : "https://sdev-255-project.onrender.com/api")).replace(/\/$/, "").replace(/(?:\/api)?$/, "/api");

  const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  });

  const normalizeCourse = (course) => ({ ...course, id: course.id || course._id, code: course.code ?? "" });

  async function api(path, options = {}) {
    const response = await fetch(`${API_BASE}${path}`, options);
    const data = response.status === 204 ? null : await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || data.error || `Request failed (${response.status})`);
    return data;
  }

  useEffect(() => {
    api("/courses").then((data) => setCourses(data.map(normalizeCourse))).catch(error => setLoadError(error.message));
  }, []);

  useEffect(() => {
    if (!token) return;
    let active = true;
    api("/auth/me", { headers: { Authorization: `Bearer ${token}` } })
      .then(data => { if (active) setUser(data.user); })
      .catch(() => { if (active) handleLogout(); });
    return () => { active = false; };
  }, [token]);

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
            {isTeacher && <Link className="nav-link text-white" to="/SDEV-255-Project/add-course">
              Add Course
            </Link>}
            {token ? (
              <button className="nav-link text-white border-0 bg-transparent" type="button" onClick={handleLogout}>
                Logout{user?.role ? ` (${user.role})` : ""}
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
          <Route path="/SDEV-255-Project/" element={<Home isTeacher={isTeacher} />} />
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
            element={token && !user ? <p role="status">Checking session…</p> : isTeacher ? (courses === null ? courseStatus : <AddCourse addCourse={addCourse} />) : <Navigate to="/SDEV-255-Project/courses" replace />}
          />
          <Route
            path="/SDEV-255-Project/edit-course/:id"
            element={
              token && !user ? <p role="status">Checking session…</p> : isTeacher ? (courses === null ? courseStatus : <EditCourse courses={courses} updateCourse={updateCourse} />) : <Navigate to="/SDEV-255-Project/courses" replace />
            }
          />
          <Route path="/SDEV-255-Project/login" element={user ? <Navigate to="/SDEV-255-Project/courses" replace /> : <Login apiBase={API_BASE} onLogin={handleLogin} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

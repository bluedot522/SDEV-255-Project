import {useParams, useNavigate, Link} from "react-router-dom";
import {useState} from "react";

function CourseDetails({ courses, deleteCourse, isTeacher }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const course = courses.find((c) => String(c.id) === String(id));
  if (!course) {
    return (
      <div>
        <p>Course not found.</p>
        <Link to="/SDEV-255-Project/courses" className="btn btn-navy">
          Back to Courses
        </Link>
      </div>
    );
  }

  async function handleDelete(courseID) {
    if (!window.confirm(`Delete ${course.name}?`)) return;
    setError("");
    setBusy(true);
    try {
      await deleteCourse(courseID);
      navigate("/SDEV-255-Project/courses");
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card course-card p-4">
      <small className="text-muted">{course.code || "Course code pending"}</small>
      <h2>{course.name}</h2>
      {error && <p role="alert" className="text-danger">{error}</p>}
      <p>
        <strong>Subject Area:</strong> {course.subjectArea}
      </p>
      <p>
        <strong>Credits:</strong> {course.credits}
      </p>
      <p>
        <strong>Description:</strong> {course.description}
      </p>

      <div className="d-flex gap-2 mt-3">
        <Link to="/SDEV-255-Project/courses" className="btn btn-outline-secondary">
          Back
        </Link>
        {isTeacher && (
          <>
            <Link to={`/SDEV-255-Project/edit-course/${course.id}`} className="btn btn-navy">
              Edit
            </Link>
            <button className="btn btn-outline-danger" disabled={busy} onClick={() => handleDelete(course.id)}>
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default CourseDetails;

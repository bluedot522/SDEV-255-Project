import {useParams, useNavigate, Link} from "react-router-dom";

function CourseDetails({ courses, deleteCourse }) {
  const { id } = useParams();
  const navigate = useNavigate();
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

  //untested and unfinished add course functionality that deletes an entry
  //must have handling for individual course id somehow

  async function handleDelete(courseID) {
    deleteCourse(course.id);
    navigate("/SDEV-255-Project/courses");
  }

  return (
    <div className="card course-card p-4">
      <small className="text-muted">{course.code}</small>
      <h2>{course.name}</h2>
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
        <Link to={`/SDEV-255-Project/edit-course/${course.id}`} className="btn btn-navy">
          Edit
        </Link>
        <button className="btn btn-outline-danger" onClick={handleDelete(course.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default CourseDetails;

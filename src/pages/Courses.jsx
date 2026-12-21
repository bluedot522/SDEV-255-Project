import {Link} from "react-router-dom";
function Courses({ courses, deleteCourse }) {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Available Courses</h2>
        <Link to="/SDEV-255-Project/add-course" className="btn btn-turquoise">
          + Add Course
        </Link>
      </div>

{/* course data is no longer mapped from a file to the course page. all courses draw from the mongodb database */}

      <div className="row g-3">
        {courses.map((course) => (
          <div className="col-md-4" key={course.id}>
            <div className="card course-card h-100">
              <div className="card-body d-flex flex-column">
                <small className="text-muted">
                  {course.code} &bull; {course.credits} Credits
                </small>
                <h5 className="card-title mt-1">{course.name}</h5>
                <p className="text-muted small mb-2">{course.subjectArea}</p>
                <p className="card-text flex-grow-1">{course.description}</p>

                <div className="d-flex gap-2 mt-2">
                  <Link
                    to={`/SDEV-255-Project/courses/${course.id}`}
                    className="btn btn-navy btn-sm"
                  >
                    View
                  </Link>
                  <Link
                    to={`/SDEV-255-Project/edit-course/${course.id}`}
                    className="btn btn-outline-secondary btn-sm"
                  >
                    Edit
                  </Link>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => deleteCourse(course.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;

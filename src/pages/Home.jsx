import {Link} from "react-router-dom";

function Home({ isTeacher }) {
  return (
    <div className="navy-box p-5 rounded">
      <h1 className="mb-3">Course Catalog</h1>
      <p className="mb-4">
        View available courses or add and manage classes for the semester.
      </p>
      <div className="d-flex gap-2">
        <Link to="/SDEV-255-Project/courses" className="btn btn-turquoise">
          View Courses
        </Link>
        {isTeacher && (
          <Link to="/SDEV-255-Project/add-course" className="btn btn-outline-light">
            Add a Course
          </Link>
        )}
      </div>
    </div>
  );
}

export default Home;

import React from 'react';
import courses from './courses.json'; // Import the course data from the JSON file
import { Link } from 'react-router-dom';

//create cards to display course data
//import the course data from the JSON file
function Courses() {
    const [coursesData, setCoursesData] = React.useState(courses);
    return (
        <div>
            <div className="hero">
                <h1>Courses</h1>
                <p>Here are the available courses:</p>
            </div>
            <div className="container">
                <Link to="/SDEV-255-Project/create-course" className="btn btn-add">Add Course</Link>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Course ID</th>
                            <th>Course Name</th>
                            <th>Description</th>
                            <th>Instructor</th>
                            <th>Credits</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {courses.map((course) => (
                            <tr key={course.number}>
                                <td>{course.number}</td>
                                <td>{course.name}</td>
                                <td>{course.description}</td>
                                <td>{course.instructor}</td>
                                <td>{course.credits}</td>
                                <td><Link to={`/SDEV-255-Project/update-course/${course.number}`} className="btn btn-edit">Update</Link><Link to={`/SDEV-255-Project/delete-course/${course.number}`} className="btn btn-delete">Delete</Link></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Courses;
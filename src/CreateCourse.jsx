import React from 'react';

function CreateCourse() {
    return (
        <div className="create-course-form">
            <form>
                <h2>Add Course</h2>
                <div className="form-group">
                    <label htmlFor="courseNumber">Course Number:</label>
                    <input type="text" id="courseNumber" name="courseNumber" required />
                </div>
                <div className="form-group">
                    <label htmlFor="courseName">Course Name:</label>
                    <input type="text" id="courseName" name="courseName" required />
                </div>
                <div className="form-group">
                    <label htmlFor="description">Description:</label>
                    <textarea id="description" name="description" required></textarea>
                </div>
                <div className="form-group">
                    <label htmlFor="instructor">Instructor:</label>
                    <input type="text" id="instructor" name="instructor" required />
                </div>
                <div className="form-group">
                    <label htmlFor="credits">Credits:</label>
                    <input type="number" id="credits" name="credits" max="5" min="1" required />
                </div>
                <button type="submit">Add Course</button>
            </form>
        </div>
    );
}

export default CreateCourse;
import {useState} from "react";
import {useNavigate, Link} from "react-router-dom";
function AddCourse({ addCourse }) {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [subjectArea, setSubjectArea] = useState("");
  const [credits, setCredits] = useState(3);
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  //create a post request to the server to add a new course to the database

  //async function addSong(){

function handleSubmit(e) {
    e.preventDefault();
    const newCourse = {
      code,
      name,
      subjectArea,
      credits: Number(credits),
      description,
    };
    addCourse(newCourse);
   navigate("/SDEV-255-Project/courses");
}

//untested and unfinished add course functionality that connects to the express server

  function addCourse(newCourse) {
    const response = fetch("https://sdev-255-project.onrender.com/api/courses",{
    method: "POST",
    headers: {"Content-Type" : "application/json"},
      body: JSON.stringify(newCourse)
  })
  if (response.ok){
    const results = response.json()
    alert("Course successfully added: " + results._id)
    }
    else{
      alert("Error. Cannot add course.")
      console.log(newCourse.code)
  }
  }

  return (
    <div className="card course-card p-4" style={{ maxWidth: "600px" }}>
      <h2 className="mb-3">Add Course</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Course Code</label>
          <input
            className="form-control"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Course Name</label>
          <input
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Subject Area</label>
          <input
            className="form-control"
            value={subjectArea}
            onChange={(e) => setSubjectArea(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Credits</label>
          <input
            type="number"
            className="form-control"
            min="1"
            max="6"
            value={credits}
            onChange={(e) => setCredits(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-turquoise">
            Create Course
          </button>
          <Link to="/courses" className="btn btn-outline-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

export default AddCourse;

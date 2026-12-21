import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

function EditCourse({ courses, updateCourse }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find((c) => String(c.id) === String(id));

  const [code, setCode] = useState(course ? course.code : "");
  const [name, setName] = useState(course ? course.name : "");
  const [subjectArea, setSubjectArea] = useState(
    course ? course.subjectArea : "",
  );
  const [credits, setCredits] = useState(course ? course.credits : 3);
  const [description, setDescription] = useState(
    course ? course.description : "",
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!course) {
    return (
      <Link to="/SDEV-255-Project/courses" className="btn btn-navy">
        Course not found — Back
      </Link>
    );
  }


  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const updatedCourse = {
      id: course.id,
      code,
      name,
      subjectArea,
      credits: Number(credits),
      description,
    };
    try {
      await updateCourse(updatedCourse);
      navigate("/SDEV-255-Project/courses");
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card course-card p-4" style={{ maxWidth: "600px" }}>
      <h2 className="mb-3">Edit Course</h2>
      {error && <p className="text-danger" role="alert">{error}</p>}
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
          <button type="submit" className="btn btn-navy" disabled={busy}>
            {busy ? "Saving…" : "Save Changes"}
          </button>
          <Link to="/SDEV-255-Project/courses" className="btn btn-outline-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

export default EditCourse;

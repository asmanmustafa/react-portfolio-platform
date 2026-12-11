import ProjectForm from "./ProjectForm.jsx";

function AddProjectSection({ onAddProject }) {
  return (
    <section
      id="add-project"
      className="section add-section"
      aria-labelledby="add-title"
    >
      <div className="container add-grid">
        <div className="section-copy">
          <p className="eyebrow">New entry</p>
          <h2 id="add-title">Add a project</h2>
          <p className="section-lede">
            Give the work a name and a short story. New projects appear at the
            top of the archive instantly.
          </p>

          <ul className="tip-list">
            <li>
              <span>01</span>
              Keep the title short and specific.
            </li>
            <li>
              <span>02</span>
              Lead with the problem, not the tech.
            </li>
            <li>
              <span>03</span>
              One or two sentences is plenty.
            </li>
          </ul>
        </div>

        <div className="panel form-panel">
          <ProjectForm onAddProject={onAddProject} />
        </div>
      </div>
    </section>
  );
}

export default AddProjectSection;

import ProjectForm from "./ProjectForm.jsx";

function AddProjectSection({ onAddProject }) {
  return (
    <section className="panel add-panel" aria-labelledby="add-project-heading">
      <div className="add-heading">
        <h2 id="add-project-heading">Add Project</h2>
        <p>Give your work a title and a short description to add it to the showcase.</p>
      </div>

      <ProjectForm
        idPrefix="add-project"
        onSubmit={onAddProject}
      />
    </section>
  );
}

export default AddProjectSection;

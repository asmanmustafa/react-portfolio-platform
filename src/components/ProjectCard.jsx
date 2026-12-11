import { TrashIcon, XIcon } from "./Icons.jsx";

function ProjectCard({ project, index, onDeleteProject }) {
  return (
    <article
      className="project-card"
      data-testid="project-card"
      style={{ animationDelay: `${index * 45}ms` }}
    >
      <div className="project-thumb" aria-hidden="true">
        <XIcon />
      </div>

      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>

      <button
        type="button"
        className="delete-button"
        onClick={() => onDeleteProject(project.id)}
        aria-label={`Remove ${project.title}`}
        title={`Remove ${project.title}`}
      >
        <TrashIcon />
      </button>
    </article>
  );
}

export default ProjectCard;

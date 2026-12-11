import { TrashIcon } from "./Icons.jsx";

function ProjectCard({ project, index, onDeleteProject }) {
  const accentNumber = (index % 3) + 1;

  return (
    <article
      className={`project-card accent-${accentNumber}`}
      data-testid="project-card"
      style={{ animationDelay: `${index * 55}ms` }}
    >
      <div className="card-top">
        <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="card-kind">Portfolio project</span>
      </div>

      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <div className="card-footer">
        <span className="card-meta">Case study</span>
        <button
          type="button"
          className="delete-button"
          onClick={() => onDeleteProject(project.id)}
          aria-label={`Remove ${project.title}`}
        >
          <TrashIcon />
          Remove
        </button>
      </div>
    </article>
  );
}

export default ProjectCard;

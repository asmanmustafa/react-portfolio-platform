import { useState } from "react";
import ProjectForm from "./ProjectForm.jsx";
import { PencilIcon, TrashIcon, XIcon } from "./Icons.jsx";

function ProjectCard({ project, index, onDeleteProject, onEditProject }) {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <article
        className="project-card project-card-editing"
        data-testid="project-card"
        style={{ animationDelay: `${index * 45}ms` }}
      >
        <ProjectForm
          idPrefix={`edit-${project.id}`}
          initialValues={{
            title: project.title,
            description: project.description,
          }}
          submitLabel="Save"
          note="Save your changes to update this project."
          resetOnSubmit={false}
          onSubmit={(updates) => {
            onEditProject(project.id, updates);
            setIsEditing(false);
          }}
          onCancel={() => setIsEditing(false)}
        />
      </article>
    );
  }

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

      <div className="project-actions">
        <button
          type="button"
          className="edit-button"
          onClick={() => setIsEditing(true)}
          aria-label={`Edit ${project.title}`}
          title={`Edit ${project.title}`}
        >
          <PencilIcon />
        </button>

        <button
          type="button"
          className="delete-button"
          onClick={() => onDeleteProject(project.id)}
          aria-label={`Remove ${project.title}`}
          title={`Remove ${project.title}`}
        >
          <TrashIcon />
        </button>
      </div>
    </article>
  );
}

export default ProjectCard;

import ProjectCard from "./ProjectCard.jsx";

function ProjectList({ projects, onDeleteProject, onEditProject }) {
  return (
    <ul className="project-list" data-testid="project-list">
      {projects.map((project, index) => (
        <li className="project-list-item" key={project.id}>
          <ProjectCard
            project={project}
            index={index}
            onDeleteProject={onDeleteProject}
            onEditProject={onEditProject}
          />
        </li>
      ))}
    </ul>
  );
}

export default ProjectList;

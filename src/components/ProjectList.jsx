import ProjectCard from "./ProjectCard.jsx";

function ProjectList({ projects, onDeleteProject }) {
  return (
    <div className="project-grid" data-testid="project-grid">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={index}
          onDeleteProject={onDeleteProject}
        />
      ))}
    </div>
  );
}

export default ProjectList;

export default function ProjectCard({ title, description, tech, link }) {
    return (
      <div className="project-card">
        <h3>{title}</h3>
        <p>{description}</p>
        <p><strong>Tech:</strong> {tech.join(", ")}</p>
        <a href={link} target="_blank" rel="noreferrer" className="btn">
          View Project
        </a>
      </div>
    );
  }  
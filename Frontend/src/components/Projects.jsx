import { useEffect, useState } from "react";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { getProjects } from "../services/api";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const ref = useScrollReveal();

  useEffect(() => {
    getProjects()
      .then((response) => setProjects(response.data))
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section" id="projects" ref={ref}>
      <div className="section-heading"><span>03</span><h2>Featured Projects</h2><div /></div>
      {loading ? <p className="status-text">Memuat project...</p> : (
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-image">
                <img src={project.thumbnail} alt={`Tampilan ${project.title}`} loading="lazy" />
                <span className="project-number">0{project.id}</span>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">{project.tech.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="project-links">
                  <a href={project.demoUrl} target="_blank" rel="noreferrer"><FiExternalLink /> Live Demo</a>
                  <a href={project.githubUrl} target="_blank" rel="noreferrer"><FiGithub /> Source Code</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { Project } from "../lib/projects";

const categoryLabels = {
  web: "Web",
  community: "Community",
  systems: "Systems",
} as const;

export default function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <article className="glass-card project-card">
      <div className="window-bar">
        <span className="traffic-lights" aria-hidden="true"><i /><i /><i /></span>
        <time>{project.date}</time>
      </div>
      <Link className="project-art-link" href={`/projects/${project.id}`} aria-label={`View case study: ${project.title}`}>
        <div className="project-art">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            unoptimized={project.image.endsWith(".svg")}
            priority={priority}
            sizes="(max-width: 620px) calc(100vw - 56px), (max-width: 900px) 68vw, (max-width: 1200px) 46vw, 540px"
          />
          <span className={`project-category category-${project.category}`}>{categoryLabels[project.category]}</span>
        </div>
      </Link>
      <div className="project-copy">
        <div className="project-preview-meta"><span>{project.preview}</span><span>{project.status}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="metric-row">{project.metrics.map((metric) => <span key={metric}>{metric}</span>)}</div>
      </div>
      <footer className="project-actions">
        <Link className="button button-primary small-button" href={`/projects/${project.id}`}>Case study</Link>
        {project.url && <a className="button button-subtle small-button" href={project.url} target="_blank" rel="noreferrer">Visit site</a>}
      </footer>
    </article>
  );
}

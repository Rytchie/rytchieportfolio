import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectNavigation from "../../../components/project-navigation";
import { getProject, getProjects } from "../../../lib/projects";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map(({ id }) => ({ slug: id }));
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  return project
    ? { title: `${project.title} — Richard Gichuki Macharia`, description: project.description }
    : { title: "Project not found — Richard Gichuki Macharia" };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();
  const projects = await getProjects();

  return (
    <div className="projects-page">
      <ProjectNavigation searchScope="project" />
      <main className="page-content project-detail">
        <Link className="back-link" href="/projects">← All projects</Link>
        <header className="detail-heading">
          <span className="eyebrow">{project.category} · {project.date}</span>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
        </header>
        <div className="detail-art">
          <Image src={project.image} alt={project.imageAlt} fill unoptimized={project.image.endsWith(".svg")} priority sizes="(max-width: 900px) calc(100vw - 40px), 1120px" />
        </div>
        <section className="detail-content">
          <div>
            <span className="eyebrow">OVERVIEW</span>
            <h2>About this project</h2>
            <p>{project.detail}</p>
          </div>
          <aside className="glass-card detail-facts">
            <span className="eyebrow">PROJECT SNAPSHOT</span>
            <p><strong>Focus</strong><span>{project.preview}</span></p>
            <p><strong>Status</strong><span>{project.status}</span></p>
            <div className="metric-row">{project.metrics.map((metric) => <span key={metric}>{metric}</span>)}</div>
            {project.url && <a className="button button-primary" href={project.url} target="_blank" rel="noreferrer">Visit live project <span aria-hidden="true">↗</span></a>}
          </aside>
        </section>
        <nav className="detail-pagination" aria-label="Project navigation">
          {projects.filter((item) => item.id !== project.id).map((item) => (
            <Link key={item.id} href={`/projects/${item.id}`}>{item.title} <span aria-hidden="true">→</span></Link>
          ))}
        </nav>
      </main>
    </div>
  );
}

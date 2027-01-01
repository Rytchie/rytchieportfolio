import type { Metadata } from "next";
import Link from "next/link";
import ProjectCard from "../../components/project-card";
import ProjectNavigation from "../../components/project-navigation";
import { getProjects, projectCategories } from "../../lib/projects";

export const metadata: Metadata = {
  title: "Projects — Richard Gichuki Macharia",
  description: "Explore web, community, and systems projects by Richard Gichuki Macharia.",
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string | string[] }>;
}) {
  const params = searchParams ? await searchParams : undefined;
  const category = params?.category;
  const requestedCategory = typeof category === "string" ? category : "all";
  const selectedCategory = projectCategories.find((item) => item.id === requestedCategory)?.id ?? "all";
  const projects = await getProjects();
  const visibleProjects = selectedCategory === "all"
    ? projects
    : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="projects-page">
      <ProjectNavigation searchScope="project" />
      <main className="page-content projects-archive">
        <header className="archive-heading">
          <span className="eyebrow">PROJECT ARCHIVE</span>
          <h1>Projects, experiments &amp; systems work.</h1>
          <p>A closer look at the web experiences, community initiatives, and Linux systems I’ve worked on.</p>
        </header>
        <nav className="project-filters" aria-label="Filter projects">
          {projectCategories.map((item) => (
            <Link
              key={item.id}
              href={item.id === "all" ? "/projects" : `/projects?category=${item.id}`}
              className={selectedCategory === item.id ? "selected" : ""}
              aria-current={selectedCategory === item.id ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="projects-grid">
          {visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} priority={index === 0} />)}
        </div>
        {visibleProjects.length === 0 && <p className="archive-empty">No projects in this category yet.</p>}
        <div className="archive-return"><Link className="button button-subtle" href="/#projects">Return to portfolio</Link></div>
      </main>
    </div>
  );
}

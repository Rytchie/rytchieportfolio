import seedProjects from "./project-seed.json";
import { sanityClient } from "./sanity";

export type ProjectCategory = "web" | "community" | "systems";

export type Project = {
  id: string;
  title: string;
  date: string;
  preview: string;
  status: string;
  description: string;
  metrics: string[];
  detail: string;
  category: ProjectCategory;
  image: string;
  imageAlt: string;
  featured: boolean;
  url?: string;
};

export const projectCategories: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "web", label: "Web" },
  { id: "community", label: "Community" },
  { id: "systems", label: "Systems" },
];

function isProjectCategory(value: string): value is ProjectCategory {
  return value === "web" || value === "community" || value === "systems";
}

const fallbackProjects: Project[] = seedProjects.map((project) => {
  if (!isProjectCategory(project.category)) {
    throw new Error(`Unknown project category in fallback data: ${project.category}`);
  }
  return { ...project, category: project.category };
});

const projectFields = `{
  "id": slug.current,
  title,
  date,
  preview,
  status,
  description,
  "metrics": coalesce(metrics, []),
  detail,
  category,
  "image": mainImage.asset->url,
  "imageAlt": coalesce(imageAlt, title),
  featured,
  url
}`;

export async function getProjects(): Promise<Project[]> {
  if (!sanityClient) return fallbackProjects;
  return sanityClient.fetch<Project[]>(
    `*[_type == "project"] | order(sortOrder asc, _createdAt asc) ${projectFields}`,
    {},
    { next: { revalidate: 60 } },
  );
}

export async function getProject(id: string): Promise<Project | undefined> {
  if (!sanityClient) return fallbackProjects.find((project) => project.id === id);
  const project = await sanityClient.fetch<Project | null>(
    `*[_type == "project" && slug.current == $id][0] ${projectFields}`,
    { id },
    { next: { revalidate: 60 } },
  );
  return project ?? undefined;
}

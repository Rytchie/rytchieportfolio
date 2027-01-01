import { getBlogPosts } from "../../../lib/blog";
import { getProjects } from "../../../lib/projects";

export const revalidate = 60;

export async function GET() {
  const [projects, posts] = await Promise.all([getProjects(), getBlogPosts()]);

  const entries = [
    ...projects.map((project) => ({
      id: `project-${project.id}`,
      slug: project.id,
      type: "project" as const,
      title: project.title,
      description: project.preview || project.description,
      category: project.category,
      tags: project.metrics,
      image: project.image,
      imageAlt: project.imageAlt,
    })),
    ...posts.map((post) => ({
      id: `article-${post.id}`,
      slug: post.id,
      type: "article" as const,
      title: post.title,
      description: post.excerpt,
      category: post.category,
      tags: post.tags,
      publishedAt: post.publishedAt,
      image: post.coverImage,
      imageAlt: post.coverImageAlt,
    })),
  ];

  return Response.json(
    { entries },
    { headers: { "Cache-Control": "public, max-age=60, s-maxage=60, stale-while-revalidate=300" } },
  );
}

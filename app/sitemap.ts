import type { MetadataRoute } from "next";
import { getBlogSlugs } from "../lib/blog";
import { getProjects } from "../lib/projects";
import { siteUrl } from "../lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([getProjects(), getBlogSlugs()]);

  return [
    { url: siteUrl.toString(), changeFrequency: "weekly", priority: 1 },
    { url: new URL("/projects", siteUrl).toString(), changeFrequency: "weekly", priority: 0.8 },
    { url: new URL("/blog", siteUrl).toString(), changeFrequency: "weekly", priority: 0.8 },
    ...projects.map(({ id }) => ({
      url: new URL(`/projects/${encodeURIComponent(id)}`, siteUrl).toString(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map(({ slug }) => ({
      url: new URL(`/blog/${encodeURIComponent(slug)}`, siteUrl).toString(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

import { createReadStream } from "node:fs";
import { basename, resolve } from "node:path";
import { createClient } from "next-sanity";
import seedProjects from "../lib/project-seed.json" with { type: "json" };

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local before importing projects.");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-01-01",
  useCdn: false,
  token,
});

for (const [sortOrder, project] of seedProjects.entries()) {
  const documentId = `project-${project.id}`;
  const exists = await client.fetch("*[_id == $id][0]._id", { id: documentId });
  if (exists) {
    console.log(`Skipped existing project: ${project.title}`);
    continue;
  }

  const imagePath = resolve("public", project.image.slice(1));
  const asset = await client.assets.upload("image", createReadStream(imagePath), {
    filename: basename(imagePath),
  });

  await client.create({
    _id: documentId,
    _type: "project",
    title: project.title,
    slug: { _type: "slug", current: project.id },
    date: project.date,
    preview: project.preview,
    status: project.status,
    description: project.description,
    detail: project.detail,
    category: project.category,
    mainImage: { _type: "image", asset: { _type: "reference", _ref: asset._id } },
    imageAlt: project.imageAlt,
    metrics: project.metrics,
    featured: project.featured,
    url: project.url,
    sortOrder,
  });

  console.log(`Imported project: ${project.title}`);
}

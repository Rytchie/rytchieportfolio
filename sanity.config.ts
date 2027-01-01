"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { projectSchema } from "./sanity/schemas/project";
import { blogCodeBlock, blogPostSchema } from "./sanity/schemas/blog-post";

export default defineConfig({
  name: "portfolio",
  title: "Richard's Portfolio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "not-configured",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  basePath: "/studio",
  plugins: [structureTool()],
  schema: { types: [projectSchema, blogPostSchema, blogCodeBlock] },
});

import { defineField, defineType } from "sanity";

export const projectSchema = defineType({
  name: "project",
  title: "Project",
  type: "document",
  orderings: [
    {
      title: "Portfolio order",
      name: "sortOrderAsc",
      by: [{ field: "sortOrder", direction: "asc" }, { field: "_createdAt", direction: "asc" }],
    },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Project name",
      type: "string",
      validation: (rule) => rule.required().max(100),
    }),
    defineField({
      name: "slug",
      title: "URL slug",
      type: "slug",
      options: { source: "title", maxLength: 80 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      title: "Date or time period",
      type: "string",
      description: 'For example, "Jan 2025 – Mar 2025" or "Ongoing".',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "preview", title: "Short label", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "status", title: "Status label", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "description",
      title: "Card description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(300),
    }),
    defineField({
      name: "detail",
      title: "Case-study overview",
      type: "text",
      rows: 6,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Web", value: "web" },
          { title: "Community", value: "community" },
          { title: "Systems", value: "systems" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "mainImage",
      title: "Project image",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imageAlt",
      title: "Image description",
      type: "string",
      description: "Describe the image for visitors using screen readers.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "metrics",
      title: "Highlights",
      type: "array",
      of: [{ type: "string" }],
      validation: (rule) => rule.required().min(1).max(5),
    }),
    defineField({
      name: "featured",
      title: "Show on homepage",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "url", title: "Live project URL", type: "url" }),
    defineField({
      name: "sortOrder",
      title: "Display order",
      type: "number",
      initialValue: 4,
      validation: (rule) => rule.integer().min(0),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "mainImage" },
  },
});

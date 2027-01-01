import type { ArbitraryTypedObject, PortableTextBlock } from "@portabletext/types";
import { sanityClient } from "./sanity";

export type BlogCodeBlock = ArbitraryTypedObject & {
  _type: "blogCodeBlock";
  _key?: string;
  title?: string;
  language?: string;
  code?: string;
};

export type BlogImageBlock = ArbitraryTypedObject & {
  _type: "image";
  _key?: string;
  alt?: string;
  asset?: { url?: string };
};

export type BlogBodyBlock = PortableTextBlock | BlogCodeBlock | BlogImageBlock;

export type BlogPostSummary = {
  id: string;
  title: string;
  excerpt: string;
  coverImage: string;
  coverImageAlt: string;
  publishedAt: string;
  category: string;
  tags: string[];
};

export type BlogPost = BlogPostSummary & {
  body: BlogBodyBlock[];
};

function isBlogCodeBlock(block: BlogBodyBlock): block is BlogCodeBlock {
  return block._type === "blogCodeBlock";
}

const summaryFields = `{
  "id": slug.current,
  title,
  excerpt,
  "coverImage": coverImage.asset->url,
  "coverImageAlt": coalesce(coverImageAlt, title),
  publishedAt,
  category,
  "tags": coalesce(tags, [])
}`;

const bodyProjection = `{
  ...,
  _type == "image" => {
    ...,
    "asset": asset->{url}
  }
}`;

export async function getBlogPosts(): Promise<BlogPostSummary[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch<BlogPostSummary[]>(
    `*[_type == "blogPost" && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc) ${summaryFields}`,
    {},
    { next: { revalidate: 60 } },
  );
}

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  if (!sanityClient) return undefined;
  const post = await sanityClient.fetch<BlogPost | null>(
    `*[_type == "blogPost" && slug.current == $slug && defined(publishedAt) && publishedAt <= now()][0] {
      ...,
      "id": slug.current,
      "coverImage": coverImage.asset->url,
      "coverImageAlt": coalesce(coverImageAlt, title),
      "tags": coalesce(tags, []),
      "body": coalesce(body[]${bodyProjection}, [])
    }`,
    { slug },
    { next: { revalidate: 60 } },
  );
  return post ?? undefined;
}

export async function getBlogSlugs(): Promise<{ slug: string }[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch<{ slug: string }[]>(
    `*[_type == "blogPost" && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc) {"slug": slug.current}`,
    {},
    { next: { revalidate: 60 } },
  );
}

export function formatBlogDate(date: string): string {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));
}

export function getReadingTime(body: BlogBodyBlock[]): number {
  const text = body.map((block) => {
    if (isBlogCodeBlock(block)) return block.code ?? "";
    if (block._type !== "block") return "";
    return block.children
      .map((child) => "text" in child && typeof child.text === "string" ? child.text : "")
      .join(" ");
  }).join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function getBlogHeadings(body: BlogBodyBlock[]) {
  return body.flatMap((block) => {
    if (block._type !== "block" || (block.style !== "h2" && block.style !== "h3")) return [];
    const text = getBlockText(block).trim();
    if (!text) return [];
    return [{
      id: headingId(text, block._key),
      text,
      level: block.style === "h2" ? 2 : 3,
    } as const];
  });
}

export function getBlockText(block: PortableTextBlock): string {
  return block.children
    .map((child) => "text" in child && typeof child.text === "string" ? child.text : "")
    .join("");
}

export function headingId(text: string, key?: string): string {
  const id = (key || text)
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `section-${id || "heading"}`;
}

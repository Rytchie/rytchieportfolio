import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrandAvatar from "../../../components/brand-avatar";
import BlogContent from "../../../components/blog-content";
import ProjectNavigation from "../../../components/project-navigation";
import { formatBlogDate, getBlogHeadings, getBlogPost, getBlogSlugs, getReadingTime } from "../../../lib/blog";

export async function generateStaticParams() {
  const posts = await getBlogSlugs();
  return posts.map(({ slug }) => ({ slug }));
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return { title: "Article not found — Richard Gichuki Macharia" };
  return {
    title: `${post.title} — Richard Gichuki Macharia`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      ...(post.coverImage ? { images: [{ url: post.coverImage, alt: post.coverImageAlt }] } : {}),
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  const headings = getBlogHeadings(post.body);
  const readingTime = getReadingTime(post.body);

  return (
    <div className="projects-page">
      <ProjectNavigation searchScope="article" />
      <main className="page-content blog-article">
        <Link className="back-link" href="/blog">← All articles</Link>
        <header className="blog-article-heading">
          <div className="blog-meta">
            <span>{post.category}</span>
            <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
            <span>{readingTime} min read</span>
          </div>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="blog-byline"><BrandAvatar /><span>Richard Gichuki Macharia</span></div>
        </header>

        {post.coverImage && (
          <figure className="blog-cover">
            <Image src={post.coverImage} alt={post.coverImageAlt} fill priority sizes="(max-width: 900px) calc(100vw - 40px), 1120px" />
          </figure>
        )}

        <div className={`blog-layout ${headings.length > 0 ? "has-toc" : ""}`}>
          <BlogContent body={post.body} />
          {headings.length > 0 && (
            <aside className="blog-toc">
              <span className="eyebrow">IN THIS ARTICLE</span>
              <nav aria-label="Table of contents">
                {headings.map((heading) => (
                  <a className={heading.level === 3 ? "nested" : ""} href={`#${heading.id}`} key={heading.id}>
                    {heading.text}
                  </a>
                ))}
              </nav>
            </aside>
          )}
        </div>

        {post.tags.length > 0 && (
          <div className="blog-tags blog-article-tags" aria-label="Tags">
            {post.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        )}
        <div className="blog-article-return">
          <Link className="button button-subtle" href="/blog">More articles</Link>
          <Link className="button button-primary" href="/#projects">Explore projects</Link>
        </div>
      </main>
    </div>
  );
}

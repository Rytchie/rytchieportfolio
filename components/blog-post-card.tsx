import Image from "next/image";
import Link from "next/link";
import type { BlogPostSummary } from "../lib/blog";
import { formatBlogDate } from "../lib/blog";

export default function BlogPostCard({
  post,
  priority = false,
}: {
  post: BlogPostSummary;
  priority?: boolean;
}) {
  return (
    <article className="glass-card blog-card">
      <Link className="blog-card-art" href={`/blog/${post.id}`} aria-label={`Read ${post.title}`}>
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.coverImageAlt}
            fill
            priority={priority}
            sizes="(max-width: 620px) calc(100vw - 52px), (max-width: 900px) 680px, 520px"
          />
        ) : (
          <span className="blog-card-placeholder" aria-hidden="true" />
        )}
      </Link>
      <div className="blog-card-copy">
        <div className="blog-meta">
          <span>{post.category}</span>
          <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
        </div>
        <h2><Link href={`/blog/${post.id}`}>{post.title}</Link></h2>
        <p>{post.excerpt}</p>
        {post.tags.length > 0 && (
          <div className="blog-tags" aria-label="Tags">
            {post.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        )}
        <Link className="blog-read-link" href={`/blog/${post.id}`}>
          Read article <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

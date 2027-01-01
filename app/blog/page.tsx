import type { Metadata } from "next";
import BlogPostCard from "../../components/blog-post-card";
import ProjectNavigation from "../../components/project-navigation";
import { getBlogPosts } from "../../lib/blog";

export const metadata: Metadata = {
  title: "Blog — Richard Gichuki Macharia",
  description: "Practical notes and tutorials on Linux, Docker, DevOps, and technology by Richard Gichuki Macharia.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="projects-page">
      <ProjectNavigation searchScope="article" />
      <main className="page-content blog-archive">
        <header className="archive-heading">
          <span className="eyebrow">NOTES &amp; GUIDES</span>
          <h1>Practical notes from the terminal.</h1>
          <p>Linux, Docker, DevOps, and technology—what I learn, explained step by step.</p>
        </header>
        {posts.length > 0 ? (
          <div className="blog-grid">
            {posts.map((post, index) => <BlogPostCard key={post.id} post={post} priority={index === 0} />)}
          </div>
        ) : (
          <p className="archive-empty">No articles published yet. New notes and guides will appear here.</p>
        )}
      </main>
    </div>
  );
}

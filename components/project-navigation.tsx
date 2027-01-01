import Link from "next/link";
import BrandMark from "./brand-mark";
import FloatingDock from "./floating-dock";
import type { SearchScope } from "../lib/search-types";

function BulbIcon({ lit }: { lit: boolean }) {
  return (
    <svg aria-hidden="true" className="material-symbols-outlined" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18h6M10 22h4M8.2 14.5A6 6 0 1 1 15.8 14.5c-.9.8-1.3 1.5-1.5 2.5h-4.6c-.2-1-.6-1.7-1.5-2.5Z" />
      {!lit && <path d="m4 4 16 16" />}
    </svg>
  );
}

function ThemeIcon() {
  return <span className="theme-icon" aria-hidden="true"><BulbIcon lit={false} /><BulbIcon lit /></span>;
}

export default function ProjectNavigation({ searchScope }: { searchScope: SearchScope }) {
  return (
    <header className="topbar-wrap">
      <nav className="topbar liquid-glass" aria-label="Primary navigation">
        <Link className="brand" href="/" aria-label="Richard Macharia — home"><BrandMark /><span className="brand-name">Richard Macharia</span></Link>
        <div className="desktop-nav">
          <Link href="/#about">About</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <div className="topbar-actions">
          <Link className="button button-subtle small-button mobile-blog-link" href="/blog">Blog</Link>
          <button type="button" className="icon-button theme-toggle" aria-label="Toggle light or dark theme" data-action="toggle-theme"><ThemeIcon /></button>
        </div>
      </nav>
      <FloatingDock searchScope={searchScope} />
    </header>
  );
}

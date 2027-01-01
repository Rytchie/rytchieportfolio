import type { ReactNode } from "react";
import Link from "next/link";
import PortfolioSearch from "./portfolio-search";
import type { SearchScope } from "../lib/search-types";

type DockIconName = "home" | "article" | "projects" | "skills" | "contact";

function DockIcon({ name }: { name: DockIconName }) {
  const paths: Record<DockIconName, ReactNode> = {
    home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z" />,
    article: <><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7m-7 4h7" /></>,
    projects: <><path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="m10 11-2 2 2 2m4-4 2 2-2 2" /></>,
    skills: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
    contact: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  };

  return (
    <svg aria-hidden="true" className="material-symbols-outlined" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

function ThemeIcon() {
  return (
    <span className="theme-icon" aria-hidden="true">
      <svg className="material-symbols-outlined" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M9 18h6m-5 4h4m-5.3-7.5A7 7 0 0 1 8 4.8m8 1.4a7 7 0 0 1-.7 8.3c-.8.8-1.3 1.8-1.3 2.5h-4c0-.7-.5-1.7-1.3-2.5M4 4l16 16" />
      </svg>
      <svg className="material-symbols-outlined" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M9 18h6m-5 4h4m-5.3-7.5A7 7 0 1 1 15.3 14.5c-.8.8-1.3 1.8-1.3 2.5h-4c0-.7-.5-1.7-1.3-2.5Z" />
        <path d="M12 2v1.5m8 6.5h-1.5M5.5 10H4m13.7-5.7-1.1 1.1M7.4 15.6l-1.1 1.1" />
      </svg>
    </span>
  );
}

export default function FloatingDock({ searchScope }: { searchScope: SearchScope }) {
  return (
    <nav className="floating-dock liquid-glass" aria-label="Quick navigation">
      <Link href="/#hero" aria-label="Home"><DockIcon name="home" /><span className="dock-tooltip">Home</span></Link>
      <PortfolioSearch scope={searchScope} placement="dock" />
      <Link href="/blog" aria-label="Blog"><DockIcon name="article" /><span className="dock-tooltip">Blog</span></Link>
      <Link href="/projects" aria-label="All projects"><DockIcon name="projects" /><span className="dock-tooltip">All Projects</span></Link>
      <Link href="/#skills" aria-label="Education and skills"><DockIcon name="skills" /><span className="dock-tooltip">Skills</span></Link>
      <Link href="/#contact" aria-label="Contact"><DockIcon name="contact" /><span className="dock-tooltip">Contact</span></Link>
      <button type="button" aria-label="Toggle theme" data-action="toggle-theme"><ThemeIcon /><span className="dock-tooltip">Theme</span></button>
    </nav>
  );
}

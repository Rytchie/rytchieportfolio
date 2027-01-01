import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import ProjectCard from "../components/project-card";
import RevealController from "../components/reveal-controller";
import BrandMark from "../components/brand-mark";
import FloatingDock from "../components/floating-dock";
import MenuTrigger, { MenuCloseButton } from "../components/menu-trigger";
import { getProjects } from "../lib/projects";

const sections = [
  ["hero", "Home"],
  ["about", "About & AI Work"],
  ["experience", "Experience & Community"],
  ["projects", "Projects & Lab"],
  ["skills", "Education & Certs"],
  ["contact", "Contact"],
] as const;

const experiences = [
  {
    title: "AI Evaluator & AI Training Contributor",
    org: "Independent / Remote Contract Work",
    date: "Present · Remote",
    description:
      "LLM output evaluation, side-by-side ranking, prompt refinement, hallucination fact-checking, and technical Python, Linux, and web code review under strict quality and confidentiality standards.",
    current: true,
  },
  {
    title: "Digital Literacy Instructor (Volunteer)",
    org: "American Space, Kenya National Library Services",
    date: "Feb 2024 – Jan 2026 · Nakuru, Kenya",
    description:
      "Guided learners in CV creation, online job and education applications, and foundational computer skills.",
  },
  {
    title: "Digital Literacy Instructor",
    org: "Edkam Computers",
    date: "Apr 2023 – May 2025 · Nakuru, Kenya",
    description:
      "Built and delivered hands-on digital literacy courses for 200+ adult learners, ran internet safety and digital communication workshops, and partnered with community organizations on outreach that grew enrollment by 30%.",
  },
  {
    title: "Digital Literacy Instructor & Technology Advocate",
    org: "KNLS, American Spaces",
    date: "Jan 2025 – Mar 2025 · Nakuru, Kenya",
    description:
      "Tailored technology instruction in workshops and 1-on-1 sessions, boosted online safety awareness, and co-hosted community events reaching 200+ attendees.",
  },
];

const skills = [
  ["SYSTEMS & DEVOPS", "Linux", "Ubuntu", "System Administration", "Operating Systems", "Computer Networks", "Troubleshooting"],
  ["ENGINEERING & WEB", "Python", "Software Development", "Data Structures", "Algorithms", "Web Development", "Responsive Web Design", "CMS"],
  ["AI & QUALITY", "AI Evaluation", "Response Rating & Ranking", "Prompt Writing", "Fact-Checking", "Quality Assurance", "Content Evaluation"],
  ["TRAINING & OUTREACH", "Digital Literacy Training", "Instructor Skills", "Social Media"],
];

const iconShapes: Record<string, ReactNode> = {
  verified: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
  groups: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19v-1.5a5.5 5.5 0 0 1 11 0V19zM16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 4.8V19h-3" /></>,
  lightbulb_off: <><path d="M9 18h6m-5 4h4m-5.3-7.5A7 7 0 0 1 8 4.8m8 1.4a7 7 0 0 1-.7 8.3c-.8.8-1.3 1.8-1.3 2.5h-4c0-.7-.5-1.7-1.3-2.5M4 4l16 16" /></>,
  lightbulb_on: <><path d="M9 18h6m-5 4h4m-5.3-7.5A7 7 0 1 1 15.3 14.5c-.8.8-1.3 1.8-1.3 2.5h-4c0-.7-.5-1.7-1.3-2.5Z" /><path d="M12 2v1.5m8 6.5h-1.5M5.5 10H4m13.7-5.7-1.1 1.1M7.4 15.6l-1.1 1.1" /></>,
  dark_mode: <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  arrow_downward: <path d="M12 4v15m-6-6 6 6 6-6" />,
  apps: <><rect x="4" y="4" width="4" height="4" rx="1" /><rect x="10" y="4" width="4" height="4" rx="1" /><rect x="16" y="4" width="4" height="4" rx="1" /><rect x="4" y="10" width="4" height="4" rx="1" /><rect x="10" y="10" width="4" height="4" rx="1" /><rect x="16" y="10" width="4" height="4" rx="1" /><rect x="4" y="16" width="4" height="4" rx="1" /><rect x="10" y="16" width="4" height="4" rx="1" /><rect x="16" y="16" width="4" height="4" rx="1" /></>,
  description: <><path d="M7 3h7l4 4v14H7zM14 3v5h5M10 13h5m-5 4h5" /></>,
  work: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-13 5h18m-11-1v2h4v-2" /></>,
  alternate_email: <><circle cx="12" cy="12" r="9" /><path d="M16 12v2a2 2 0 0 0 4 0v-2a8 8 0 1 0-3 6.2M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" /></>,
  psychology: <><path d="M9 18h6m-5 3h4m-5-6a6 6 0 1 1 6 0c-.8.6-1 1.2-1 2h-4c0-.8-.2-1.4-1-2Z" /><path d="M12 2v2m-8 8H2m20 0h-2M5.6 5.6 7 7m10 10 1.4 1.4m0-12.8L17 7M7 17l-1.4 1.4" /></>,
  check_circle: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
  shield: <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  content_copy: <><rect x="8" y="8" width="12" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2" /></>,
  call: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.2 10a16 16 0 0 0 6 6l1.6-1.8a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 2.5 1.8Z" />,
  location_on: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
  home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z" />,
  work_history: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-13 5h18m-11-1v2h4v-2" /><circle cx="18" cy="17" r="3" /><path d="M18 15.5V17l1 1" /></>,
  folder_code: <><path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="m10 11-2 2 2 2m4-4 2 2-2 2" /></>,
  article: <><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7m-7 4h7" /></>,
  contrast: <><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 0 0 18z" /></>,
  close: <path d="m18 6-12 12M6 6l12 12" />,
  arrow_forward: <path d="M4 12h15m-6-6 6 6-6 6" />,
  download: <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m4-5 5 5 5-5m-5 5V3" />,
};

function Icon({ children }: { children: string }) {
  return <svg aria-hidden="true" className="material-symbols-outlined" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{iconShapes[children] ?? iconShapes.arrow_forward}</svg>;
}

function ThemeIcon() {
  return <span className="theme-icon" aria-hidden="true"><Icon>lightbulb_off</Icon><Icon>lightbulb_on</Icon></span>;
}

function SectionHeading({ number, label, title }: { number: string; label: string; title: string }) {
  return <div className="section-heading" data-reveal><span className="eyebrow">{number} · {label}</span><h2>{title}</h2></div>;
}

function PortraitShowcase() {
  return (
    <div className="portrait-gallery">
      <div className="portrait-main">
        <Image src="/hero-cutout.webp" alt="Richard seated with a Kenyan flag" fill unoptimized fetchPriority="high" loading="eager" />
        <span className="portrait-caption"><span className="status-dot" /> Nakuru, Kenya</span>
      </div>
      <div className="glass-chip chip-certified"><Icon>verified</Icon> Ubuntu Certified · Oct 2025</div>
      <div className="glass-chip chip-learners"><Icon>groups</Icon> 200+ Learners Taught</div>
      <div className="glass-chip chip-remote"><span className="status-dot" /> Open to Remote Roles</div>
    </div>
  );
}

export default async function Portfolio() {
  const projects = await getProjects();
  return (
    <div className="site-shell">
      <div className="ambient" aria-hidden="true"><span className="caustic peach" /><span className="caustic teal" /><span className="caustic peach lower" /></div>

      <header className="topbar-wrap">
        <nav className="topbar liquid-glass" aria-label="Primary navigation">
          <a className="brand" href="#hero" aria-label="Richard Macharia — home"><BrandMark /><span className="brand-name">Richard Macharia</span></a>
          <div className="desktop-nav">
            {sections.slice(1).map(([id, label]) => <a href={`#${id}`} key={id}>{label.replace(" & AI Work", "").replace(" & Community", "").replace(" & Lab", "").replace(" & Certs", "")}</a>)}
            <Link href="/blog">Blog</Link>
          </div>
          <div className="topbar-actions">
            <span className="location-pill"><span className="status-dot" /> Nakuru <b>·</b> EAT</span>
            <button type="button" className="icon-button theme-toggle" aria-label="Toggle light or dark theme" data-action="toggle-theme"><ThemeIcon /></button>
            <MenuTrigger className="button button-primary menu-trigger"><Icon>menu</Icon><span>Menu</span></MenuTrigger>
          </div>
        </nav>
      </header>

      <main className="page-content">
        <section id="hero" className="hero-section">
          <div className="hero-copy">
            <div className="whoami glass-card"><span className="status-dot" /><span>$ whoami — aspiring devops · ai evaluator · educator</span></div>
            <h1>Aspiring DevOps Engineer building reliable systems and smoother deployments.</h1>
            <p className="hero-intro">I&apos;m Richard Gichuki Macharia, a Computer Science student and Ubuntu-certified Linux enthusiast in Nakuru, Kenya. I&apos;m building practical skills in Linux, automation, containers, and cloud tooling to make software delivery more reliable. My experience as an educator and AI evaluator helps me communicate clearly, think critically, and keep people at the center of technology.</p>
            <div className="hero-buttons">
              <a className="button button-primary" href="#projects">Explore Projects <Icon>arrow_downward</Icon></a>
              <MenuTrigger className="button button-glass"><Icon>apps</Icon> Open Menu</MenuTrigger>
              <a className="button button-text" href="mailto:rytchiemacharia@gmail.com?subject=Resume%20request"><Icon>description</Icon> Request Resume</a>
            </div>
            <div className="mobile-highlight glass-card">
              <div><span className="eyebrow">Ubuntu Certified · Oct 2025</span><strong>200+ Learners Taught</strong><span className="eyebrow"><span className="status-dot" /> Open to Remote Roles</span></div>
              <span className="mini-stack" aria-hidden="true"><i /><i /><i /></span>
            </div>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/richard-macharia/" target="_blank" rel="noreferrer"><Icon>work</Icon> LinkedIn</a><span>·</span>
              <a href="https://x.com/rytchiemacharia" target="_blank" rel="noreferrer"><Icon>alternate_email</Icon> X (@rytchiemacharia)</a>
            </div>
          </div>
          <div className="hero-visual"><PortraitShowcase /></div>
        </section>

        <section id="about" className="content-section about-section">
          <SectionHeading number="02" label="ABOUT & AI WORK" title="Grounded in community, focused on systems." />
          <div className="about-grid">
            <article className="glass-card about-card" data-reveal>
              <header className="card-title-row"><h3>From Nakuru Classrooms to Cloud & Linux</h3><Image className="about-avatar" src="/profile.jpg" alt="Richard at the American Spaces Kenya" width={56} height={56} /></header>
              <p>My path started in Nakuru helping adult learners navigate computers safely, build CVs, and launch college and library websites. Today, I am pursuing a BSc in Computer Science at University of the People while sharpening Ubuntu Linux server administration, Python tooling, back-end patterns, and DevOps fundamentals.</p>
              <div className="tag-row"><span>BSc Computer Science</span><span>Ubuntu Linux</span><span>Nakuru, Kenya</span></div>
            </article>
            <article className="glass-card focus-card" data-reveal>
              <header><p className="eyebrow">CURRENT FOCUS · PRESENT <Icon>psychology</Icon></p><h3>AI Evaluator & AI Training Contributor</h3><p className="muted small">Independent / Remote Contract</p></header>
              <ul className="check-list">
                <li><Icon>check_circle</Icon><span>Rating and side-by-side ranking of LLM outputs with evidence-based justifications.</span></li>
                <li><Icon>check_circle</Icon><span>Prompt writing and rigorous fact-checking for hallucinations and safety.</span></li>
                <li><Icon>check_circle</Icon><span>Reviewing Python, Linux, and web dev code outputs for correctness and best practices.</span></li>
              </ul>
            </article>
            <div className="stats-grid" data-reveal>
              <article className="glass-card stat-card"><strong>200+</strong><span>Adult learners trained</span></article>
              <article className="glass-card stat-card"><strong>+30%</strong><span>Enrollment growth</span></article>
              <article className="glass-card stat-card"><strong>200+</strong><span>Event attendees</span></article>
            </div>
            <article className="glass-card sparks-card" data-reveal>
              <div className="sparks-heading"><h3>Languages & Personal Sparks</h3><span>English · Swahili · Gikuyu</span></div>
              <div className="tag-row"><span>Building Computers</span><span>DIY Home Projects</span><span>Tech Trends</span><span>Photography / Capturing Moments</span><span>Video & Board Games</span></div>
            </article>
          </div>
        </section>

        <section id="experience" className="content-section">
          <SectionHeading number="03" label="EXPERIENCE & COMMUNITY" title="Hands-on leadership & remote engineering rigor." />
          <div className="timeline">
            {experiences.map((item) => (
              <article className="glass-card timeline-card" data-reveal key={`${item.title}-${item.date}`}>
                <span className={`timeline-dot ${item.current ? "current" : ""}`} />
                <div className="timeline-heading"><h3>{item.title}</h3><time>{item.date}</time></div>
                <p className="org">{item.org}</p><p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="content-section projects-section">
          <div className="orbit-ring" aria-hidden="true" />
          <SectionHeading number="04" label="PROJECTS & LAB" title="Selected builds & systems craft." />
          <div className="projects-grid">
            {projects.filter((project) => project.featured).map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
          <div className="projects-more"><Link className="button button-primary" href="/projects">More projects <Icon>arrow_forward</Icon></Link></div>
        </section>

        <section id="skills" className="content-section">
          <SectionHeading number="05" label="EDUCATION & SKILLS" title="Credentials & technical toolkit." />
          <div className="credentials-grid">
            <article className="glass-card credential-card" data-reveal>
              <h3>Education & Credentials</h3>
              <div className="education-list">
                <div><div className="credential-title"><h4>BSc in Computer Science</h4><span>In Progress</span></div><p>University of the People · Pasadena, CA / Online</p><p>Software Engineering, Data Structures, Database Systems, Linux System Administration, Back-End Projects.</p></div>
                <div><div className="credential-title"><h4>Ubuntu Linux Professional Certificate</h4><span>Oct 2025</span></div><p>Canonical / LinkedIn Learning</p><p>Core Ubuntu/Linux server administration, user permissions, and package management.</p></div>
                <div><div className="credential-title"><h4>High School Diploma (KNEC)</h4><span>Dec 2022</span></div><p>J.M. Kariuki Memorial Secondary School · Nakuru, Kenya</p><p>Dean&apos;s List, Student Council & Discipline Master.</p></div>
                <div className="last-credential"><div><h4>Cyber Security Landscape</h4><p>Professional Certificate</p></div><Icon>shield</Icon></div>
              </div>
            </article>
            <article className="glass-card skill-card" data-reveal>
              <h3>Categorized Skills</h3>
              <div className="skill-groups">{skills.map(([label, ...items]) => <div className="skill-group" key={label}><h4 className="eyebrow">{label}</h4><div className="tag-row">{items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div>
            </article>
          </div>
        </section>

        <section id="contact" className="content-section contact-section">
          <div className="contact-card liquid-glass" data-reveal>
            <div className="contact-copy">
              <div><span className="eyebrow">06 · CONTACT</span><h2>Let&apos;s talk DevOps, Linux setups, AI evaluation, or building helpful software together.</h2></div>
              <div className="contact-details">
                <button type="button" data-action="copy" data-copy-text="rytchiemacharia@gmail.com"><Icon>mail</Icon> rytchiemacharia@gmail.com <Icon>content_copy</Icon></button>
                <button type="button" data-action="copy" data-copy-text="+254 701 874 835"><Icon>call</Icon> +254 701 874 835 <Icon>content_copy</Icon></button>
                <span><Icon>location_on</Icon> Nakuru, Kenya (EAT)</span>
              </div>
            </div>
            <form id="contact-form" className="contact-form">
              <div className="form-row"><label>Name<input name="name" type="text" required placeholder="Your name" /></label><label>Email<input name="email" type="email" required placeholder="you@domain.com" /></label></div>
              <label>Message<textarea name="message" rows={3} required placeholder="Tell me about your role, system, or project..." /></label>
              <button className="button button-primary" type="submit">Send Message <Icon>send</Icon></button>
            </form>
          </div>
          <footer className="site-footer">
            <p>© 2026 Richard Gichuki Macharia · Crafted in Nakuru, Kenya.</p>
            <nav aria-label="Social links"><a href="https://www.linkedin.com/in/richard-macharia/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://x.com/rytchiemacharia" target="_blank" rel="noreferrer">X</a><a href="https://github.com/matrix-node" target="_blank" rel="noreferrer">GitHub</a></nav>
          </footer>
        </section>
      </main>

      <FloatingDock searchScope="all" />
      <RevealController />

      <div id="menu-overlay" className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="menu-title" hidden>
        <section className="menu-modal liquid-glass" tabIndex={-1}>
          <header className="menu-header">
            <div className="menu-identity"><BrandMark /><div><h2 id="menu-title">Navigation & Workspace</h2><p>Nakuru, Kenya · EAT</p></div></div>
            <MenuCloseButton><Icon>close</Icon></MenuCloseButton>
          </header>
          <div className="menu-grid">
            <nav className="glass-card menu-index" aria-label="Full menu navigation">
              <span className="eyebrow">01–07 · SITE INDEX</span>
              {sections.map(([id, label], index) => <a href={`#${id}`} key={id} data-action="close-menu"><span><small>{String(index + 1).padStart(2, "0")}</small>{label}</span><Icon>arrow_forward</Icon></a>)}
              <Link href="/blog" data-action="close-menu"><span><small>07</small>Blog</span><Icon>arrow_forward</Icon></Link>
            </nav>
            <div className="menu-side">
              <article className="glass-card menu-contact">
                <h3>Richard Gichuki Macharia</h3><p>Nakuru, Kenya · Aspiring DevOps & AI Evaluator</p>
                <button type="button" data-action="copy" data-copy-text="rytchiemacharia@gmail.com">rytchiemacharia@gmail.com <span>Copy</span></button>
                <button type="button" data-action="copy" data-copy-text="+254 701 874 835">+254 701 874 835 <span>Copy</span></button>
                <a className="button button-primary resume-button" href="mailto:rytchiemacharia@gmail.com?subject=Resume%20request"><Icon>mail</Icon> Request Resume</a>
              </article>
              <article className="glass-card appearance-card">
                <div className="appearance-heading"><span className="eyebrow">APPEARANCE & ACCESSIBILITY</span><ThemeIcon /></div>
                <div className="theme-picker" role="group" aria-label="Appearance">
                  {(["light", "dark", "system"] as const).map((choice) => <button type="button" key={choice} data-action="set-theme" data-set-theme={choice}>{choice[0].toUpperCase() + choice.slice(1)}</button>)}
                </div>
                <label className="motion-setting">Smooth Motion<input id="motion-toggle" type="checkbox" defaultChecked data-action="toggle-motion" /></label>
              </article>
              <article className="glass-card menu-social"><div><a href="https://www.linkedin.com/in/richard-macharia/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://x.com/rytchiemacharia" target="_blank" rel="noreferrer">X</a><a href="https://github.com/matrix-node" target="_blank" rel="noreferrer">GitHub</a></div><span>English · Swahili · Gikuyu</span></article>
            </div>
          </div>
        </section>
      </div>

      <div id="toast" className="toast liquid-glass" role="status" aria-live="polite" hidden />
    </div>
  );
}

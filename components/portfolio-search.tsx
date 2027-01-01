"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { SearchScope } from "../lib/search-types";

type SearchEntry = {
  id: string;
  slug: string;
  type: "project" | "article";
  title: string;
  description: string;
  category: string;
  tags: string[];
  publishedAt?: string;
  image?: string;
  imageAlt?: string;
};

const filters: { id: SearchScope; label: string }[] = [
  { id: "all", label: "All" },
  { id: "project", label: "Projects" },
  { id: "article", label: "Articles" },
];

function normalize(value: string) {
  return value.normalize("NFKD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

function entryHref(entry: SearchEntry) {
  return entry.type === "project" ? `/projects/${entry.slug}` : `/blog/${entry.slug}`;
}

function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }).format(date);
}

export default function PortfolioSearch({
  scope,
  placement = "header",
}: {
  scope: SearchScope;
  placement?: "dock" | "header";
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<Promise<void> | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SearchScope>(scope);
  const [activeIndex, setActiveIndex] = useState(0);
  const [shortcutLabel, setShortcutLabel] = useState("Ctrl K");

  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcutLabel("⌘ K");
  }, []);

  const loadIndex = useCallback(() => {
    if (entries || requestRef.current) return;

    setIsLoading(true);
    setLoadError(false);
    requestRef.current = fetch("/api/search-index")
      .then(async (response) => {
        if (!response.ok) throw new Error(`Search index request failed (${response.status}).`);
        const result = await response.json() as { entries: SearchEntry[] };
        setEntries(result.entries);
      })
      .catch(() => {
        setLoadError(true);
        requestRef.current = null;
      })
      .finally(() => setIsLoading(false));
  }, [entries]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
      inputRef.current?.focus();
      loadIndex();
      return;
    }

    if (dialog.open) dialog.close();
  }, [isOpen, loadIndex]);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      const target = event.target;
      const isTyping = target instanceof HTMLElement
        && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      const commandK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const slash = event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey;

      if (isOpen && event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
      } else if (commandK || (slash && !isTyping)) {
        event.preventDefault();
        setIsOpen((open) => !open);
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [isOpen]);

  const visibleEntries = useMemo(() => {
    if (!entries) return [];
    const tokens = normalize(query.trim()).split(/\s+/).filter(Boolean);

    const activeFilter = scope === "all" ? filter : scope;
    const filtered = entries.filter((entry) => activeFilter === "all" || entry.type === activeFilter);
    if (!tokens.length) {
      return activeFilter === "all"
        ? [...filtered.filter((entry) => entry.type === "project").slice(0, 2), ...filtered.filter((entry) => entry.type === "article").slice(0, 2)]
        : filtered.slice(0, 4);
    }

    return filtered
      .map((entry) => {
        const title = normalize(entry.title);
        const searchable = normalize([
          entry.title,
          entry.description,
          entry.category,
          ...entry.tags,
        ].join(" "));
        if (!tokens.every((token) => searchable.includes(token))) return null;

        const score = tokens.reduce((total, token) => {
          if (title.startsWith(token)) return total + 5;
          if (title.includes(token)) return total + 3;
          if (normalize(entry.category).includes(token) || entry.tags.some((tag) => normalize(tag).includes(token))) {
            return total + 2;
          }
          return total + 1;
        }, 0);

        return { entry, score };
      })
      .filter((result): result is { entry: SearchEntry; score: number } => result !== null)
      .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
      .map(({ entry }) => entry);
  }, [entries, filter, query, scope]);

  useEffect(() => setFilter(scope), [scope]);
  useEffect(() => setActiveIndex(0), [filter, query]);
  useEffect(() => {
    resultsRef.current
      ?.querySelector<HTMLElement>('[data-active="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  function chooseEntry(entry: SearchEntry) {
    setIsOpen(false);
    setQuery("");
    router.push(entryHref(entry));
  }

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" && visibleEntries.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % visibleEntries.length);
    } else if (event.key === "ArrowUp" && visibleEntries.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + visibleEntries.length) % visibleEntries.length);
    } else if (event.key === "Enter" && visibleEntries[activeIndex]) {
      event.preventDefault();
      chooseEntry(visibleEntries[activeIndex]);
    }
  }

  return (
    <>
      <button
        type="button"
        className={`search-trigger${placement === "dock" ? " search-trigger-dock" : ""}`}
        aria-label="Search projects and articles"
        aria-haspopup="dialog"
        aria-controls="portfolio-search-dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.5 4.5" />
        </svg>
        {placement === "header" && (
          <>
            <span className="search-trigger-label">Search</span>
            <kbd>{shortcutLabel}</kbd>
          </>
        )}
        {placement === "dock" && <span className="dock-tooltip">Search</span>}
      </button>

      <dialog
        ref={dialogRef}
        id="portfolio-search-dialog"
        className="search-dialog liquid-glass"
        aria-label="Search projects and articles"
        onCancel={() => setIsOpen(false)}
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setIsOpen(false);
        }}
      >
        <div className="search-panel">
          <div className="search-input-wrap">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              value={query}
              placeholder="Search projects, Linux notes, Docker…"
              aria-label="Search projects and articles"
              aria-controls="portfolio-search-results"
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleInputKeyDown}
            />
            {query && (
              <button type="button" className="search-clear" onClick={() => { setQuery(""); inputRef.current?.focus(); }} aria-label="Clear search">
                Clear
              </button>
            )}
            <button type="button" className="search-close" onClick={() => setIsOpen(false)} aria-label="Close search">
              Esc
            </button>
          </div>

          <div className="search-toolbar">
            {scope === "all" ? (
              <div className="search-filters" role="group" aria-label="Filter search results">
                {filters.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={filter === item.id ? "selected" : ""}
                    aria-pressed={filter === item.id}
                    onClick={() => setFilter(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            ) : (
              <span className="search-current-scope">{scope === "project" ? "PROJECTS" : "ARTICLES"}</span>
            )}
            {query && !isLoading && !loadError && (
              <span className="search-result-count">{visibleEntries.length} {visibleEntries.length === 1 ? "match" : "matches"}</span>
            )}
          </div>

          <div ref={resultsRef} className="search-results" id="portfolio-search-results" aria-live="polite">
            {isLoading && <p className="search-message">Loading the project and article index…</p>}
            {loadError && (
              <div className="search-message search-error">
                <p>Search couldn’t load right now.</p>
                <button type="button" onClick={() => { requestRef.current = null; loadIndex(); }}>Try again</button>
              </div>
            )}
            {!isLoading && !loadError && entries && visibleEntries.length === 0 && (
              <p className="search-message">{query ? "No matches yet. Try another keyword." : "Nothing published here yet."}</p>
            )}
            {!query && !isLoading && !loadError && visibleEntries.length > 0 && (
              <p className="search-section-label">QUICK PICKS</p>
            )}
            {!isLoading && !loadError && visibleEntries.slice(0, 24).map((entry, index) => (
              <Link
                prefetch={false}
                href={entryHref(entry)}
                className={`search-result${index === activeIndex ? " active" : ""}`}
                key={entry.id}
                data-active={index === activeIndex}
                onClick={() => { setIsOpen(false); setQuery(""); }}
                onMouseEnter={() => setActiveIndex(index)}
              >
                {entry.image ? (
                  <Image
                    className="search-result-image"
                    src={entry.image}
                    alt={entry.imageAlt ?? ""}
                    width={52}
                    height={52}
                    sizes="48px"
                  />
                ) : (
                  <span className={`search-result-placeholder ${entry.type}`} aria-hidden="true">
                    {entry.type === "project" ? "P" : "A"}
                  </span>
                )}
                <span className="search-result-copy">
                  <span className="search-result-meta">
                    <span>{entry.type === "project" ? "PROJECT" : "ARTICLE"}</span>
                    <span>{entry.category}</span>
                    {entry.publishedAt && <span>{formatDate(entry.publishedAt)}</span>}
                  </span>
                  <strong>{entry.title}</strong>
                  <span className="search-result-description">{entry.description}</span>
                </span>
                <span className="search-result-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
            {!isLoading && !loadError && query && visibleEntries.length > 24 && (
              <p className="search-more">Showing the top 24 of {visibleEntries.length} matches. Add keywords to narrow your search.</p>
            )}
          </div>

          <footer className="search-footer">
            <span><kbd>↑</kbd><kbd>↓</kbd> to navigate</span>
            <span><kbd>↵</kbd> to open</span>
            <span><kbd>/</kbd> or <kbd>{shortcutLabel}</kbd> to search</span>
          </footer>
        </div>
      </dialog>
    </>
  );
}

import Image from "next/image";
import { PortableText, type PortableTextReactComponents } from "@portabletext/react";
import { codeToHtml } from "shiki";
import type { BlogBodyBlock, BlogCodeBlock, BlogImageBlock } from "../lib/blog";
import { getBlockText, headingId } from "../lib/blog";

const languages = [
  "bash",
  "dockerfile",
  "json",
  "javascript",
  "typescript",
  "python",
  "yaml",
  "toml",
  "ini",
  "text",
] as const;

type BlogLanguage = (typeof languages)[number];
type BlogSegment = { kind: "text"; blocks: Exclude<BlogBodyBlock, BlogCodeBlock>[] } | { kind: "code"; block: BlogCodeBlock };

function isBlogCodeBlock(block: BlogBodyBlock): block is BlogCodeBlock {
  return block._type === "blogCodeBlock";
}

function isBlogLanguage(language: string | undefined): language is BlogLanguage {
  return languages.some((candidate) => candidate === language);
}

function splitBody(body: BlogBodyBlock[]): BlogSegment[] {
  const segments: BlogSegment[] = [];
  let textBlocks: Exclude<BlogBodyBlock, BlogCodeBlock>[] = [];

  for (const block of body) {
    if (isBlogCodeBlock(block)) {
      if (textBlocks.length > 0) segments.push({ kind: "text", blocks: textBlocks });
      segments.push({ kind: "code", block });
      textBlocks = [];
    } else {
      textBlocks.push(block);
    }
  }

  if (textBlocks.length > 0) segments.push({ kind: "text", blocks: textBlocks });
  return segments;
}

function isSafeHref(href: unknown): href is string {
  return typeof href === "string" &&
    (/^https?:\/\//i.test(href) || href.startsWith("/") || href.startsWith("#"));
}

const portableTextComponents = {
  block: {
    h2: ({ children, value }) => <h2 id={headingId(getBlockText(value), value._key)}>{children}</h2>,
    h3: ({ children, value }) => <h3 id={headingId(getBlockText(value), value._key)}>{children}</h3>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = value.href;
      if (!isSafeHref(href)) return <>{children}</>;
      const external = /^https?:\/\//i.test(href);
      return <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>;
    },
  },
  types: {
    image: ({ value }) => {
      const image = value as BlogImageBlock;
      if (!image.asset?.url) return null;
      return (
        <figure className="blog-inline-image">
          <Image src={image.asset.url} alt={image.alt ?? ""} fill sizes="(max-width: 700px) calc(100vw - 52px), 760px" />
          {image.alt && <figcaption>{image.alt}</figcaption>}
        </figure>
      );
    },
  },
} satisfies Partial<PortableTextReactComponents>;

async function renderCode(block: BlogCodeBlock, key: string) {
  const language = isBlogLanguage(block.language) ? block.language : "text";
  const code = block.code ?? "";
  const highlighted = await codeToHtml(code, { lang: language, theme: "github-dark" });

  return (
    <figure className="blog-code" key={key}>
      <figcaption className="blog-code-header">
        <span>{block.title || language}</span>
        <button type="button" data-action="copy" data-copy-text={code}>Copy</button>
      </figcaption>
      <div className="blog-code-output" dangerouslySetInnerHTML={{ __html: highlighted }} />
    </figure>
  );
}

export default async function BlogContent({ body }: { body: BlogBodyBlock[] }) {
  const segments = splitBody(body);
  const rendered = await Promise.all(segments.map(async (segment, index) => {
    if (segment.kind === "code") return renderCode(segment.block, segment.block._key ?? `code-${index}`);
    return <PortableText key={`text-${index}`} value={segment.blocks} components={portableTextComponents} />;
  }));

  return <div className="blog-prose">{rendered}</div>;
}

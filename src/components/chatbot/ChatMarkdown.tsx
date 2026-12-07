"use client";

import { type ReactNode } from "react";
import Link from "next/link";

type ChatMarkdownProps = {
  content: string;
  onNavigate?: () => void;
};

const LINK_CLASS =
  "font-semibold text-[#2563EB] underline decoration-blue-200 decoration-1 underline-offset-2 transition hover:decoration-[#2563EB]";

/**
 * Constrained Markdown renderer for assistant replies.
 *
 * Supports the subset the assistant is instructed to use: short headings,
 * bold/italic text, ordered and unordered lists, inline code, and links.
 * It renders React nodes (never raw HTML), so model output cannot inject markup.
 */
export default function ChatMarkdown({ content, onNavigate }: ChatMarkdownProps) {
  const normalized = content
    .replace(/\r\n?/g, "\n")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .trim();

  if (!normalized) return null;

  return <div className="space-y-0.5">{renderBlocks(normalized, onNavigate)}</div>;
}

/* -------------------------------------------------------------------------- */
/*  Block parsing                                                             */
/* -------------------------------------------------------------------------- */

type Block =
  | { kind: "heading"; level: number; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] };

function parseBlocks(content: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  let listType: "ul" | "ol" | null = null;
  let listItems: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      blocks.push({ kind: "paragraph", text: paragraph.join(" ") });
      paragraph = [];
    }
  };

  const flushList = () => {
    if (listType && listItems.length > 0) {
      blocks.push({ kind: listType, items: [...listItems] });
    }
    listType = null;
    listItems = [];
  };

  for (const rawLine of content.split("\n")) {
    const line = rawLine.replace(/\s+$/, "");
    const trimmed = line.trim();

    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }

    const heading = trimmed.match(/^(#{1,6})\s*(.+?)\s*#*$/);
    if (heading) {
      flushParagraph();
      flushList();
      blocks.push({
        kind: "heading",
        level: heading[1].length,
        text: heading[2],
      });
      continue;
    }

    // Horizontal rules are not part of the assistant's format; drop them.
    if (/^([-*_])\1{2,}$/.test(trimmed)) {
      flushParagraph();
      flushList();
      continue;
    }

    const unordered = line.match(/^\s*[-*•]\s+(.*)$/);
    if (unordered) {
      flushParagraph();
      if (listType !== "ul") {
        flushList();
        listType = "ul";
      }
      listItems.push(unordered[1]);
      continue;
    }

    const ordered = line.match(/^\s*(\d+)[.)]\s+(.*)$/);
    if (ordered) {
      flushParagraph();
      if (listType !== "ol") {
        flushList();
        listType = "ol";
      }
      listItems.push(ordered[2]);
      continue;
    }

    flushList();
    paragraph.push(trimmed);
  }

  flushParagraph();
  flushList();
  return blocks;
}

/* -------------------------------------------------------------------------- */
/*  Inline parsing                                                            */
/* -------------------------------------------------------------------------- */

const INLINE_PATTERN =
  /(\*\*[^*\n]+\*\*|__[^_\n]+__|\*[^*\n]+\*|_[^_\n]+_|`[^`\n]+`|\[[^\]\n]+\]\([^)\s]+\)|https?:\/\/[^\s<>()]+|mailto:[^\s<>()]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|(?<![A-Za-z0-9])\/[A-Za-z0-9][A-Za-z0-9\-_/#?=&.%]*)/g;

const TRAILING_PUNCTUATION = /[.,;:!?)]+$/;

const UPPERCASE_TOKENS: Record<string, string> = {
  seo: "SEO",
  ai: "AI",
  aws: "AWS",
  ios: "iOS",
  ipad: "iPad",
  ui: "UI",
  ux: "UX",
  crm: "CRM",
  erp: "ERP",
  b2b: "B2B",
  saas: "SaaS",
  ml: "ML",
  gen: "Gen",
  stox: "STOX",
  api: "API",
};

function friendlyPathLabel(path: string): string {
  const [pathname, hash] = path.split("#");
  if (hash === "apply") return "the careers page";

  const normalized = pathname.replace(/\/+$/, "") || "/";
  const fixed: Record<string, string> = {
    "/": "Home",
    "/about": "About Panacea",
    "/careers": "Careers",
    "/contact": "the contact page",
    "/services": "Services",
    "/products": "Products",
    "/portfolio": "Portfolio",
    "/faq": "FAQs",
  };
  if (fixed[normalized]) return fixed[normalized];

  const segments = normalized.split("/").filter(Boolean);
  const slug = segments[segments.length - 1] ?? "";
  const label = slug
    .split("-")
    .map((token) => UPPERCASE_TOKENS[token] ?? token.charAt(0).toUpperCase() + token.slice(1))
    .join(" ");

  return label || path;
}

function trimTrailingPunctuation(value: string): { value: string; suffix: string } {
  const match = value.match(TRAILING_PUNCTUATION);
  if (!match) return { value, suffix: "" };
  return {
    value: value.slice(0, value.length - match[0].length),
    suffix: match[0],
  };
}

function renderLink(
  href: string,
  label: ReactNode,
  key: string,
  onNavigate?: () => void
): ReactNode {
  if (href.startsWith("/")) {
    return (
      <Link key={key} href={href} onClick={onNavigate} className={LINK_CLASS}>
        {label}
      </Link>
    );
  }

  return (
    <a
      key={key}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={LINK_CLASS}
    >
      {label}
    </a>
  );
}

function renderInline(
  text: string,
  keyPrefix: string,
  onNavigate?: () => void
): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let index = 0;

  for (const match of text.matchAll(INLINE_PATTERN)) {
    const matched = match[0];
    const start = match.index ?? 0;

    if (start > lastIndex) {
      nodes.push(text.slice(lastIndex, start));
    }

    const key = `${keyPrefix}-${index++}`;

    if (matched.startsWith("**") || matched.startsWith("__")) {
      nodes.push(
        <strong key={key} className="font-bold text-[#0B2253]">
          {renderInline(matched.slice(2, -2), key, onNavigate)}
        </strong>
      );
    } else if (matched.startsWith("*") || matched.startsWith("_")) {
      nodes.push(
        <em key={key} className="italic">
          {renderInline(matched.slice(1, -1), key, onNavigate)}
        </em>
      );
    } else if (matched.startsWith("`")) {
      nodes.push(
        <code
          key={key}
          className="rounded-md bg-slate-100 px-1 py-0.5 font-mono text-[11.5px] text-slate-700"
        >
          {matched.slice(1, -1)}
        </code>
      );
    } else if (matched.startsWith("[")) {
      const link = matched.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (link) {
        // Models sometimes use the raw path as the link label, e.g.
        // [/products](/products). Replace it with a readable page name.
        const label = /^\/\S*$/.test(link[1].trim())
          ? friendlyPathLabel(link[2])
          : link[1];
        nodes.push(renderLink(link[2], label, key, onNavigate));
      } else {
        nodes.push(matched);
      }
    } else if (/^https?:\/\//.test(matched) || matched.startsWith("mailto:")) {
      const { value, suffix } = trimTrailingPunctuation(matched);
      nodes.push(renderLink(value, value, key, onNavigate));
      if (suffix) nodes.push(suffix);
    } else if (/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(matched)) {
      nodes.push(renderLink(`mailto:${matched}`, matched, key, onNavigate));
    } else if (matched.startsWith("/")) {
      const { value, suffix } = trimTrailingPunctuation(matched);
      nodes.push(renderLink(value, friendlyPathLabel(value), key, onNavigate));
      if (suffix) nodes.push(suffix);
    } else {
      nodes.push(matched);
    }

    lastIndex = start + matched.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

/* -------------------------------------------------------------------------- */
/*  Block rendering                                                           */
/* -------------------------------------------------------------------------- */

function renderBlocks(content: string, onNavigate?: () => void): ReactNode[] {
  return parseBlocks(content).map((block, index) => {
    const key = `block-${index}`;

    switch (block.kind) {
      case "heading":
        return (
          <h4
            key={key}
            className="mt-2.5 mb-1 text-[12.5px] font-bold tracking-wide text-[#0B2253] first:mt-0"
          >
            {renderInline(block.text, key, onNavigate)}
          </h4>
        );
      case "ul":
        return (
          <ul
            key={key}
            className="mb-1.5 list-disc space-y-1 pl-4 marker:text-[#2563EB] last:mb-0"
          >
            {block.items.map((item, itemIndex) => (
              <li key={`${key}-${itemIndex}`} className="pl-0.5">
                {renderInline(item, `${key}-${itemIndex}`, onNavigate)}
              </li>
            ))}
          </ul>
        );
      case "ol":
        return (
          <ol
            key={key}
            className="mb-1.5 list-decimal space-y-1 pl-4 marker:font-semibold marker:text-[#2563EB] last:mb-0"
          >
            {block.items.map((item, itemIndex) => (
              <li key={`${key}-${itemIndex}`} className="pl-0.5">
                {renderInline(item, `${key}-${itemIndex}`, onNavigate)}
              </li>
            ))}
          </ol>
        );
      case "paragraph":
      default:
        return (
          <p key={key} className="mb-1.5 last:mb-0">
            {renderInline(block.text, key, onNavigate)}
          </p>
        );
    }
  });
}

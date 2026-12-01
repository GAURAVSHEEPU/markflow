import { marked } from "marked";
import DOMPurify from "dompurify";

marked.setOptions({
  gfm: true,
  breaks: true,
});

/**
 * Converts raw Markdown into sanitized HTML safe for rendering.
 */
export function renderMarkdown(markdown: string): string {
  const rawHtml = marked.parse(markdown || "", { async: false }) as string;
  if (typeof window === "undefined") {
    return rawHtml;
  }
  return DOMPurify.sanitize(rawHtml, {
    USE_PROFILES: { html: true },
  });
}

export interface DocumentStats {
  words: number;
  characters: number;
  readingTimeMinutes: number;
}

/**
 * Computes word count, character count, and estimated reading time.
 */
export function getDocumentStats(content: string): DocumentStats {
  const trimmed = content.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const characters = content.length;
  const readingTimeMinutes = Math.max(1, Math.ceil(words / 200));

  return {
    words,
    characters,
    readingTimeMinutes: words === 0 ? 0 : readingTimeMinutes,
  };
}

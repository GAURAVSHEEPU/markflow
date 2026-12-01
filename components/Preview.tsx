"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import { renderMarkdown } from "@/lib/markdown";

interface PreviewProps {
  content: string;
}

export function Preview({ content }: PreviewProps) {
  const html = useMemo(() => renderMarkdown(content), [content]);

  return (
    <div className="surface-panel flex h-full flex-col overflow-hidden rounded-3xl shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Eye className="h-4 w-4 text-[var(--accent-orange)]" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
            Live Preview
          </span>
        </div>
        <span className="rounded-full bg-[var(--accent-orange)]/10 px-2.5 py-0.5 text-[10px] font-bold text-[var(--accent-orange)] border border-[var(--border-accent)]">
          Real-time
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0.75 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="flex-1 overflow-y-auto px-6 py-5"
      >
        {content.trim() ? (
          <article
            className="prose prose-sm sm:prose-base max-w-none prose-markflow"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-center text-[var(--text-muted)]">
            <p className="text-sm font-semibold">Nothing to preview yet</p>
            <p className="mt-1 text-xs opacity-75">
              Start typing Markdown or use the toolbar above.
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}

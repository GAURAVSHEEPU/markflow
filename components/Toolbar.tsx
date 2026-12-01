"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bold,
  Italic,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Link2,
  Image as ImageIcon,
  Quote,
  Code,
  Table,
  Minus,
  Download,
  Copy,
  Check,
  Sun,
  Moon,
  Columns2,
  FileCode2,
  Eye,
  FileText,
} from "lucide-react";
import { ThemeMode, ViewMode } from "@/types/document";
import { FormatAction } from "./Editor";
import { MarkFlowLogo } from "./MarkFlowLogo";

interface ToolbarProps {
  title: string;
  theme: ThemeMode;
  viewMode: ViewMode;
  onTitleChange: (newTitle: string) => void;
  onFormat: (action: FormatAction) => void;
  onViewModeChange: (mode: ViewMode) => void;
  onToggleTheme: () => void;
  onCopyMarkdown: () => Promise<void>;
  onCopyHtml: () => Promise<void>;
  onDownload: () => void;
}

const FORMAT_BUTTONS: {
  action: FormatAction;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { action: "h1", label: "Heading 1", icon: Heading1 },
  { action: "h2", label: "Heading 2", icon: Heading2 },
  { action: "h3", label: "Heading 3", icon: Heading3 },
  { action: "bold", label: "Bold", icon: Bold },
  { action: "italic", label: "Italic", icon: Italic },
  { action: "strikethrough", label: "Strikethrough", icon: Strikethrough },
  { action: "ul", label: "Bulleted List", icon: List },
  { action: "ol", label: "Numbered List", icon: ListOrdered },
  { action: "link", label: "Insert Link", icon: Link2 },
  { action: "image", label: "Insert Image", icon: ImageIcon },
  { action: "quote", label: "Blockquote", icon: Quote },
  { action: "code", label: "Code Block", icon: Code },
  { action: "table", label: "Insert Table", icon: Table },
  { action: "hr", label: "Horizontal Rule", icon: Minus },
];

const VIEW_MODES: {
  mode: ViewMode;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { mode: "editor", label: "Editor", icon: FileCode2 },
  { mode: "split", label: "Split", icon: Columns2 },
  { mode: "preview", label: "Preview", icon: Eye },
];

export function Toolbar({
  title,
  theme,
  viewMode,
  onTitleChange,
  onFormat,
  onViewModeChange,
  onToggleTheme,
  onCopyMarkdown,
  onCopyHtml,
  onDownload,
}: ToolbarProps) {
  const [copiedType, setCopiedType] = useState<"md" | "html" | null>(null);

  const handleCopy = async (type: "md" | "html") => {
    if (type === "md") {
      await onCopyMarkdown();
    } else {
      await onCopyHtml();
    }
    setCopiedType(type);
    window.setTimeout(() => setCopiedType(null), 1600);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="mx-3 mt-3 flex flex-col gap-2.5"
    >
      {/* Top Row */}
      <div className="surface-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5 shadow-sm">
        <div className="flex items-center gap-3 min-w-0 flex-1 sm:flex-initial">
          <Link
            href="/"
            className="shrink-0"
            title="Back to MarkFlow home"
          >
            <MarkFlowLogo size="sm" />
          </Link>

          <span className="hidden sm:inline text-[var(--border-subtle)]">|</span>

          <div className="flex items-center gap-2 min-w-0">
            <FileText className="hidden md:block h-4 w-4 shrink-0 text-[var(--accent-orange)]" />
            <input
              type="text"
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Document title..."
              className="w-full sm:w-48 md:w-64 truncate rounded-lg bg-transparent px-1.5 py-1 text-sm font-bold text-[var(--text-primary)] outline-none focus:bg-black/[0.03] focus:ring-1 focus:ring-[var(--border-accent)] transition-all"
            />
          </div>
        </div>

        {/* Center-Right: Sliding Pill View Mode Switcher */}
        <div className="flex items-center rounded-full bg-[#111111] p-1 shadow-sm">
          {VIEW_MODES.map(({ mode, label, icon: Icon }) => {
            const active = viewMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onViewModeChange(mode)}
                className={`relative flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  active ? "text-white" : "text-white/65 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="viewModePill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#FF5500]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Theme + Copy + Download */}
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06, rotate: 12 }}
            whileTap={{ scale: 0.94 }}
            onClick={onToggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-black/[0.03] text-[var(--text-primary)] hover:border-[var(--border-accent)] transition-colors"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-[var(--accent-orange)]" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleCopy("md")}
            className="hidden md:flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-black/[0.03] px-3 py-1.5 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--border-accent)] transition-colors"
            title="Copy raw Markdown"
          >
            {copiedType === "md" ? (
              <Check className="h-3.5 w-3.5 text-[var(--accent-orange)]" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copiedType === "md" ? "Copied!" : "Copy MD"}</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleCopy("html")}
            className="hidden lg:flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-black/[0.03] px-3 py-1.5 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--border-accent)] transition-colors"
            title="Copy rendered HTML"
          >
            {copiedType === "html" ? (
              <Check className="h-3.5 w-3.5 text-[var(--accent-orange)]" />
            ) : (
              <Code className="h-3.5 w-3.5" />
            )}
            <span>{copiedType === "html" ? "Copied HTML" : "Copy HTML"}</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onDownload}
            className="flex items-center gap-1.5 rounded-2xl bg-[var(--accent-orange)] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_6px_18px_-4px_rgba(255,85,0,0.5)] hover:bg-[var(--accent-orange-hover)] transition-colors"
          >
            <Download className="h-3.5 w-3.5 stroke-[2.5]" />
            <span className="hidden sm:inline">Download .md</span>
          </motion.button>
        </div>
      </div>

      {/* Second Row: Formatting Toolbar */}
      <div className="surface-panel flex items-center gap-1 overflow-x-auto rounded-2xl px-3 py-1.5 shadow-sm">
        {FORMAT_BUTTONS.map(({ action, label, icon: Icon }) => (
          <motion.button
            key={action}
            type="button"
            whileHover={{ scale: 1.12, y: -1 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => onFormat(action)}
            title={label}
            aria-label={label}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[var(--text-muted)] hover:bg-[var(--accent-orange)]/10 hover:text-[var(--accent-orange)] transition-colors"
          >
            <Icon className="h-4 w-4" />
          </motion.button>
        ))}
      </div>
    </motion.header>
  );
}

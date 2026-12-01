"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Columns2,
  Download,
  FileText,
  HardDrive,
  Keyboard,
  Search,
  Wand2,
} from "lucide-react";
import { HeroMascot } from "@/components/HeroMascot";
import { MarkFlowLogo } from "@/components/MarkFlowLogo";
import {
  createDocument,
  loadDocuments,
  saveActiveDocId,
  saveDocuments,
} from "@/lib/storage";

const FEATURES = [
  {
    icon: Columns2,
    title: "Live Split-Screen",
    desc: "Write Markdown on the left and watch your formatted HTML update in real time on the right.",
  },
  {
    icon: Wand2,
    title: "Formatting Toolbar",
    desc: "Insert headings, bold, lists, links, code blocks, and tables without memorizing syntax.",
  },
  {
    icon: HardDrive,
    title: "Instant Local Save",
    desc: "Every keystroke auto-saves to browser localStorage so your drafts are always waiting.",
  },
  {
    icon: Download,
    title: "One-Click Export",
    desc: "Download clean .md files, copy raw Markdown, or copy sanitized HTML in one click.",
  },
];

const TEMPLATES = [
  {
    badge: "README",
    title: "Project README",
    desc: "Structured template with badges, installation steps, usage examples, and license.",
    content: `# Project Name

> A concise one-line description of what this project does.

## Features

- Fast and lightweight
- Zero-config setup
- Clean TypeScript architecture

## Quick Start

\`\`\`bash
npm install
npm run dev
\`\`\`

## License

MIT
`,
  },
  {
    badge: "NOTES",
    title: "Study & Lecture Notes",
    desc: "Organized headings, key takeaways, callout quotes, and summary table.",
    content: `# Topic: System Design Basics

> **Key Takeaway:** Always optimize for clarity and maintainability first.

## Core Concepts

1. **Scalability** — Horizontal vs. vertical scaling
2. **Caching** — Reduce database load with in-memory stores
3. **Reliability** — Graceful degradation and retries

## Comparison

| Pattern | Best For | Tradeoff |
| :--- | :--- | :--- |
| REST | Standard CRUD APIs | Multiple roundtrips |
| GraphQL | Flexible client queries | Caching complexity |
`,
  },
  {
    badge: "DOCS",
    title: "API Reference",
    desc: "Clean endpoint documentation with request parameters and JSON response blocks.",
    content: `# API Reference

## \`GET /api/documents\`

Returns all saved documents for the current workspace.

### Response

\`\`\`json
{
  "status": "ok",
  "count": 3
}
\`\`\`

---

*Generated with MarkFlow.*
`,
  },
];

export default function LandingPage() {
  const router = useRouter();
  const [docTitle, setDocTitle] = useState("");
  const [activeNav, setActiveNav] = useState("Explore");

  const handleStartWriting = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const title = docTitle.trim();
    if (title) {
      const existing = loadDocuments();
      const newDoc = createDocument(title, `# ${title}\n\nStart writing...\n`);
      saveDocuments([newDoc, ...existing]);
      saveActiveDocId(newDoc.id);
    }
    router.push("/editor");
  };

  const handleUseTemplate = (title: string, content: string) => {
    const existing = loadDocuments();
    const newDoc = createDocument(title, content);
    saveDocuments([newDoc, ...existing]);
    saveActiveDocId(newDoc.id);
    router.push("/editor");
  };

  return (
    <div className="bg-dot-grid relative min-h-screen w-full overflow-x-hidden bg-[#FAF8F5] text-[#111111]">
      {/* Warm Radial Spotlight */}
      <div className="pointer-events-none fixed right-0 top-0 h-[560px] w-[560px] rounded-full bg-[#FF5500]/[0.07] blur-[140px]" />

      {/* Top Navigation */}
      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" data-cursor="hover">
          <MarkFlowLogo size="md" />
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
          {[
            { label: "Explore", href: "#top" },
            { label: "Features", href: "#features" },
            { label: "Templates", href: "#templates" },
            { label: "Shortcuts", href: "#shortcuts" },
          ].map((item) => {
            const isActive = activeNav === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveNav(item.label)}
                className={`relative py-1 transition-colors ${
                  isActive
                    ? "text-[#FF5500]"
                    : "text-[#5C5C5C] hover:text-[#111111]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navUnderline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#FF5500]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
          <Link
            href="/editor"
            className="flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#262626]"
          >
            <FileText className="h-3.5 w-3.5 text-[#FF5500]" />
            Open Editor
          </Link>
        </motion.div>
      </header>

      {/* Hero Section */}
      <section
        id="top"
        className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-20 pt-10 lg:grid-cols-12 lg:pt-14"
      >
        {/* Left Copy & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-0.5 w-7 rounded-full bg-[#FF5500]" />
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF5500]">
              Live Markdown Workspace
            </span>
          </div>

          <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-tight text-[#111111] sm:text-6xl lg:text-[72px]">
            WRITE YOUR
            <br />
            MARKDOWN
            <br />
            <span className="text-[#FF5500]">ALIVE.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5C5C5C] sm:text-lg">
            Write README files, technical documentation, and study notes with
            real-time split-screen preview, a visual formatting toolbar, and
            automatic local saving.
          </p>

          {/* Input + Orange CTA Row (matching FirstCommit hero bar) */}
          <form
            onSubmit={handleStartWriting}
            className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8C8C]" />
              <input
                type="text"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                placeholder="Name your first doc (e.g. README.md)..."
                className="w-full rounded-2xl border border-black/10 bg-white py-3.5 pl-11 pr-4 text-sm font-medium text-[#111111] placeholder:text-[#999999] shadow-[0_6px_24px_rgba(17,17,17,0.05)] outline-none transition-all focus:border-[#FF5500] focus:ring-2 focus:ring-[#FF5500]/15"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#FF5500] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(255,85,0,0.55)] transition-colors hover:bg-[#E64D00]"
            >
              Start Writing
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </form>
        </motion.div>

        {/* Right Interactive Mascot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center lg:col-span-5"
        >
          <HeroMascot />
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF5500]">
              Built for Speed
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#111111]">
              Everything you need to ship docs faster.
            </h2>
          </div>
          <Link
            href="/editor"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF5500] hover:underline"
          >
            Launch workspace <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                whileHover={{ y: -6, scale: 1.01 }}
                data-cursor="hover"
                className="group rounded-3xl border border-black/8 bg-white p-6 shadow-[0_8px_28px_rgba(17,17,17,0.04)] transition-shadow hover:border-[#FF5500]/40 hover:shadow-[0_16px_36px_rgba(255,85,0,0.1)]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF5500]/10 text-[#FF5500] transition-colors group-hover:bg-[#FF5500] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-extrabold text-[#111111]">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5C5C]">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Starter Templates Section */}
      <section id="templates" className="relative z-10 mx-auto max-w-6xl px-6 py-14">
        <div className="mb-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF5500]">
            Instant Templates
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-[#111111]">
            Start from a clean structure.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TEMPLATES.map((tpl) => (
            <motion.button
              key={tpl.title}
              type="button"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleUseTemplate(tpl.title, tpl.content)}
              className="group flex flex-col justify-between rounded-3xl border border-black/8 bg-white p-6 text-left shadow-[0_8px_28px_rgba(17,17,17,0.04)] transition-all hover:border-[#FF5500] hover:shadow-[0_16px_36px_rgba(255,85,0,0.12)]"
            >
              <div>
                <span className="inline-block rounded-full bg-[#111111] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white group-hover:bg-[#FF5500] transition-colors">
                  {tpl.badge}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#111111]">
                  {tpl.title}
                </h3>
                <p className="mt-2 text-sm text-[#5C5C5C]">{tpl.desc}</p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-[#FF5500]">
                Open in Editor
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Shortcuts Strip & Footer */}
      <section id="shortcuts" className="relative z-10 mx-auto max-w-6xl px-6 pb-16 pt-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#111111] p-8 text-white sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FF5500] text-white">
              <Keyboard className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold">
                Keyboard-first workflow
              </h3>
              <p className="text-sm text-zinc-400">
                Use <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">Ctrl+B</kbd>{" "}
                <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">Ctrl+I</kbd>{" "}
                and <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">Ctrl+S</kbd>{" "}
                to format and download `.md` instantly.
              </p>
            </div>
          </div>

          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Link
              href="/editor"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#FF5500] px-6 py-3 text-sm font-bold text-white hover:bg-[#E64D00] transition-colors"
            >
              Launch MarkFlow
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

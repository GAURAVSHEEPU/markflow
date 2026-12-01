"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Sparkles, PanelLeftClose } from "lucide-react";
import { MarkFlowDocument } from "@/types/document";
import { DocumentCard } from "./DocumentCard";

interface SidebarProps {
  documents: MarkFlowDocument[];
  activeDocId: string;
  isOpen: boolean;
  onCloseMobile: () => void;
  onSelectDoc: (id: string) => void;
  onCreateDoc: () => void;
  onRenameDoc: (id: string, newTitle: string) => void;
  onDeleteDoc: (id: string) => void;
}

export function Sidebar({
  documents,
  activeDocId,
  isOpen,
  onCloseMobile,
  onSelectDoc,
  onCreateDoc,
  onRenameDoc,
  onDeleteDoc,
}: SidebarProps) {
  const [query, setQuery] = useState("");

  const filteredDocs = documents.filter((d) =>
    d.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.aside
          key="sidebar"
          initial={{ width: 0, opacity: 0, x: -16 }}
          animate={{ width: 280, opacity: 1, x: 0 }}
          exit={{ width: 0, opacity: 0, x: -16 }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          className="fixed inset-y-0 left-0 z-40 flex h-full shrink-0 flex-col overflow-hidden p-3 lg:static lg:z-auto"
        >
          <div className="surface-panel flex h-full w-[256px] flex-col rounded-3xl p-3.5 shadow-sm">
            {/* Brand Header linking back to Landing Page */}
            <div className="flex items-center justify-between px-1 pb-3">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#111111] text-white shadow-sm transition-transform group-hover:scale-105">
                  <Sparkles className="h-4 w-4 text-[#FF5500]" />
                </div>
                <span className="text-base font-extrabold tracking-tight text-[var(--text-primary)]">
                  Mark<span className="text-[#FF5500]">Flow</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={onCloseMobile}
                className="rounded-xl p-1.5 text-[var(--text-muted)] hover:bg-black/5 hover:text-[var(--text-primary)] transition-colors lg:hidden"
                title="Close sidebar"
              >
                <PanelLeftClose className="h-4 w-4" />
              </button>
            </div>

            {/* New Document Orange CTA */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={onCreateDoc}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent-orange)] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_6px_20px_-4px_rgba(255,85,0,0.45)] transition-colors hover:bg-[var(--accent-orange-hover)]"
            >
              <Plus className="h-4 w-4 stroke-[2.5]" />
              New Document
            </motion.button>

            {/* Search Filter */}
            <div className="relative mt-3">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter documents..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/[0.03] py-1.5 pl-8 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--border-accent)] transition-colors"
              />
            </div>

            {/* Document List */}
            <div className="mt-3 flex items-center justify-between px-1 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
              <span>Documents</span>
              <span>{filteredDocs.length}</span>
            </div>

            <div className="mt-2 flex-1 space-y-2 overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {filteredDocs.map((doc) => (
                  <DocumentCard
                    key={doc.id}
                    doc={doc}
                    isActive={doc.id === activeDocId}
                    canDelete={documents.length > 1}
                    onSelect={() => onSelectDoc(doc.id)}
                    onRename={(newTitle) => onRenameDoc(doc.id, newTitle)}
                    onDelete={() => onDeleteDoc(doc.id)}
                  />
                ))}
              </AnimatePresence>
              {filteredDocs.length === 0 && (
                <p className="py-6 text-center text-xs text-[var(--text-muted)]">
                  No matching documents
                </p>
              )}
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, FileText, Clock } from "lucide-react";
import { MarkFlowDocument } from "@/types/document";
import { DocumentCard } from "./DocumentCard";

interface FloatingDocMenuProps {
  documents: MarkFlowDocument[];
  activeDoc: MarkFlowDocument;
  onSelectDoc: (id: string) => void;
  onCreateDoc: () => void;
  onRenameDoc: (id: string, newTitle: string) => void;
  onDeleteDoc: (id: string) => void;
}

export function FloatingDocMenu({
  documents,
  activeDoc,
  onSelectDoc,
  onCreateDoc,
  onRenameDoc,
  onDeleteDoc,
}: FloatingDocMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filteredDocs = documents.filter((d) =>
    d.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  const createdDate = new Date(activeDoc.createdAt).toLocaleDateString([], {
    month: "short",
    day: "numeric",
  });

  return (
    <div className="fixed bottom-16 right-5 z-40 flex flex-col items-end gap-3">
      {/* Animated Floating Popover Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="floating-doc-panel"
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="surface-panel w-[320px] sm:w-[350px] origin-bottom-right rounded-3xl p-4 shadow-[0_20px_50px_rgba(17,17,17,0.18)]"
          >
            {/* Header & Active Doc Details */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#111111] text-white">
                  <FileText className="h-4 w-4 text-[#FF5500]" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-[var(--text-primary)]">
                    {activeDoc.title}
                  </p>
                  <p className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
                    <Clock className="h-2.5 w-2.5" />
                    Created {createdDate} · {documents.length} total{" "}
                    {documents.length === 1 ? "doc" : "docs"}
                  </p>
                </div>
              </div>
            </div>

            {/* New Document CTA */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                onCreateDoc();
                setIsOpen(false);
              }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent-orange)] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_8px_20px_-4px_rgba(255,85,0,0.45)] transition-colors hover:bg-[var(--accent-orange-hover)]"
            >
              <Plus className="h-4 w-4 stroke-[2.5]" />
              New Document
            </motion.button>

            {/* Filter Input */}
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
            <div className="mt-3 max-h-[260px] space-y-2 overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {filteredDocs.map((doc) => (
                  <DocumentCard
                    key={doc.id}
                    doc={doc}
                    isActive={doc.id === activeDoc.id}
                    canDelete={documents.length > 1}
                    onSelect={() => {
                      onSelectDoc(doc.id);
                      setIsOpen(false);
                    }}
                    onRename={(newTitle) => onRenameDoc(doc.id, newTitle)}
                    onDelete={() => onDeleteDoc(doc.id)}
                  />
                ))}
              </AnimatePresence>
              {filteredDocs.length === 0 && (
                <p className="py-5 text-center text-xs text-[var(--text-muted)]">
                  No matching documents
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Plus (+) Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        aria-label={isOpen ? "Close documents menu" : "Open documents and new doc menu"}
        title="Documents & New Doc"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-orange)] text-white shadow-[0_12px_28px_-4px_rgba(255,85,0,0.6)] transition-colors hover:bg-[var(--accent-orange-hover)]"
      >
        {/* Subtle pulsing halo when closed */}
        {!isOpen && (
          <span className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[var(--accent-orange)] opacity-40" />
        )}
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ type: "spring", stiffness: 360, damping: 22 }}
        >
          <Plus className="h-6 w-6 stroke-[2.5]" />
        </motion.div>
      </motion.button>
    </div>
  );
}

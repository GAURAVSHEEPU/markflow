"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Pencil, Trash2, Check, X } from "lucide-react";
import { MarkFlowDocument } from "@/types/document";

interface DocumentCardProps {
  doc: MarkFlowDocument;
  isActive: boolean;
  canDelete: boolean;
  onSelect: () => void;
  onRename: (newTitle: string) => void;
  onDelete: () => void;
}

export function DocumentCard({
  doc,
  isActive,
  canDelete,
  onSelect,
  onRename,
  onDelete,
}: DocumentCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(doc.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraftTitle(doc.title);
  }, [doc.title]);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const commitRename = () => {
    const trimmed = draftTitle.trim();
    if (trimmed && trimmed !== doc.title) {
      onRename(trimmed);
    } else {
      setDraftTitle(doc.title);
    }
    setIsEditing(false);
  };

  const formattedTime = new Date(doc.updatedAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const previewSnippet =
    doc.content
      .replace(/[#>*`_\-\[\]]+/g, " ")
      .trim()
      .slice(0, 56) || "Empty document...";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -16, scale: 0.95 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      whileHover={{ y: -2 }}
      data-cursor="hover"
      onClick={() => {
        if (!isEditing) onSelect();
      }}
      className={`group relative cursor-pointer rounded-2xl p-3 transition-all duration-200 ${
        isActive
          ? "surface-panel border-[var(--border-accent)] shadow-[0_8px_22px_-6px_rgba(255,85,0,0.2)]"
          : "surface-panel hover:bg-[var(--bg-surface-hover)]"
      }`}
    >
      {isActive && (
        <motion.div
          layoutId="activeDocIndicator"
          className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-[var(--accent-orange)]"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}

      <div className="flex items-start justify-between gap-2 pl-1.5">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <div
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
              isActive
                ? "bg-[var(--accent-orange)] text-white"
                : "bg-black/5 text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
          </div>

          {isEditing ? (
            <div
              className="flex items-center gap-1 flex-1 min-w-0"
              onClick={(e) => e.stopPropagation()}
            >
              <input
                ref={inputRef}
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitRename();
                  if (e.key === "Escape") {
                    setDraftTitle(doc.title);
                    setIsEditing(false);
                  }
                }}
                onBlur={commitRename}
                className="w-full rounded-md bg-black/5 px-2 py-0.5 text-xs font-semibold text-[var(--text-primary)] outline-none ring-1 ring-[var(--accent-orange)]"
              />
              <button
                type="button"
                onClick={commitRename}
                className="p-0.5 text-[var(--accent-orange)] hover:opacity-80"
                title="Save name"
              >
                <Check className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraftTitle(doc.title);
                  setIsEditing(false);
                }}
                className="p-0.5 text-[var(--text-muted)] hover:text-red-500"
                title="Cancel"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-[var(--text-primary)]">
                {doc.title}
              </p>
              <p className="truncate text-[11px] text-[var(--text-muted)] mt-0.5">
                {previewSnippet}
              </p>
            </div>
          )}
        </div>

        {!isEditing && (
          <div
            className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-black/5 hover:text-[var(--text-primary)] transition-colors"
              title="Rename document"
            >
              <Pencil className="h-3 w-3" />
            </button>
            {canDelete && (
              <button
                type="button"
                onClick={onDelete}
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-red-500/10 hover:text-red-500 transition-colors"
                title="Delete document"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            )}
          </div>
        )}
      </div>

      <div className="mt-2 flex items-center justify-between pl-1.5 text-[10px] text-[var(--text-muted)]">
        <span>Updated {formattedTime}</span>
        <span className="font-mono opacity-75">.md</span>
      </div>
    </motion.div>
  );
}

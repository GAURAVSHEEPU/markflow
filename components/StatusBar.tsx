"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, Type, AlignLeft, HardDrive } from "lucide-react";
import { SaveStatus } from "@/types/document";

interface StatusBarProps {
  words: number;
  characters: number;
  readingTimeMinutes: number;
  saveStatus: SaveStatus;
}

export function StatusBar({
  words,
  characters,
  readingTimeMinutes,
  saveStatus,
}: StatusBarProps) {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.1 }}
      className="surface-panel mx-3 mb-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2 text-xs text-[var(--text-muted)] shadow-sm"
    >
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-1.5">
          <AlignLeft className="h-3.5 w-3.5 text-[var(--accent-orange)]" />
          <span className="font-bold text-[var(--text-primary)]">{words}</span>
          <span>{words === 1 ? "word" : "words"}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <Type className="h-3.5 w-3.5 text-[var(--accent-orange)]" />
          <span className="font-bold text-[var(--text-primary)]">
            {characters}
          </span>
          <span>chars</span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-[var(--accent-orange)]" />
          <span className="font-bold text-[var(--text-primary)]">
            {readingTimeMinutes} min
          </span>
          <span>read</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden md:inline-block text-[11px] opacity-80">
          Shortcuts:{" "}
          <kbd className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-[10px]">
            Ctrl+B
          </kbd>{" "}
          <kbd className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-[10px]">
            Ctrl+I
          </kbd>{" "}
          <kbd className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-[10px]">
            Ctrl+S
          </kbd>
        </span>

        <div className="flex items-center gap-2 rounded-full bg-black/[0.04] px-3 py-1 border border-[var(--border-subtle)]">
          <span className="relative flex h-2 w-2">
            {saveStatus === "saved" && (
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
            )}
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${
                saveStatus === "saving"
                  ? "bg-[var(--accent-orange)] animate-pulse"
                  : "bg-emerald-500"
              }`}
            />
          </span>
          <HardDrive className="h-3 w-3 opacity-75" />
          <span className="text-[11px] font-bold text-[var(--text-primary)]">
            {saveStatus === "saving" ? "Saving..." : "Saved locally"}
          </span>
        </div>
      </div>
    </motion.footer>
  );
}

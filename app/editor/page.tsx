"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MarkFlowDocument, ThemeMode, ViewMode } from "@/types/document";
import {
  createDocument,
  loadActiveDocId,
  loadDocuments,
  loadTheme,
  saveActiveDocId,
  saveTheme,
} from "@/lib/storage";
import { getDocumentStats, renderMarkdown } from "@/lib/markdown";
import { copyToClipboard, downloadMarkdown } from "@/lib/export";
import { useAutoSave } from "@/hooks/useAutoSave";
import { Toolbar } from "@/components/Toolbar";
import { Editor, EditorHandle, FormatAction } from "@/components/Editor";
import { Preview } from "@/components/Preview";
import { StatusBar } from "@/components/StatusBar";
import { FloatingDocMenu } from "@/components/FloatingDocMenu";

export default function EditorPage() {
  const [documents, setDocuments] = useState<MarkFlowDocument[]>([]);
  const [activeDocId, setActiveDocId] = useState<string>("");
  const [isHydrated, setIsHydrated] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [viewMode, setViewMode] = useState<ViewMode>("split");

  const editorRef = useRef<EditorHandle>(null);

  useEffect(() => {
    const loadedDocs = loadDocuments();
    const savedActiveId = loadActiveDocId();
    const savedTheme = loadTheme();

    const validActive =
      loadedDocs.find((d) => d.id === savedActiveId)?.id || loadedDocs[0]?.id || "";

    setDocuments(loadedDocs);
    setActiveDocId(validActive);
    setTheme(savedTheme);

    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setViewMode("editor");
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    saveTheme(theme);
  }, [theme, isHydrated]);

  useEffect(() => {
    if (isHydrated && activeDocId) {
      saveActiveDocId(activeDocId);
    }
  }, [activeDocId, isHydrated]);

  const saveStatus = useAutoSave(documents, isHydrated);

  const activeDoc = useMemo(
    () => documents.find((d) => d.id === activeDocId) || documents[0],
    [documents, activeDocId]
  );

  const stats = useMemo(
    () => getDocumentStats(activeDoc?.content || ""),
    [activeDoc?.content]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();
      if (key === "s") {
        e.preventDefault();
        if (activeDoc) {
          downloadMarkdown(activeDoc.title, activeDoc.content);
        }
      } else if (key === "b") {
        e.preventDefault();
        editorRef.current?.applyFormat("bold");
      } else if (key === "i") {
        e.preventDefault();
        editorRef.current?.applyFormat("italic");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeDoc]);

  const handleCreateDoc = () => {
    const newDoc = createDocument(
      `Untitled ${documents.length + 1}`,
      `# Untitled ${documents.length + 1}\n\nStart writing...\n`
    );
    setDocuments((prev) => [newDoc, ...prev]);
    setActiveDocId(newDoc.id);
  };

  const handleRenameDoc = (id: string, newTitle: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === id ? { ...doc, title: newTitle, updatedAt: Date.now() } : doc
      )
    );
  };

  const handleDeleteDoc = (id: string) => {
    setDocuments((prev) => {
      if (prev.length <= 1) return prev;
      const remaining = prev.filter((d) => d.id !== id);
      if (id === activeDocId && remaining[0]) {
        setActiveDocId(remaining[0].id);
      }
      return remaining;
    });
  };

  const handleContentChange = (newContent: string) => {
    if (!activeDoc) return;
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === activeDoc.id
          ? { ...doc, content: newContent, updatedAt: Date.now() }
          : doc
      )
    );
  };

  const handleTitleChange = (newTitle: string) => {
    if (!activeDoc) return;
    handleRenameDoc(activeDoc.id, newTitle);
  };

  const handleFormat = (action: FormatAction) => {
    if (viewMode === "preview") {
      setViewMode("split");
      window.setTimeout(() => editorRef.current?.applyFormat(action), 80);
      return;
    }
    editorRef.current?.applyFormat(action);
  };

  if (!isHydrated || !activeDoc) {
    return (
      <div className="bg-dot-grid relative flex h-screen w-screen items-center justify-center bg-[var(--bg-canvas)]">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-3"
        >
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-[var(--accent-orange)] border-t-transparent" />
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
            Opening MarkFlow...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-dot-grid relative flex h-screen w-screen overflow-hidden bg-[var(--bg-canvas)]">
      {/* Subtle Warm Radial Accent */}
      <div className="pointer-events-none fixed -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-[var(--bg-radial)] blur-[130px]" />

      {/* Full-Width Workspace (No Sidebar) */}
      <div className="relative z-10 flex flex-1 flex-col min-w-0 h-full">
        <Toolbar
          title={activeDoc.title}
          theme={theme}
          viewMode={viewMode}
          onTitleChange={handleTitleChange}
          onFormat={handleFormat}
          onViewModeChange={setViewMode}
          onToggleTheme={() =>
            setTheme((prev) => (prev === "dark" ? "light" : "dark"))
          }
          onCopyMarkdown={async () => {
            await copyToClipboard(activeDoc.content);
          }}
          onCopyHtml={async () => {
            await copyToClipboard(renderMarkdown(activeDoc.content));
          }}
          onDownload={() =>
            downloadMarkdown(activeDoc.title, activeDoc.content)
          }
        />

        <main className="flex-1 min-h-0 p-3">
          <div
            className={`grid h-full gap-3 ${
              viewMode === "split"
                ? "grid-cols-1 lg:grid-cols-2"
                : "grid-cols-1"
            }`}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {(viewMode === "editor" || viewMode === "split") && (
                <motion.div
                  key="editor-pane"
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="h-full min-h-0"
                >
                  <Editor
                    ref={editorRef}
                    docId={activeDoc.id}
                    value={activeDoc.content}
                    theme={theme}
                    onChange={handleContentChange}
                  />
                </motion.div>
              )}

              {(viewMode === "preview" || viewMode === "split") && (
                <motion.div
                  key="preview-pane"
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="h-full min-h-0"
                >
                  <Preview content={activeDoc.content} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>

        <StatusBar
          words={stats.words}
          characters={stats.characters}
          readingTimeMinutes={stats.readingTimeMinutes}
          saveStatus={saveStatus}
        />
      </div>

      {/* Bottom-Right Floating (+) Documents & New Doc Menu */}
      <FloatingDocMenu
        documents={documents}
        activeDoc={activeDoc}
        onSelectDoc={setActiveDocId}
        onCreateDoc={handleCreateDoc}
        onRenameDoc={handleRenameDoc}
        onDeleteDoc={handleDeleteDoc}
      />
    </div>
  );
}

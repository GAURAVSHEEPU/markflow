"use client";

import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { EditorState, Compartment } from "@codemirror/state";
import {
  EditorView,
  keymap,
  lineNumbers,
  highlightActiveLine,
  highlightActiveLineGutter,
  placeholder,
} from "@codemirror/view";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { markdown } from "@codemirror/lang-markdown";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { tags } from "@lezer/highlight";
import { Code2, Hash } from "lucide-react";
import { ThemeMode } from "@/types/document";

export type FormatAction =
  | "h1"
  | "h2"
  | "h3"
  | "bold"
  | "italic"
  | "strikethrough"
  | "ul"
  | "ol"
  | "link"
  | "image"
  | "quote"
  | "code"
  | "table"
  | "hr";

export interface EditorHandle {
  applyFormat: (action: FormatAction) => void;
  focus: () => void;
}

interface EditorProps {
  docId: string;
  value: string;
  theme: ThemeMode;
  onChange: (value: string) => void;
}

const darkHighlightStyle = HighlightStyle.define([
  { tag: tags.heading, color: "#FF6A1F", fontWeight: "700" },
  { tag: tags.strong, color: "#FFFFFF", fontWeight: "700" },
  { tag: tags.emphasis, color: "#E4E4E7", fontStyle: "italic" },
  { tag: tags.strikethrough, textDecoration: "line-through", color: "#71717A" },
  { tag: tags.link, color: "#FF6A1F", textDecoration: "underline" },
  { tag: tags.url, color: "#93C5FD" },
  { tag: tags.monospace, color: "#FDBA74" },
  { tag: tags.quote, color: "#A1A1AA", fontStyle: "italic" },
  { tag: tags.list, color: "#FF6A1F" },
]);

const lightHighlightStyle = HighlightStyle.define([
  { tag: tags.heading, color: "#FF5500", fontWeight: "700" },
  { tag: tags.strong, color: "#111111", fontWeight: "700" },
  { tag: tags.emphasis, color: "#27272A", fontStyle: "italic" },
  { tag: tags.strikethrough, textDecoration: "line-through", color: "#71717A" },
  { tag: tags.link, color: "#FF5500", textDecoration: "underline" },
  { tag: tags.url, color: "#2563EB" },
  { tag: tags.monospace, color: "#C2410C" },
  { tag: tags.quote, color: "#5C5C5C", fontStyle: "italic" },
  { tag: tags.list, color: "#FF5500" },
]);

function buildThemeExtension(theme: ThemeMode) {
  const isDark = theme === "dark";
  return [
    EditorView.theme(
      {
        "&": {
          height: "100%",
          fontSize: "14px",
          backgroundColor: "transparent",
          color: isDark ? "#FAF8F5" : "#111111",
        },
        ".cm-content": {
          fontFamily: "var(--font-mono), monospace",
          padding: "16px 12px",
          caretColor: "#FF5500",
          lineHeight: "1.7",
        },
        ".cm-scroller": {
          overflow: "auto",
          fontFamily: "var(--font-mono), monospace",
        },
        ".cm-gutters": {
          backgroundColor: "transparent",
          color: isDark ? "rgba(161, 161, 170, 0.45)" : "rgba(17, 17, 17, 0.35)",
          border: "none",
          paddingLeft: "6px",
        },
        ".cm-activeLine": {
          backgroundColor: isDark
            ? "rgba(255, 85, 0, 0.06)"
            : "rgba(255, 85, 0, 0.045)",
        },
        ".cm-activeLineGutter": {
          backgroundColor: "transparent",
          color: "#FF5500",
          fontWeight: "600",
        },
        "&.cm-focused .cm-cursor": {
          borderLeftColor: "#FF5500",
          borderLeftWidth: "2px",
        },
        "&.cm-focused .cm-selectionBackground, ::selection": {
          backgroundColor: isDark
            ? "rgba(255, 85, 0, 0.25)"
            : "rgba(255, 85, 0, 0.18)",
        },
        "&.cm-focused": {
          outline: "none",
        },
      },
      { dark: isDark }
    ),
    syntaxHighlighting(isDark ? darkHighlightStyle : lightHighlightStyle),
  ];
}

export const Editor = forwardRef<EditorHandle, EditorProps>(function Editor(
  { docId, value, theme, onChange },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  const themeCompartment = useRef(new Compartment());
  const lineNumCompartment = useRef(new Compartment());
  const [showLineNumbers, setShowLineNumbers] = useState(true);

  onChangeRef.current = onChange;

  useEffect(() => {
    if (!containerRef.current) return;

    const state = EditorState.create({
      doc: value,
      extensions: [
        lineNumCompartment.current.of(showLineNumbers ? lineNumbers() : []),
        history(),
        highlightActiveLine(),
        highlightActiveLineGutter(),
        markdown(),
        EditorView.lineWrapping,
        placeholder("Start writing Markdown here..."),
        keymap.of([...defaultKeymap, ...historyKeymap]),
        themeCompartment.current.of(buildThemeExtension(theme)),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current(update.state.doc.toString());
          }
        }),
      ],
    });

    const view = new EditorView({
      state,
      parent: containerRef.current,
    });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [docId]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current !== value) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: value },
      });
    }
  }, [value]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: themeCompartment.current.reconfigure(buildThemeExtension(theme)),
    });
  }, [theme]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: lineNumCompartment.current.reconfigure(
        showLineNumbers ? lineNumbers() : []
      ),
    });
  }, [showLineNumbers]);

  useImperativeHandle(ref, () => ({
    focus: () => viewRef.current?.focus(),
    applyFormat: (action: FormatAction) => {
      const view = viewRef.current;
      if (!view) return;

      const { from, to } = view.state.selection.main;
      const selected = view.state.sliceDoc(from, to);

      const wrap = (prefix: string, suffix: string, fallback: string) => {
        const text = selected || fallback;
        const insert = `${prefix}${text}${suffix}`;
        view.dispatch({
          changes: { from, to, insert },
          selection: {
            anchor: from + prefix.length,
            head: from + prefix.length + text.length,
          },
        });
      };

      const insertLinePrefix = (prefix: string, fallback: string) => {
        const line = view.state.doc.lineAt(from);
        const text = selected || fallback;
        if (selected) {
          const prefixed = selected
            .split("\n")
            .map((l) => `${prefix}${l}`)
            .join("\n");
          view.dispatch({
            changes: { from, to, insert: prefixed },
            selection: { anchor: from, head: from + prefixed.length },
          });
        } else {
          const atLineStart = from === line.from;
          const insert = `${atLineStart ? "" : "\n"}${prefix}${text}`;
          view.dispatch({
            changes: { from, to, insert },
            selection: {
              anchor: from + insert.length - text.length,
              head: from + insert.length,
            },
          });
        }
      };

      switch (action) {
        case "h1":
          insertLinePrefix("# ", "Heading 1");
          break;
        case "h2":
          insertLinePrefix("## ", "Heading 2");
          break;
        case "h3":
          insertLinePrefix("### ", "Heading 3");
          break;
        case "bold":
          wrap("**", "**", "bold text");
          break;
        case "italic":
          wrap("*", "*", "italic text");
          break;
        case "strikethrough":
          wrap("~~", "~~", "strikethrough");
          break;
        case "ul":
          insertLinePrefix("- ", "List item");
          break;
        case "ol":
          insertLinePrefix("1. ", "List item");
          break;
        case "quote":
          insertLinePrefix("> ", "Blockquote");
          break;
        case "link": {
          const label = selected || "link text";
          const insert = `[${label}](https://example.com)`;
          view.dispatch({
            changes: { from, to, insert },
            selection: {
              anchor: from + label.length + 3,
              head: from + insert.length - 1,
            },
          });
          break;
        }
        case "image": {
          const alt = selected || "alt text";
          const insert = `![${alt}](https://placehold.co/600x400)`;
          view.dispatch({
            changes: { from, to, insert },
            selection: {
              anchor: from + alt.length + 4,
              head: from + insert.length - 1,
            },
          });
          break;
        }
        case "code": {
          const codeBody = selected || "// Write code here";
          const insert = `\n\`\`\`typescript\n${codeBody}\n\`\`\`\n`;
          view.dispatch({
            changes: { from, to, insert },
            selection: {
              anchor: from + 15,
              head: from + 15 + codeBody.length,
            },
          });
          break;
        }
        case "table": {
          const tableSnippet = `\n| Column 1 | Column 2 |\n| :--- | :--- |\n| Cell 1 | Cell 2 |\n`;
          view.dispatch({
            changes: { from, to, insert: tableSnippet },
            selection: { anchor: from + tableSnippet.length },
          });
          break;
        }
        case "hr": {
          const hrSnippet = `\n---\n`;
          view.dispatch({
            changes: { from, to, insert: hrSnippet },
            selection: { anchor: from + hrSnippet.length },
          });
          break;
        }
      }

      view.focus();
    },
  }));

  return (
    <div className="surface-panel flex h-full flex-col overflow-hidden rounded-3xl shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-[var(--accent-orange)]" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
            Markdown Editor
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowLineNumbers((prev) => !prev)}
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
            showLineNumbers
              ? "bg-[var(--accent-orange)]/10 text-[var(--accent-orange)] border border-[var(--border-accent)]"
              : "bg-black/5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          }`}
          title="Toggle line numbers"
        >
          <Hash className="h-3 w-3" />
          Lines
        </button>
      </div>

      <div ref={containerRef} className="flex-1 overflow-hidden" />
    </div>
  );
});

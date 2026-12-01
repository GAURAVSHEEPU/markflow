import { MarkFlowDocument, ThemeMode } from "@/types/document";

const DOCS_KEY = "markflow_documents_v1";
const ACTIVE_ID_KEY = "markflow_active_doc_v1";
const THEME_KEY = "markflow_theme_v2";

export const WELCOME_MARKDOWN = `# Welcome to MarkFlow

> **Write Markdown. See it come alive.**  
> A sleek, real-time workspace for READMEs, technical notes, and structured writing.

## Quick Highlights

- **Live Split-Screen Preview** — Instant formatting as you type.
- **Formatting Toolbar** — Insert headings, lists, links, tables, and code without memorizing syntax.
- **Local Auto-Save** — Everything is persisted automatically in your browser \`localStorage\`.
- **One-Click Export** — Download as \`.md\`, copy raw Markdown, or copy rendered HTML.

---

## Code & Syntax Example

\`\`\`typescript
interface MarkFlowDoc {
  title: string;
  autoSaved: boolean;
  theme: "emerald-dark" | "crisp-light";
}

const publish = (doc: MarkFlowDoc) => {
  console.log(\`Exporting \${doc.title}...\`);
};
\`\`\`

## Feature Checklist

| Feature | Status | Shortcut / Action |
| :--- | :--- | :--- |
| Headings & Lists | Ready | Toolbar or \`#\`, \`-\` |
| Tables & Quotes | Ready | Toolbar insert |
| Auto-Save | Active | Automatic (\`localStorage\`) |
| Export \`.md\` | Ready | Top-right **Download** button |

Start editing here or click **+ New Document** in the sidebar!
`;

export function createDocument(
  title = "Untitled Document",
  content = ""
): MarkFlowDocument {
  const now = Date.now();
  return {
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `doc_${now}_${Math.random().toString(36).slice(2, 8)}`,
    title,
    content,
    createdAt: now,
    updatedAt: now,
  };
}

export function loadDocuments(): MarkFlowDocument[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(DOCS_KEY);
    if (!raw) {
      const welcome = createDocument("Welcome to MarkFlow", WELCOME_MARKDOWN);
      localStorage.setItem(DOCS_KEY, JSON.stringify([welcome]));
      return [welcome];
    }
    const parsed = JSON.parse(raw) as MarkFlowDocument[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const fresh = createDocument("Untitled Document", "");
      return [fresh];
    }
    return parsed;
  } catch {
    return [createDocument("Untitled Document", "")];
  }
}

export function saveDocuments(docs: MarkFlowDocument[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(DOCS_KEY, JSON.stringify(docs));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function loadActiveDocId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACTIVE_ID_KEY);
}

export function saveActiveDocId(id: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACTIVE_ID_KEY, id);
}

export function loadTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";
  const saved = localStorage.getItem(THEME_KEY);
  return saved === "dark" ? "dark" : "light";
}

export function saveTheme(theme: ThemeMode): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(THEME_KEY, theme);
}

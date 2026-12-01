# MarkFlow

**Write Your Markdown Alive.**

MarkFlow is a browser-based Markdown workspace built with Next.js, TypeScript, CodeMirror 6, and Framer Motion. It pairs an animated landing page with a full-width, real-time split-screen Markdown editor, visual formatting toolbar, local `localStorage` auto-save, and one-click export.

---

## Features

- **Landing Page & Quick Start (`/`)**
  - Interactive 3D-tilt robotic mascot and custom spring-animated cursor hover effects.
  - Quick-start document creator and one-click starter templates (**Project README**, **Study & Lecture Notes**, **API Reference**).
- **Split-Screen Markdown Workspace (`/editor`)**
  - **CodeMirror 6 Editor:** Syntax highlighting for Markdown, toggleable line numbers, and keyboard shortcuts.
  - **Real-Time Preview:** GitHub-Flavored Markdown (GFM) rendering via `marked` with XSS sanitization via `DOMPurify`.
  - **View Modes:** Smoothly switch between `Editor`, `Split`, and `Preview` modes.
- **Formatting Toolbar**
  - Insert `H1`, `H2`, `H3`, **Bold**, *Italic*, ~~Strikethrough~~, bulleted/numbered lists, links, images, blockquotes, code blocks, tables, and horizontal rules without memorizing syntax.
- **Floating Document Manager (`+` Menu)**
  - Bottom-right animated `+` button opens a floating popover to create, filter, switch, rename, or delete documents and view document details.
- **Local Auto-Save & Export**
  - Automatic debounced saving to browser `localStorage` with live `Saved locally` / `Saving...` status.
  - Live word count, character count, and reading time estimate.
  - Download as `.md`, copy raw Markdown, or copy rendered HTML.
  - Light (warm cream & orange) and dark theme toggle.

---

## Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **Next.js 16 (App Router) + TypeScript** | Application framework and routing (`/`, `/editor`) |
| **Tailwind CSS v4 + `@tailwindcss/typography`** | Styling, responsive layout, and Markdown preview typography |
| **CodeMirror 6** | Markdown editing, syntax highlighting, and selection formatting |
| **Marked + DOMPurify** | GFM Markdown-to-HTML parsing and HTML sanitization |
| **Framer Motion** | Page animations, view-mode transitions, mascot tilt, and cursor effects |
| **Lucide React** | Toolbar and UI icons |

---

## Project Structure

```text
markflow/
├── app/
│   ├── page.tsx               # Landing page (hero, mascot, features, templates)
│   ├── layout.tsx             # Root layout, Google Fonts, CustomCursor
│   ├── globals.css            # Design tokens, dot-grid background, prose styles
│   └── editor/
│       └── page.tsx           # Full-width Markdown editor workspace
├── components/
│   ├── CustomCursor.tsx       # Spring-animated cursor ring and hover spotlight
│   ├── DocumentCard.tsx       # Document item with inline rename & delete
│   ├── Editor.tsx             # CodeMirror 6 wrapper with format commands
│   ├── FloatingDocMenu.tsx    # Bottom-right (+) floating document manager
│   ├── HeroMascot.tsx         # Interactive 3D-tilt robotic mascot
│   ├── MarkFlowLogo.tsx       # Robotic character logo mark
│   ├── Preview.tsx            # Sanitized live HTML preview pane
│   ├── StatusBar.tsx          # Word/char/reading-time counters & save status
│   └── Toolbar.tsx            # Top bar, view switcher, formatting & export tools
├── hooks/
│   └── useAutoSave.ts         # Debounced localStorage persistence hook
├── lib/
│   ├── export.ts              # .md file download and clipboard helpers
│   ├── markdown.ts            # marked + DOMPurify rendering & document stats
│   └── storage.ts             # localStorage read/write & starter content
└── types/
    └── document.ts            # TypeScript interfaces & mode types
```

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl + B` / `Cmd + B` | Bold selected text |
| `Ctrl + I` / `Cmd + I` | Italicize selected text |
| `Ctrl + S` / `Cmd + S` | Download active document as `.md` |

---

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

3. **Open in your browser:**
   - Landing page: [http://localhost:3000](http://localhost:3000)
   - Editor workspace: [http://localhost:3000/editor](http://localhost:3000/editor)

4. **Build for production:**

   ```bash
   npm run build
   npm run start
   ```

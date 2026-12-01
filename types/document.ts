export interface MarkFlowDocument {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

export type ViewMode = "split" | "editor" | "preview";
export type ThemeMode = "dark" | "light";
export type SaveStatus = "saved" | "saving";

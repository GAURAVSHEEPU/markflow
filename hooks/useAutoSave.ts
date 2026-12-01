"use client";

import { useEffect, useRef, useState } from "react";
import { MarkFlowDocument, SaveStatus } from "@/types/document";
import { saveDocuments } from "@/lib/storage";

/**
 * Debounces persistence of documents to localStorage and exposes live save status.
 */
export function useAutoSave(
  documents: MarkFlowDocument[],
  isHydrated: boolean,
  delayMs = 450
): SaveStatus {
  const [status, setStatus] = useState<SaveStatus>("saved");
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (!isHydrated) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    setStatus("saving");
    const timer = window.setTimeout(() => {
      saveDocuments(documents);
      setStatus("saved");
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [documents, isHydrated, delayMs]);

  return status;
}

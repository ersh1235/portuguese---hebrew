"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";

/**
 * RTLProvider — watches sourceLanguage in the store and
 * flips the document direction for Hebrew (RTL) users.
 */
export function RTLProvider({ children }: { children: React.ReactNode }) {
  const { sourceLanguage } = useStore();

  useEffect(() => {
    const html = document.documentElement;
    if (sourceLanguage === "he") {
      html.setAttribute("dir", "rtl");
      html.setAttribute("lang", "he");
    } else {
      html.setAttribute("dir", "ltr");
      html.setAttribute("lang", "en");
    }
  }, [sourceLanguage]);

  return <>{children}</>;
}

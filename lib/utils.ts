import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { createHash } from "crypto";
import type { Region, SourceLanguage } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** SHA-256 cache key for TTS audio */
export function audioCacheKey(text: string, region: Region): string {
  return createHash("sha256")
    .update(`${region}:${text}`)
    .digest("hex")
    .slice(0, 32);
}

/** Pick the right translation based on source language */
export function t<T extends { translation_en: string; translation_he: string }>(
  word: T,
  lang: SourceLanguage
): string {
  return lang === "he" ? word.translation_he : word.translation_en;
}

/** Format a date relative to now (due/overdue labels) */
export function relativeDate(dateStr: string): string {
  const diff = new Date(dateStr).getTime() - Date.now();
  const days = Math.ceil(diff / 86_400_000);
  if (days <= 0) return "Due now";
  if (days === 1) return "Due tomorrow";
  return `Due in ${days} days`;
}

/** Clamp a number between min and max */
export function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

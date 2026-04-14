"use client";

import { useAudio } from "@/lib/hooks/useAudio";
import { cn } from "@/lib/utils";
import type { Region } from "@/types";

interface AudioControlsProps {
  text: string;
  region: Region;
  size?: "sm" | "md";
  className?: string;
}

export function AudioControls({ text, region, size = "md", className }: AudioControlsProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <NormalButton text={text} region={region} size={size} />
      <SlowButton text={text} region={region} size={size} />
    </div>
  );
}

function NormalButton({ text, region, size }: { text: string; region: Region; size: "sm" | "md" }) {
  const { speak, isLoading, isPlaying } = useAudio();
  const s = size === "sm" ? 15 : 18;

  return (
    <button
      onClick={(e) => { e.stopPropagation(); speak(text, region, 1.0); }}
      disabled={isLoading}
      title="Play audio"
      className={cn(
        "rounded-xl flex items-center justify-center transition-all duration-200 active:scale-90",
        size === "sm" ? "p-1.5" : "p-2",
        isPlaying
          ? "bg-blue-100 text-blue-600"
          : "bg-white/20 text-white hover:bg-white/30"
      )}
    >
      {isLoading ? <Spinner size={s} /> : <SpeakerIcon size={s} animated={isPlaying} />}
    </button>
  );
}

function SlowButton({ text, region, size }: { text: string; region: Region; size: "sm" | "md" }) {
  const { speak, isLoading, isPlaying } = useAudio();
  const s = size === "sm" ? 13 : 15;

  return (
    <button
      onClick={(e) => { e.stopPropagation(); speak(text, region, 0.5); }}
      disabled={isLoading}
      title="Slow motion (0.5×, pitch-preserved)"
      className={cn(
        "rounded-xl flex items-center justify-center gap-1 transition-all duration-200 active:scale-90",
        size === "sm" ? "px-1.5 py-1" : "px-2 py-1.5",
        isPlaying
          ? "bg-amber-100 text-amber-700"
          : "bg-white/15 text-white/80 hover:bg-white/25"
      )}
    >
      {isLoading ? (
        <Spinner size={s} />
      ) : (
        <>
          <TurtleIcon size={s} />
          <span className="text-[10px] font-bold leading-none">0.5×</span>
        </>
      )}
    </button>
  );
}

// ── Icons ─────────────────────────────────────────────────────────────────────

function SpeakerIcon({ size, animated }: { size: number; animated: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      {animated && <path d="M19.07 4.93a10 10 0 0 1 0 14.14" opacity="0.5" />}
    </svg>
  );
}

function TurtleIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <ellipse cx="12" cy="11" rx="6" ry="5" />
      <circle cx="18.5" cy="10" r="2" />
      <path d="M6 12 Q3 14 2 13" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" fill="none" />
      <path d="M9 15.5 Q8 18 7 17M15 15.5 Q16 18 17 17M9 6.5 Q8 4 7 5M15 6.5 Q16 4 17 5"
        stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" fill="none" />
    </svg>
  );
}

function Spinner({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2.5} strokeLinecap="round"
      style={{ animation: "spin 0.8s linear infinite" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}

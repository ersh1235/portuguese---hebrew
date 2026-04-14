"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { AudioControls } from "./AudioControls";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/i18n/translations";
import { BOX_COLORS, BOX_LABELS } from "@/lib/srs/leitner";
import type { VocabularyWord, UserProgress, Region } from "@/types";

interface FlashcardItemProps {
  word: VocabularyWord;
  progress: UserProgress;
  region: Region;
  autoPlay: boolean;
}

export function FlashcardItem({ word, progress, region, autoPlay: _autoPlay }: FlashcardItemProps) {
  const [flipped, setFlipped] = useState(false);
  const prevFlipped = useRef(false);
  const { sourceLanguage } = useStore();
  const T = useT(sourceLanguage);
  const translation = sourceLanguage === "he" ? word.translation_he : word.translation_en;
  const example = sourceLanguage === "he" ? word.example_he : word.example_en;
  const isPT = region === "PT";

  // Reset when word changes
  useEffect(() => {
    setFlipped(false);
    prevFlipped.current = false;
  }, [word.id]);

  useEffect(() => {
    prevFlipped.current = flipped;
  }, [flipped]);

  const boxColor = BOX_COLORS[progress.leitner_box];
  const boxLabel = BOX_LABELS[progress.leitner_box];

  return (
    <div
      style={{ perspective: "1200px" }}
      className="w-full max-w-sm mx-auto cursor-pointer select-none"
      onClick={() => setFlipped((f) => !f)}
    >
      <motion.div
        className="relative w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
      >
        {/* ── Front: Source language ── */}
        <Face className="bg-white/90 backdrop-blur-sm">
          {/* SRS box indicator */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ background: boxColor }} />
            <span className="text-[11px] text-charcoal/40 font-medium">{boxLabel}</span>
          </div>

          <div className="flex flex-col items-center justify-center h-full gap-3 p-6">
            <span className="text-xs font-semibold text-charcoal/40 uppercase tracking-widest">
              {sourceLanguage === "he" ? "עברית" : "English"}
            </span>
            <p className={cn(
              "font-extrabold text-charcoal text-center leading-tight",
              translation.length > 20 ? "text-2xl" : "text-3xl"
            )}>
              {translation}
            </p>
            <p className="text-sm text-charcoal/40">{T.flashcard.flip}</p>
          </div>
        </Face>

        {/* ── Back: Portuguese ── */}
        <Face
          className="text-white"
          style={{
            background: isPT
              ? "linear-gradient(145deg, #C4533A 0%, #e07a63 100%)"
              : "linear-gradient(145deg, #D4A017 0%, #f0c84a 100%)",
            transform: "rotateY(180deg)",
          }}
        >
          {/* Audio controls */}
          <div
            className="absolute top-4 right-4 flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <AudioControls text={word.word} region={region} />
          </div>

          <div className="flex flex-col items-start justify-center h-full gap-3 p-6">
            <span className="text-xs font-semibold text-white/60 uppercase tracking-widest">
              {isPT ? "Português (PT)" : "Português (BR)"}
            </span>

            <p className="font-extrabold text-3xl leading-tight">{word.word}</p>

            {word.phonetic && (
              <p className="text-sm text-white/70 font-mono">/{word.phonetic}/</p>
            )}

            {/* Example sentence */}
            {word.example_pt && (
              <div
                className="w-full rounded-xl p-3 flex items-start gap-2 mt-1"
                style={{ background: "rgba(0,0,0,0.18)" }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex-1">
                  <p className="text-xs text-white/60 font-semibold mb-0.5 uppercase tracking-wide">
                    {T.flashcard.example}
                  </p>
                  <p className="text-sm text-white/90 italic leading-snug">{word.example_pt}</p>
                  <p className="text-xs text-white/50 mt-0.5">{example}</p>
                </div>
                <AudioControls text={word.example_pt} region={region} size="sm" />
              </div>
            )}

            {/* Tags */}
            {word.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-1">
                {word.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                    style={{ background: "rgba(255,255,255,0.2)" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </Face>
      </motion.div>
    </div>
  );
}

function Face({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={cn(
        "absolute inset-0 rounded-3xl shadow-xl border border-white/20 overflow-hidden",
        className
      )}
      style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", ...style }}
    >
      {children}
    </div>
  );
}

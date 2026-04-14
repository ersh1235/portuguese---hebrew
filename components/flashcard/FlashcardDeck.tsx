"use client";

import { useState, useCallback } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { FlashcardItem } from "./FlashcardItem";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, RotateCcw, PartyPopper } from "lucide-react";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/i18n/translations";
import { processReview } from "@/lib/srs/leitner";
import type { FlashcardSessionItem } from "@/types";

interface FlashcardDeckProps {
  cards: FlashcardSessionItem[];
  autoPlay: boolean;
  onReview?: (vocabId: string, correct: boolean) => Promise<void>;
}

export function FlashcardDeck({ cards, autoPlay, onReview }: FlashcardDeckProps) {
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState<boolean[]>([]);
  const [done, setDone] = useState(false);
  const { sourceLanguage, targetRegion, incrementProgress } = useStore();
  const T = useT(sourceLanguage);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-18, 18]);
  const knowOpacity = useTransform(x, [20, 100], [0, 1]);
  const dontOpacity = useTransform(x, [-100, -20], [1, 0]);

  const advance = useCallback(
    async (correct: boolean) => {
      const card = cards[index];
      if (!card) return;

      const { newBox, nextReviewAt } = processReview(card.progress.leitner_box, correct);
      await onReview?.(card.word.id, correct);

      // Optimistic: log to console if no handler
      console.log(`[SRS] "${card.word.word}" → box ${newBox}, next: ${nextReviewAt.toDateString()}`);

      incrementProgress();
      setAnswered((prev) => [...prev, correct]);

      if (index + 1 >= cards.length) {
        setDone(true);
      } else {
        setIndex((i) => i + 1);
      }

      // Snap card back
      await animate(x, 0, { type: "spring", stiffness: 300, damping: 30 });
    },
    [cards, index, onReview, incrementProgress, x]
  );

  const handleDragEnd = useCallback(
    (_: unknown, info: { offset: { x: number } }) => {
      if (info.offset.x > 80) {
        advance(true);
      } else if (info.offset.x < -80) {
        advance(false);
      } else {
        animate(x, 0, { type: "spring", stiffness: 300, damping: 30 });
      }
    },
    [advance, x]
  );

  if (done) {
    const correctCount = answered.filter(Boolean).length;
    return <DoneScreen total={cards.length} correct={correctCount} T={T} />;
  }

  if (cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <PartyPopper size={40} className="text-gold" />
        <h2 className="text-xl font-bold text-charcoal">{T.flashcard.noCards}</h2>
        <p className="text-charcoal/50 text-sm">{T.flashcard.noCardsSubtitle}</p>
      </div>
    );
  }

  const current = cards[index];
  const progressPct = (index / cards.length) * 100;

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-sm mx-auto px-4">
      {/* Progress bar */}
      <div className="w-full flex items-center gap-3">
        <Progress value={progressPct} className="flex-1 h-1.5" />
        <span className="text-xs text-charcoal/40 font-medium shrink-0">
          {index + 1}/{cards.length}
        </span>
      </div>

      {/* Swipe indicators */}
      <div className="relative w-full" style={{ height: 360 }}>
        {/* Know label */}
        <motion.div
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-10"
          style={{ opacity: knowOpacity }}
        >
          <div className="bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
            <CheckCircle2 size={14} />
            {T.flashcard.swipeRight}
          </div>
        </motion.div>

        {/* Don't know label */}
        <motion.div
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-10"
          style={{ opacity: dontOpacity }}
        >
          <div className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
            <XCircle size={14} />
            {T.flashcard.swipeLeft}
          </div>
        </motion.div>

        {/* Card */}
        <motion.div
          className="absolute inset-0"
          drag="x"
          dragConstraints={{ left: -200, right: 200 }}
          dragElastic={0.15}
          style={{ x, rotate }}
          onDragEnd={handleDragEnd}
        >
          <FlashcardItem
            word={current.word}
            progress={current.progress}
            region={targetRegion}
            autoPlay={autoPlay}
          />
        </motion.div>
      </div>

      {/* Manual buttons */}
      <div className="flex items-center gap-4 w-full">
        <Button
          variant="outline"
          className="flex-1 border-red-200 text-red-500 hover:bg-red-50"
          onClick={() => advance(false)}
        >
          <XCircle size={16} />
          {T.flashcard.swipeLeft}
        </Button>
        <Button
          variant="outline"
          className="flex-1 border-green-200 text-green-600 hover:bg-green-50"
          onClick={() => advance(true)}
        >
          <CheckCircle2 size={16} />
          {T.flashcard.swipeRight}
        </Button>
      </div>

      {/* Swipe hint */}
      <p className="text-xs text-charcoal/30 text-center">
        ← swipe left: don't know · swipe right: know it →
      </p>
    </div>
  );
}

function DoneScreen({ total, correct, T }: { total: number; correct: number; T: ReturnType<typeof useT> }) {
  const pct = Math.round((correct / total) * 100);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center gap-5 py-16 text-center"
    >
      <PartyPopper size={52} className="text-gold animate-float" />
      <h2 className="text-2xl font-extrabold text-charcoal">{T.flashcard.done}</h2>
      <p className="text-charcoal/50">{T.flashcard.doneSubtitle}</p>
      <div className="flex items-center gap-6 mt-2">
        <Stat label="Correct" value={`${correct}/${total}`} color="text-green-600" />
        <Stat label="Score" value={`${pct}%`} color={pct >= 70 ? "text-green-600" : "text-amber-500"} />
      </div>
      <Button
        variant="outline"
        className="mt-2"
        onClick={() => window.location.reload()}
      >
        <RotateCcw size={15} />
        Study Again
      </Button>
    </motion.div>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className={`text-3xl font-black ${color}`}>{value}</span>
      <span className="text-xs text-charcoal/40">{label}</span>
    </div>
  );
}

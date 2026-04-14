"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Volume2, Loader2, ChevronRight, RotateCcw, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AudioControls } from "@/components/flashcard/AudioControls";
import { useStore } from "@/lib/store";
import { useAudio } from "@/lib/hooks/useAudio";
import { cn } from "@/lib/utils";
import type { ConversationQuiz, QuizOption } from "@/lib/data/conversations";

interface ConversationQuizProps {
  quizzes: ConversationQuiz[];
  onComplete?: (score: number, total: number) => void;
}

type AnswerState = "idle" | "correct" | "wrong";

interface RoundResult {
  quizId: string;
  correct: boolean;
  selectedId: string;
}

export function ConversationQuiz({ quizzes, onComplete }: ConversationQuizProps) {
  const { sourceLanguage, targetRegion } = useStore();
  const isHe = sourceLanguage === "he";

  const [quizIndex, setQuizIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>("idle");
  const [results, setResults] = useState<RoundResult[]>([]);
  const [done, setDone] = useState(false);

  const quiz = quizzes[quizIndex];

  // ── Handle option selection ────────────────────────────────────────────────
  const handleSelect = useCallback((opt: QuizOption) => {
    if (answerState !== "idle") return; // already answered
    setSelected(opt.id);
    setAnswerState(opt.isCorrect ? "correct" : "wrong");
    setResults((prev) => [
      ...prev,
      { quizId: quiz.id, correct: opt.isCorrect, selectedId: opt.id },
    ]);
  }, [answerState, quiz.id]);

  // ── Advance to next quiz ──────────────────────────────────────────────────
  const handleNext = useCallback(() => {
    if (quizIndex + 1 >= quizzes.length) {
      setDone(true);
      const correct = results.filter((r) => r.correct).length;
      onComplete?.(correct, quizzes.length);
    } else {
      setQuizIndex((i) => i + 1);
      setSelected(null);
      setAnswerState("idle");
    }
  }, [quizIndex, quizzes.length, results, onComplete]);

  // ── Restart ───────────────────────────────────────────────────────────────
  const handleRestart = useCallback(() => {
    setQuizIndex(0);
    setSelected(null);
    setAnswerState("idle");
    setResults([]);
    setDone(false);
  }, []);

  if (!quiz) return null;

  const correctCount = results.filter((r) => r.correct).length;

  // ── Done screen ───────────────────────────────────────────────────────────
  if (done) {
    const pct = Math.round((correctCount / quizzes.length) * 100);
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-6 py-8 text-center"
      >
        <Trophy size={56} className="text-gold" />
        <div>
          <p className="text-3xl font-black text-charcoal">{pct}%</p>
          <p className="text-charcoal/60 mt-1">
            {isHe
              ? `${correctCount} מתוך ${quizzes.length} תשובות נכונות`
              : `${correctCount} out of ${quizzes.length} correct`}
          </p>
        </div>
        <div className={cn(
          "rounded-2xl px-6 py-4 text-lg font-bold",
          pct >= 80 ? "bg-green-100 text-green-700" :
          pct >= 50 ? "bg-amber-100 text-amber-700" :
          "bg-red-100 text-red-600"
        )}>
          {pct >= 80
            ? (isHe ? "מצוין! הפורטוגלית שלך זורמת 🎉" : "Excellent! Your Portuguese is flowing! 🎉")
            : pct >= 50
            ? (isHe ? "טוב מאוד! המשך להתאמן 💪" : "Good job! Keep practising 💪")
            : (isHe ? "המשך להתאמן — זה בא עם הזמן 🌱" : "Keep at it — it comes with time 🌱")}
        </div>
        <Button variant="terracotta" onClick={handleRestart} className="gap-2">
          <RotateCcw size={16} />
          {isHe ? "שחק שוב" : "Play again"}
        </Button>
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={quiz.id}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -30 }}
        className="space-y-5"
      >
        {/* Progress bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-charcoal/40 font-medium">
            <span>{isHe ? `שאלה ${quizIndex + 1} מתוך ${quizzes.length}` : `Question ${quizIndex + 1} of ${quizzes.length}`}</span>
            <span className="flex items-center gap-1">
              <CheckCircle2 size={12} className="text-green-500" />
              {correctCount}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-charcoal/10 overflow-hidden">
            <motion.div
              className="h-full bg-terracotta rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((quizIndex) / quizzes.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        {/* Category badge */}
        <div className="flex items-center gap-2">
          <span className="text-xl">{quiz.emoji}</span>
          <span className="text-xs font-bold text-charcoal/50 uppercase tracking-wide">
            {isHe ? quiz.category_he : quiz.category}
          </span>
          <span className={cn(
            "ml-auto text-xs font-semibold px-2 py-0.5 rounded-full",
            quiz.difficulty === "beginner" ? "bg-green-100 text-green-700" :
            quiz.difficulty === "intermediate" ? "bg-amber-100 text-amber-700" :
            "bg-red-100 text-red-600"
          )}>
            {quiz.difficulty === "beginner"
              ? (isHe ? "מתחיל" : "Beginner")
              : quiz.difficulty === "intermediate"
              ? (isHe ? "בינוני" : "Intermediate")
              : (isHe ? "מתקדם" : "Advanced")}
          </span>
        </div>

        {/* Context card */}
        <div className="glass-card p-4">
          <p className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-2">
            {isHe ? "הקשר" : "Situation"}
          </p>
          <p
            className="text-sm text-charcoal/80 leading-relaxed"
            dir={isHe ? "rtl" : "ltr"}
          >
            {isHe ? quiz.context_he : quiz.context_en}
          </p>
        </div>

        {/* Speaker line */}
        <div className="glass-card p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-2">
                {isHe ? "מה הם אומרים" : "They say"}
              </p>
              <p className="text-xl font-bold text-charcoal font-pt leading-snug">
                "{quiz.speaker_line}"
              </p>
              <p
                className="text-sm text-charcoal/50 mt-1.5 leading-relaxed"
                dir={isHe ? "rtl" : "ltr"}
              >
                {isHe ? quiz.speaker_translation_he : quiz.speaker_translation_en}
              </p>
            </div>
            <AudioControls
              text={quiz.speaker_line}
              region={targetRegion}
              className="shrink-0 [&_button]:bg-charcoal/8 [&_button]:text-charcoal/60"
            />
          </div>
        </div>

        {/* Question */}
        <p
          className="text-sm font-semibold text-charcoal/70 px-1"
          dir={isHe ? "rtl" : "ltr"}
        >
          {isHe ? quiz.question_he : quiz.question_en}
        </p>

        {/* Options */}
        <div className="space-y-3">
          {quiz.options.map((opt) => (
            <OptionCard
              key={opt.id}
              option={opt}
              isHe={isHe}
              region={targetRegion}
              selected={selected}
              answerState={answerState}
              onSelect={handleSelect}
            />
          ))}
        </div>

        {/* After answering: next button + explanation */}
        <AnimatePresence>
          {answerState !== "idle" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              {/* Explanation for selected option */}
              {selected && (() => {
                const selOpt = quiz.options.find((o) => o.id === selected);
                if (!selOpt) return null;
                return (
                  <div className={cn(
                    "rounded-2xl p-4 border-2",
                    selOpt.isCorrect ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
                  )}>
                    <div className="flex items-center gap-2 mb-1">
                      {selOpt.isCorrect
                        ? <CheckCircle2 size={16} className="text-green-600" />
                        : <XCircle size={16} className="text-red-500" />}
                      <span className={cn("text-xs font-bold uppercase tracking-wide",
                        selOpt.isCorrect ? "text-green-700" : "text-red-600"
                      )}>
                        {selOpt.isCorrect
                          ? (isHe ? "כל הכבוד!" : "Correct!")
                          : (isHe ? "לא בדיוק" : "Not quite")}
                      </span>
                    </div>
                    <p
                      className="text-sm text-charcoal/80 leading-relaxed"
                      dir={isHe ? "rtl" : "ltr"}
                    >
                      {isHe ? selOpt.explanation_he : selOpt.explanation_en}
                    </p>
                  </div>
                );
              })()}

              {/* Show correct answer if wrong */}
              {answerState === "wrong" && (() => {
                const correct = quiz.options.find((o) => o.isCorrect);
                if (!correct) return null;
                return (
                  <div className="glass-card p-4">
                    <p className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-2">
                      {isHe ? "תשובה נכונה" : "Correct answer"}
                    </p>
                    <p className="font-bold text-charcoal">{correct.pt}</p>
                    <p className="text-sm text-charcoal/60 mt-0.5" dir={isHe ? "rtl" : "ltr"}>
                      {isHe ? correct.he : correct.en}
                    </p>
                  </div>
                );
              })()}

              <Button
                variant="terracotta"
                className="w-full gap-2"
                onClick={handleNext}
              >
                {quizIndex + 1 >= quizzes.length
                  ? (isHe ? "סיום — ראה תוצאות" : "Finish — See results")
                  : (isHe ? "השאלה הבאה" : "Next question")}
                <ChevronRight size={16} />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}

// ── Single option card ────────────────────────────────────────────────────────

interface OptionCardProps {
  option: QuizOption;
  isHe: boolean;
  region: import("@/types").Region;
  selected: string | null;
  answerState: AnswerState;
  onSelect: (opt: QuizOption) => void;
}

function OptionCard({ option, isHe, region, selected, answerState, onSelect }: OptionCardProps) {
  const { speak, isLoading } = useAudio();
  const isSelected = selected === option.id;
  const isRevealed = answerState !== "idle";

  const borderColor = !isRevealed
    ? "border-charcoal/10 hover:border-terracotta/40"
    : option.isCorrect
    ? "border-green-400 bg-green-50"
    : isSelected
    ? "border-red-400 bg-red-50"
    : "border-charcoal/8 opacity-50";

  const handleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    speak(option.pt, region);
  };

  return (
    <motion.div
      layout
      className={cn(
        "rounded-2xl border-2 p-4 cursor-pointer transition-all duration-200 select-none",
        borderColor,
        !isRevealed && "active:scale-[0.98]"
      )}
      onClick={() => !isRevealed && onSelect(option)}
      whileTap={!isRevealed ? { scale: 0.98 } : {}}
    >
      <div className="flex items-start gap-3">
        {/* Result icon */}
        {isRevealed && (
          <div className="shrink-0 mt-0.5">
            {option.isCorrect
              ? <CheckCircle2 size={18} className="text-green-600" />
              : isSelected
              ? <XCircle size={18} className="text-red-500" />
              : null}
          </div>
        )}

        {/* Option text */}
        <div className="flex-1 min-w-0">
          <p className="font-bold text-charcoal text-base leading-snug">{option.pt}</p>
          <p
            className="text-sm text-charcoal/55 mt-0.5 leading-relaxed"
            dir={isHe ? "rtl" : "ltr"}
          >
            {isHe ? option.he : option.en}
          </p>
        </div>

        {/* TTS button — always visible */}
        <button
          onClick={handleAudio}
          disabled={isLoading}
          className={cn(
            "shrink-0 mt-0.5 w-8 h-8 rounded-xl flex items-center justify-center transition-all",
            "bg-charcoal/6 hover:bg-terracotta/10 text-charcoal/50 hover:text-terracotta",
            "disabled:opacity-40"
          )}
          title={isHe ? "השמע" : "Listen"}
        >
          {isLoading ? <Loader2 size={14} className="animate-spin" /> : <Volume2 size={14} />}
        </button>
      </div>
    </motion.div>
  );
}

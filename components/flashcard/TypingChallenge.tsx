"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Keyboard, RotateCcw, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WordDiff } from "@/components/ui/word-diff";
import { AudioControls } from "@/components/flashcard/AudioControls";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import type { SpellcheckResponse } from "@/app/api/spellcheck/route";
import type { VocabularyWord, Region } from "@/types";

interface TypingChallengeProps {
  word: VocabularyWord;
  region: Region;
  onResult?: (correct: boolean) => void;
}

const SCORE_EMOJIS: Record<string, string> = {
  exact: "🎯",
  phonetic: "🔊",
  typo: "📝",
  wrong: "💪",
};

const SCORE_COLORS: Record<string, string> = {
  exact: "text-green-600",
  phonetic: "text-blue-600",
  typo: "text-amber-600",
  wrong: "text-red-500",
};

export function TypingChallenge({ word, region, onResult }: TypingChallengeProps) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<SpellcheckResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { sourceLanguage } = useStore();
  const T = useT(sourceLanguage);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, [word.id]);

  const handleReset = () => {
    setInput("");
    setResult(null);
    inputRef.current?.focus();
  };

  const handleSubmit = async () => {
    if (!input.trim() || loading) return;
    setLoading(true);

    try {
      const res = await fetch("/api/spellcheck", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          typed: input.trim(),
          correct: word.word,
          script: "pt",
          sourceLanguage,
        }),
      });

      const data = await res.json() as SpellcheckResponse;
      setResult(data);
      onResult?.(data.isCorrect || data.errorType === "phonetic");
    } catch {
      setResult({
        isCorrect: false,
        errorType: "wrong",
        score: 0,
        rawDistance: 999,
        phoneticDistance: 999,
        feedback: T.common.error,
        diff: [],
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
    if (e.key === "Escape") handleReset();
  };

  // Determine the script for the prompt (Hebrew or Portuguese)
  const prompt = sourceLanguage === "he" ? word.translation_he : word.translation_en;

  return (
    <div className="w-full max-w-sm mx-auto space-y-4">
      {/* Prompt */}
      <div className="glass-card p-5 text-center">
        <p className="text-xs font-semibold text-charcoal/40 uppercase tracking-widest mb-2">
          <Keyboard size={12} className="inline mb-0.5 me-1" />
          {sourceLanguage === "he" ? "כתוב בפורטוגלית" : "Type in Portuguese"}
        </p>
        <p
          className={cn(
            "font-extrabold text-charcoal",
            prompt.length > 25 ? "text-xl" : "text-2xl"
          )}
          dir={sourceLanguage === "he" ? "rtl" : "ltr"}
        >
          {prompt}
        </p>
        {word.phonetic && (
          <p className="text-xs text-charcoal/40 font-mono mt-1">/{word.phonetic}/</p>
        )}
      </div>

      {/* Input */}
      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key="input"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={sourceLanguage === "he" ? "הקלד את המילה הפורטוגלית…" : "Type the Portuguese word…"}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              className={cn(
                "w-full text-center text-xl font-bold py-4 px-4 rounded-2xl border-2 transition-all",
                "bg-white/80 text-charcoal placeholder:text-charcoal/25 focus:outline-none",
                input ? "border-terracotta/40 focus:border-terracotta" : "border-charcoal/10 focus:border-terracotta/50"
              )}
            />
            <Button
              variant="terracotta"
              className="w-full"
              onClick={handleSubmit}
              disabled={!input.trim() || loading}
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : sourceLanguage === "he" ? (
                "בדוק ✓"
              ) : (
                "Check ✓"
              )}
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {/* Score banner */}
            <div
              className={cn(
                "rounded-2xl p-4 text-center border-2",
                result.errorType === "exact"
                  ? "bg-green-50 border-green-200"
                  : result.errorType === "phonetic"
                  ? "bg-blue-50 border-blue-200"
                  : result.errorType === "typo"
                  ? "bg-amber-50 border-amber-200"
                  : "bg-red-50 border-red-200"
              )}
            >
              <span className="text-3xl">{SCORE_EMOJIS[result.errorType]}</span>
              <p className={cn("text-2xl font-black mt-1", SCORE_COLORS[result.errorType])}>
                {result.score}/100
              </p>

              {/* Error type badge */}
              {result.errorType === "phonetic" && (
                <span className="inline-block mt-1 text-xs bg-blue-100 text-blue-700 px-3 py-0.5 rounded-full font-semibold">
                  {sourceLanguage === "he" ? "טעות פונטית — ההגייה נכונה!" : "Phonetic match — sounds correct!"}
                </span>
              )}
            </div>

            {/* Word diff */}
            {result.diff.length > 0 && (
              <div className="glass-card p-5 text-center space-y-3">
                <p className="text-xs text-charcoal/40 uppercase tracking-wide font-semibold">
                  {sourceLanguage === "he" ? "הבדל" : "Correction"}
                </p>

                {/* Typed → correct visual diff */}
                <div className="space-y-2">
                  {/* What user typed */}
                  <div className="flex items-center justify-center gap-2">
                    <XCircle size={14} className="text-red-400 shrink-0" />
                    <span className="text-lg font-bold text-red-500 line-through font-mono">
                      {input}
                    </span>
                  </div>

                  {/* The diff (stacked substitutions) */}
                  <WordDiff diff={result.diff} />

                  {/* Audio of the correct word */}
                  <div className="flex justify-center mt-2">
                    <AudioControls
                      text={word.word}
                      region={region}
                      className="[&_button]:bg-charcoal/8 [&_button]:text-charcoal/60"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Feedback text */}
            <div className="glass-card p-4">
              <p
                className="text-sm text-charcoal leading-relaxed"
                dir={sourceLanguage === "he" ? "rtl" : "ltr"}
              >
                {result.feedback}
              </p>
            </div>

            {/* Example sentence */}
            {word.example_pt && (
              <div className="px-1">
                <p className="text-xs text-charcoal/40 italic">"{word.example_pt}"</p>
              </div>
            )}

            {/* Try again */}
            <Button variant="outline" className="w-full" onClick={handleReset}>
              <RotateCcw size={15} />
              {sourceLanguage === "he" ? "נסה שוב" : "Try again"}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

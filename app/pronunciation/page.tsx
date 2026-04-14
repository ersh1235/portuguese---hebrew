"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { VoiceRecorder } from "@/components/pronunciation/VoiceRecorder";
import { FeedbackPanel } from "@/components/pronunciation/FeedbackPanel";
import { TypingChallenge } from "@/components/flashcard/TypingChallenge";
import { AudioControls } from "@/components/flashcard/AudioControls";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft, Mic, Keyboard } from "lucide-react";
import { DEMO_VOCABULARY } from "@/lib/data/vocabulary";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import type { PhoneticFeedback } from "@/types";

type Mode = "voice" | "typing";

export default function PronunciationPage() {
  const { sourceLanguage, targetRegion } = useStore();
  const T = useT(sourceLanguage);
  const [wordIndex, setWordIndex] = useState(0);
  const [feedback, setFeedback] = useState<PhoneticFeedback | null>(null);
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [mode, setMode] = useState<Mode>("voice");

  const word = DEMO_VOCABULARY[wordIndex];

  const handleTranscript = async (transcript: string) => {
    if (!word) return;
    setFeedbackLoading(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: word.word,
          transcribed: transcript,
          sourceLanguage,
        }),
      });
      const data = await res.json() as PhoneticFeedback;
      setFeedback(data);
    } catch {
      setFeedback({
        score: 0,
        feedback: T.common.error,
        corrections: [],
        encouragement: T.common.retry,
      });
    } finally {
      setFeedbackLoading(false);
    }
  };

  const next = () => {
    setWordIndex((i) => (i + 1) % DEMO_VOCABULARY.length);
    setFeedback(null);
  };

  const prev = () => {
    setWordIndex((i) => (i - 1 + DEMO_VOCABULARY.length) % DEMO_VOCABULARY.length);
    setFeedback(null);
  };

  if (!word) return null;

  const translation = sourceLanguage === "he" ? word.translation_he : word.translation_en;

  return (
    <div className="min-h-screen page-bg-voice px-4 pt-8 pb-24 md:pb-8">
      <div className="max-w-md mx-auto space-y-5">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-extrabold text-charcoal">{T.pronunciation.title}</h1>
          <p className="text-sm text-charcoal/50 mt-0.5">{T.pronunciation.instruction}</p>
        </div>

        {/* Mode switcher */}
        <div className="flex gap-2 p-1 bg-charcoal/8 rounded-xl">
          {(["voice", "typing"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setFeedback(null); }}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition-all",
                mode === m
                  ? "bg-white shadow-sm text-charcoal"
                  : "text-charcoal/50 hover:text-charcoal"
              )}
            >
              {m === "voice" ? <Mic size={15} /> : <Keyboard size={15} />}
              {m === "voice"
                ? (sourceLanguage === "he" ? "הגייה" : "Voice")
                : (sourceLanguage === "he" ? "כתיבה" : "Typing")}
            </button>
          ))}
        </div>

        {/* Word display card (voice mode only) */}
        {mode === "voice" && (
          <AnimatePresence mode="wait">
            <motion.div
              key={word.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-6 space-y-3"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-charcoal/40 uppercase tracking-wide font-semibold mb-1">
                    {targetRegion === "PT" ? "🇵🇹 Português (PT)" : "🇧🇷 Português (BR)"}
                  </p>
                  <p className="text-4xl font-extrabold text-charcoal">{word.word}</p>
                  {word.phonetic && (
                    <p className="text-sm text-charcoal/50 font-mono mt-1">/{word.phonetic}/</p>
                  )}
                </div>
                <AudioControls
                  text={word.word}
                  region={targetRegion}
                  className="[&_button]:bg-charcoal/8 [&_button]:text-charcoal/60"
                />
              </div>
              <div className="pt-2 border-t border-charcoal/8">
                <p className="text-sm text-charcoal/60" dir={sourceLanguage === "he" ? "rtl" : "ltr"}>
                  {translation}
                </p>
                {word.example_pt && (
                  <p className="text-xs text-charcoal/40 italic mt-1">"{word.example_pt}"</p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}

        {/* Active mode content */}
        <AnimatePresence mode="wait">
          {mode === "voice" ? (
            <motion.div
              key="voice"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="glass-card p-6 flex flex-col items-center gap-2">
                <VoiceRecorder onTranscript={handleTranscript} />
              </div>
              <AnimatePresence>
                {(feedback || feedbackLoading) && (
                  <FeedbackPanel feedback={feedback!} isLoading={feedbackLoading} />
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="typing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <TypingChallenge
                word={word}
                region={targetRegion}
                onResult={(correct) => {
                  if (correct) {
                    // Auto-advance after 2.5 s on correct answer
                    setTimeout(next, 2500);
                  }
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-2">
          <Button variant="outline" size="sm" onClick={prev}>
            <ChevronLeft size={16} />
            {T.common.back}
          </Button>
          <span className="text-xs text-charcoal/40">
            {wordIndex + 1} / {DEMO_VOCABULARY.length}
          </span>
          <Button variant="outline" size="sm" onClick={next}>
            {T.common.next}
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}

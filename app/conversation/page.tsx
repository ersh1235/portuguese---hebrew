"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ConversationQuiz } from "@/components/conversation/ConversationQuiz";
import { Button } from "@/components/ui/button";
import { CONVERSATION_QUIZZES, getCategories } from "@/lib/data/conversations";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function ConversationPage() {
  const { sourceLanguage } = useStore();
  const isHe = sourceLanguage === "he";

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [started, setStarted] = useState(false);
  const [lastScore, setLastScore] = useState<{ correct: number; total: number } | null>(null);

  const categories = useMemo(() => getCategories(sourceLanguage), [sourceLanguage]);

  const filteredQuizzes = useMemo(
    () =>
      selectedCategory === "all"
        ? CONVERSATION_QUIZZES
        : CONVERSATION_QUIZZES.filter((q) => q.category === selectedCategory),
    [selectedCategory]
  );

  const handleComplete = (correct: number, total: number) => {
    setLastScore({ correct, total });
    setStarted(false);
  };

  // ── Category selection ────────────────────────────────────────────────────
  if (!started) {
    return (
      <div className="min-h-screen page-bg-scenario px-4 pt-8 pb-24 md:pb-8">
        <div className="max-w-md mx-auto space-y-6">

          {/* Header */}
          <div>
            <h1 className="text-2xl font-extrabold text-charcoal">
              {isHe ? "שיחה אינטראקטיבית" : "Conversation Practice"}
            </h1>
            <p className="text-sm text-charcoal/50 mt-0.5">
              {isHe
                ? "בחר את התשובה הנכונה ממבחר — ולחץ על כל אפשרות כדי לשמוע אותה"
                : "Choose the right reply — tap any option to hear it spoken"}
            </p>
          </div>

          {/* Last score banner */}
          {lastScore && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-4 flex items-center gap-3"
            >
              <span className="text-2xl">🏆</span>
              <div dir={isHe ? "rtl" : "ltr"}>
                <p className="font-bold text-charcoal text-sm">
                  {isHe
                    ? `הסשן הקודם: ${lastScore.correct}/${lastScore.total} נכון`
                    : `Last session: ${lastScore.correct}/${lastScore.total} correct`}
                </p>
                <p className="text-xs text-charcoal/50">
                  {isHe ? "תשחק שוב כדי לשפר!" : "Play again to improve!"}
                </p>
              </div>
            </motion.div>
          )}

          {/* Category selector */}
          <div>
            <p className="text-xs font-bold text-charcoal/50 uppercase tracking-wider mb-3">
              {isHe ? "בחר קטגוריה" : "Choose a category"}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {/* All option */}
              <button
                onClick={() => setSelectedCategory("all")}
                className={cn(
                  "col-span-2 flex items-center gap-3 p-4 rounded-2xl border-2 transition-all text-left",
                  selectedCategory === "all"
                    ? "border-terracotta bg-terracotta/5 text-terracotta"
                    : "border-charcoal/10 bg-white/60 text-charcoal/70 hover:border-charcoal/20"
                )}
              >
                <span className="text-2xl">🌍</span>
                <div>
                  <p className="font-bold text-sm">{isHe ? "כל הקטגוריות" : "All categories"}</p>
                  <p className="text-xs opacity-60">
                    {isHe
                      ? `${CONVERSATION_QUIZZES.length} שאלות`
                      : `${CONVERSATION_QUIZZES.length} questions`}
                  </p>
                </div>
              </button>

              {categories.map((cat) => {
                const count = CONVERSATION_QUIZZES.filter((q) => q.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      "flex items-center gap-2 p-3 rounded-2xl border-2 transition-all text-left",
                      selectedCategory === cat.id
                        ? "border-terracotta bg-terracotta/5 text-terracotta"
                        : "border-charcoal/10 bg-white/60 text-charcoal/70 hover:border-charcoal/20"
                    )}
                  >
                    <span className="text-xl">{cat.emoji}</span>
                    <div>
                      <p className="font-bold text-xs">{cat.label}</p>
                      <p className="text-xs opacity-60">{count}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Start button */}
          <Button
            variant="terracotta"
            className="w-full text-base py-6 font-bold"
            onClick={() => setStarted(true)}
            disabled={filteredQuizzes.length === 0}
          >
            {isHe
              ? `התחל (${filteredQuizzes.length} שאלות)`
              : `Start (${filteredQuizzes.length} questions)`}
          </Button>

          {/* How it works */}
          <div className="glass-card p-4 space-y-2">
            <p className="text-xs font-bold text-charcoal/50 uppercase tracking-wide">
              {isHe ? "איך זה עובד" : "How it works"}
            </p>
            <ul className="space-y-2">
              {(isHe ? [
                "📖 קרא את ההקשר — איפה אתה ומה קורה",
                "🎧 לחץ על כפתור ה-🔊 ליד כל אפשרות כדי לשמוע אותה",
                "✅ בחר את התשובה הנכונה",
                "💡 קרא את ההסבר כדי ללמוד מדוע",
              ] : [
                "📖 Read the context — where you are and what's happening",
                "🎧 Tap the 🔊 button next to any option to hear it",
                "✅ Select the correct response",
                "💡 Read the explanation to understand why",
              ]).map((tip, i) => (
                <li key={i} className="text-sm text-charcoal/70 flex gap-2">
                  <span>{tip.slice(0, 2)}</span>
                  <span dir={isHe ? "rtl" : "ltr"}>{tip.slice(3)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // ── Active quiz ───────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen page-bg-scenario px-4 pt-8 pb-24 md:pb-8">
      <div className="max-w-md mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold text-charcoal">
              {isHe ? "שיחה אינטראקטיבית" : "Conversation Practice"}
            </h1>
            {selectedCategory !== "all" && (
              <p className="text-xs text-charcoal/40 mt-0.5">
                {categories.find((c) => c.id === selectedCategory)?.emoji}{" "}
                {categories.find((c) => c.id === selectedCategory)?.label}
              </p>
            )}
          </div>
          <button
            onClick={() => setStarted(false)}
            className="text-xs text-charcoal/40 hover:text-charcoal transition-colors px-3 py-1.5 rounded-lg hover:bg-charcoal/5"
          >
            {isHe ? "חזרה" : "Back"}
          </button>
        </div>

        <ConversationQuiz
          quizzes={filteredQuizzes}
          onComplete={handleComplete}
        />
      </div>
    </div>
  );
}

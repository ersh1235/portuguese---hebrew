"use client";

import { HebrewPractice } from "@/components/hebrew-practice/HebrewPractice";
import { useStore } from "@/lib/store";

export default function HebrewPracticePage() {
  const { sourceLanguage } = useStore();
  const isHe = sourceLanguage === "he";
  // Portuguese speakers learning Hebrew → UI in Portuguese
  // Hebrew speakers using the app → UI in English (fallback)
  const uiLang = isHe ? "en" : "pt";

  return (
    <div className="min-h-screen page-bg-voice px-4 pt-8 pb-24 md:pb-8">
      <div className="max-w-md mx-auto space-y-5">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-extrabold text-charcoal">
            {uiLang === "pt" ? "🇮🇱 Pronúncia em Hebraico" : "🇮🇱 Hebrew Pronunciation"}
          </h1>
          <p className="text-sm text-charcoal/50 mt-0.5">
            {uiLang === "pt"
              ? "Ouve, repete e recebe feedback imediato"
              : "Listen, repeat, and get instant feedback"}
          </p>
        </div>

        {/* How it works banner */}
        <div className="glass-card px-4 py-3 flex gap-4 text-xs text-charcoal/60">
          <span>🎧 {uiLang === "pt" ? "Ouve" : "Listen"}</span>
          <span>→</span>
          <span>🎙️ {uiLang === "pt" ? "Repete" : "Repeat"}</span>
          <span>→</span>
          <span>📊 {uiLang === "pt" ? "Vê o resultado" : "See your score"}</span>
        </div>

        <HebrewPractice uiLang={uiLang} />
      </div>
    </div>
  );
}

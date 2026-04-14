"use client";

import { useMemo } from "react";
import { FlashcardDeck } from "@/components/flashcard/FlashcardDeck";
import { buildDemoProgress } from "@/lib/data/vocabulary";
import { sortDueCards } from "@/lib/srs/leitner";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/i18n/translations";
import type { FlashcardSessionItem } from "@/types";

export default function FlashcardsPage() {
  const { sourceLanguage, targetRegion, autoPlayAudio, slangLevel } = useStore();
  const T = useT(sourceLanguage);

  const dueCards = useMemo<FlashcardSessionItem[]>(() => {
    const allProgress = buildDemoProgress();

    // Filter by slang level and region
    const filtered = allProgress.filter((p) => {
      if (!p.word) return false;
      if (p.word.slang_level > slangLevel) return false;
      if (p.word.region !== "Both" && p.word.region !== targetRegion) return false;
      return true;
    });

    return sortDueCards(filtered).map((p) => ({
      word: p.word!,
      progress: p,
    }));
  }, [targetRegion, slangLevel]);

  return (
    <div className={`min-h-screen pt-8 px-4 ${targetRegion === "PT" ? "page-bg-pt" : "page-bg-br"}`}>
      <div className="max-w-sm mx-auto mb-6">
        <h1 className="text-2xl font-extrabold text-charcoal">{T.flashcard.title}</h1>
        <p className="text-sm text-charcoal/50 mt-0.5">
          {dueCards.length} cards · {targetRegion === "PT" ? "🇵🇹 Portugal" : "🇧🇷 Brazil"}
        </p>
      </div>

      <FlashcardDeck cards={dueCards} autoPlay={autoPlayAudio} />
    </div>
  );
}

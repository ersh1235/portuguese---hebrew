"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScenarioChat } from "@/components/scenario/ScenarioChat";
import { Button } from "@/components/ui/button";
import { DEMO_SCENARIOS } from "@/lib/data/vocabulary";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import type { Scenario } from "@/types";

export default function ScenarioPage() {
  const { sourceLanguage, targetRegion } = useStore();
  const T = useT(sourceLanguage);
  const [selected, setSelected] = useState<Scenario | null>(null);

  // Filter scenarios by region preference (show all + region-matched)
  const scenarios = DEMO_SCENARIOS.filter(
    (s) => s.region === targetRegion || true // show all for demo
  );

  if (selected) {
    return (
      <div className={`min-h-screen ${targetRegion === "PT" ? "page-bg-pt" : "page-bg-br"} pt-4 px-4 flex flex-col`}>
        <div className="max-w-2xl mx-auto w-full flex flex-col flex-1 pb-24 md:pb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-extrabold text-charcoal">{T.scenario.title}</h1>
            <Button variant="ghost" size="sm" onClick={() => setSelected(null)}>
              ← {T.common.back}
            </Button>
          </div>
          <ScenarioChat scenario={selected} />
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${targetRegion === "PT" ? "page-bg-pt" : "page-bg-br"} px-4 pt-8 pb-24 md:pb-8`}>
      <div className="max-w-md mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-charcoal">{T.scenario.title}</h1>
          <p className="text-sm text-charcoal/50 mt-0.5">{T.scenario.selectScenario}</p>
        </div>

        <div className="space-y-3">
          {scenarios.map((scenario, i) => (
            <AnimatePresence key={scenario.id}>
              <motion.button
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setSelected(scenario)}
                className={cn(
                  "w-full glass-card p-5 text-left flex items-center gap-4 hover:shadow-md transition-all duration-200 active:scale-98"
                )}
              >
                <span className="text-3xl">{scenario.emoji}</span>
                <div className="flex-1">
                  <p className="font-semibold text-charcoal">
                    {sourceLanguage === "he" ? scenario.title_he : scenario.title_en}
                  </p>
                  <p className="text-xs text-charcoal/50 mt-0.5">{scenario.location}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={cn(
                    "text-xs px-2 py-0.5 rounded-full font-medium",
                    scenario.region === "PT" ? "bg-terracotta/10 text-terracotta" : "bg-gold/10 text-gold-600"
                  )}>
                    {scenario.region}
                  </span>
                  <span className="text-[11px] text-charcoal/40 capitalize">{scenario.difficulty}</span>
                </div>
              </motion.button>
            </AnimatePresence>
          ))}
        </div>
      </div>
    </div>
  );
}

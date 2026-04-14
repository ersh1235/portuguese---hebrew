"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Check, Globe, MapPin, Volume2, Target, Sliders } from "lucide-react";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import type { SourceLanguage, Region, SlangLevel } from "@/types";

const SLANG_LABELS = ["Off", "Mild", "Medium", "Full"];
const SLANG_DESCRIPTIONS = [
  "Formal vocabulary only",
  "Common everyday expressions",
  "Colloquial street language",
  "Unfiltered native slang",
];

export function SettingsPanel() {
  const store = useStore();
  const T = useT(store.sourceLanguage);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const totalProgress = Math.round((store.dailyProgress / store.dailyGoal) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md mx-auto px-4 space-y-4 pb-24 md:pb-8"
    >
      <h1 className="text-2xl font-extrabold text-charcoal">{T.settings.title}</h1>

      {/* ── Source Language ── */}
      <Section icon={<Globe size={18} />} title={T.settings.language}>
        <div className="flex gap-3">
          {(["en", "he"] as SourceLanguage[]).map((lang) => (
            <LangChip
              key={lang}
              label={lang === "en" ? T.settings.languageEn : T.settings.languageHe}
              active={store.sourceLanguage === lang}
              onClick={() => store.setSourceLanguage(lang)}
              emoji={lang === "en" ? "🇬🇧" : "🇮🇱"}
            />
          ))}
        </div>
      </Section>

      {/* ── Target Region ── */}
      <Section icon={<MapPin size={18} />} title={T.settings.region}>
        <div className="flex gap-3">
          {(["PT", "BR"] as Region[]).map((region) => (
            <LangChip
              key={region}
              label={region === "PT" ? T.settings.regionPT : T.settings.regionBR}
              active={store.targetRegion === region}
              onClick={() => store.setTargetRegion(region)}
              emoji={region === "PT" ? "🇵🇹" : "🇧🇷"}
            />
          ))}
        </div>
      </Section>

      {/* ── Slang Level ── */}
      <Section icon={<Sliders size={18} />} title={T.settings.slangLevel}>
        <div className="grid grid-cols-2 gap-2">
          {([0, 1, 2, 3] as SlangLevel[]).map((level) => (
            <button
              key={level}
              onClick={() => store.setSlangLevel(level)}
              className={cn(
                "p-3 rounded-xl text-left transition-all border-2",
                store.slangLevel === level
                  ? "border-terracotta bg-terracotta/8"
                  : "border-transparent bg-white/60 hover:bg-white/80"
              )}
            >
              <p className={cn(
                "text-sm font-semibold",
                store.slangLevel === level ? "text-terracotta" : "text-charcoal"
              )}>
                {SLANG_LABELS[level]}
              </p>
              <p className="text-xs text-charcoal/50 mt-0.5">{SLANG_DESCRIPTIONS[level]}</p>
            </button>
          ))}
        </div>
      </Section>

      {/* ── Audio ── */}
      <Section icon={<Volume2 size={18} />} title={T.settings.autoPlay}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-charcoal">{T.settings.autoPlay}</p>
            <p className="text-xs text-charcoal/50">
              Reads the Portuguese word aloud on card flip
            </p>
          </div>
          <Switch
            checked={store.autoPlayAudio}
            onCheckedChange={store.setAutoPlayAudio}
          />
        </div>
      </Section>

      {/* ── Daily Goal ── */}
      <Section icon={<Target size={18} />} title={T.settings.dailyGoal}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-charcoal/60">{T.settings.dailyGoal}</span>
            <span className="text-2xl font-black text-terracotta">{store.dailyGoal}</span>
          </div>
          <input
            type="range"
            min={5}
            max={50}
            step={5}
            value={store.dailyGoal}
            onChange={(e) => store.setDailyGoal(Number(e.target.value))}
            className="w-full accent-terracotta"
          />
          <div className="flex justify-between text-xs text-charcoal/30">
            <span>5</span><span>25</span><span>50</span>
          </div>
        </div>
      </Section>

      {/* ── Progress Overview ── */}
      <Section icon={<Target size={18} />} title={T.settings.progress}>
        <div className="space-y-3">
          <StatRow label="Today's progress" value={`${store.dailyProgress} / ${store.dailyGoal}`} />
          <Progress value={totalProgress} className="h-2" />
          <StatRow label="Day streak" value={`${store.sessionStreak} 🔥`} />
        </div>
      </Section>

      {/* Save button */}
      <Button
        variant="terracotta"
        className="w-full"
        size="lg"
        onClick={handleSave}
      >
        {saved ? (
          <>
            <Check size={18} />
            {T.settings.saved}
          </>
        ) : (
          T.settings.save
        )}
      </Button>
    </motion.div>
  );
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white/70 backdrop-blur-sm border border-white/30 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-terracotta">{icon}</span>
        <h3 className="font-semibold text-charcoal text-sm">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function LangChip({ label, active, onClick, emoji }: { label: string; active: boolean; onClick: () => void; emoji: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex-1 py-2.5 px-3 rounded-xl border-2 flex items-center justify-center gap-2 text-sm font-medium transition-all",
        active
          ? "border-terracotta bg-terracotta/8 text-terracotta"
          : "border-transparent bg-white/60 text-charcoal/70 hover:bg-white/80"
      )}
    >
      <span>{emoji}</span>
      <span>{label}</span>
    </button>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-charcoal/60">{label}</span>
      <span className="text-sm font-semibold text-charcoal">{value}</span>
    </div>
  );
}

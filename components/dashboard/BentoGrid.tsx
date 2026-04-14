"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BookOpen, Mic, MessageSquare, Flame, Target, Star } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/i18n/translations";
import { BOX_COLORS, BOX_LABELS } from "@/lib/srs/leitner";
import type { UserProgress, LeitnerBox } from "@/types";

interface BentoGridProps {
  dueCount: number;
  totalWords: number;
  masteredCount: number;
  progress: UserProgress[];
}

const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

export function BentoGrid({ dueCount, totalWords, masteredCount, progress }: BentoGridProps) {
  const { sourceLanguage, targetRegion, dailyGoal, dailyProgress, sessionStreak } = useStore();
  const T = useT(sourceLanguage);
  const isPT = targetRegion === "PT";
  const goalPct = Math.min((dailyProgress / dailyGoal) * 100, 100);

  // Box distribution
  const dist: Record<LeitnerBox, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  progress.forEach((p) => dist[p.leitner_box]++);

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-4xl mx-auto px-4 pb-24 md:pb-8"
    >
      {/* ── Welcome / Greeting (wide) ── */}
      <motion.div variants={item} className="col-span-2 md:col-span-2">
        <div className="relative overflow-hidden rounded-2xl p-6 h-full min-h-[140px]"
          style={{
            background: isPT
              ? "linear-gradient(135deg, #C4533A 0%, #e07a63 100%)"
              : "linear-gradient(135deg, #D4A017 0%, #f0c84a 100%)",
          }}
        >
          {/* Decorative blob */}
          <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full opacity-20 bg-white" />
          <div className="absolute -bottom-8 -right-2 w-20 h-20 rounded-full opacity-10 bg-white" />

          <p className="text-white/70 text-sm font-medium">{T.dashboard.subtitle}</p>
          <h2 className="text-white text-2xl md:text-3xl font-extrabold mt-1">{T.dashboard.greeting}</h2>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-3xl font-black text-white">{dueCount}</span>
            <div>
              <p className="text-white font-semibold text-sm">{T.dashboard.dueToday}</p>
              <p className="text-white/60 text-xs">{T.dashboard.cards}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Streak ── */}
      <motion.div variants={item}>
        <GlassCell>
          <Flame size={22} className="text-orange-500" />
          <p className="text-3xl font-black text-charcoal mt-1">{sessionStreak}</p>
          <p className="text-xs text-charcoal/50 font-medium">{T.dashboard.streak}</p>
        </GlassCell>
      </motion.div>

      {/* ── Daily Goal ── */}
      <motion.div variants={item}>
        <GlassCell>
          <Target size={20} className="text-terracotta" />
          <p className="text-xl font-bold text-charcoal mt-1">
            {dailyProgress}<span className="text-charcoal/40 text-sm font-normal">/{dailyGoal}</span>
          </p>
          <p className="text-xs text-charcoal/50 mb-2">{T.dashboard.dailyGoal}</p>
          <Progress value={goalPct} className="h-1.5" />
        </GlassCell>
      </motion.div>

      {/* ── Total / Mastered ── */}
      <motion.div variants={item}>
        <GlassCell>
          <Star size={20} className="text-gold" />
          <p className="text-xl font-bold text-charcoal mt-1">{masteredCount}</p>
          <p className="text-xs text-charcoal/50">{T.dashboard.mastered}</p>
          <p className="text-xs text-charcoal/30 mt-0.5">of {totalWords} total</p>
        </GlassCell>
      </motion.div>

      {/* ── SRS Distribution ── */}
      <motion.div variants={item} className="col-span-2 md:col-span-1">
        <GlassCell className="gap-2">
          <p className="text-xs font-semibold text-charcoal/50 uppercase tracking-wide">
            {T.dashboard.boxDistribution}
          </p>
          <div className="flex items-end gap-1.5 w-full mt-1">
            {([1, 2, 3, 4, 5] as LeitnerBox[]).map((box) => {
              const count = dist[box];
              const maxCount = Math.max(...Object.values(dist), 1);
              const pct = (count / maxCount) * 100;
              return (
                <div key={box} className="flex flex-col items-center gap-1 flex-1">
                  <span className="text-[10px] text-charcoal/50">{count}</span>
                  <div className="w-full rounded-full overflow-hidden bg-black/10" style={{ height: 40 }}>
                    <div
                      className="w-full rounded-full transition-all duration-700"
                      style={{
                        height: `${pct}%`,
                        marginTop: `${100 - pct}%`,
                        background: BOX_COLORS[box],
                      }}
                    />
                  </div>
                  <span className="text-[9px] text-charcoal/40">{BOX_LABELS[box].slice(0, 3)}</span>
                </div>
              );
            })}
          </div>
        </GlassCell>
      </motion.div>

      {/* ── Quick Action: Study ── */}
      <motion.div variants={item}>
        <ActionCard
          href="/flashcards"
          icon={<BookOpen size={20} />}
          label={T.dashboard.quickStudy}
          gradient="from-terracotta to-terracotta-400"
          badge={dueCount > 0 ? String(dueCount) : undefined}
        />
      </motion.div>

      {/* ── Quick Action: Pronunciation ── */}
      <motion.div variants={item}>
        <ActionCard
          href="/pronunciation"
          icon={<Mic size={20} />}
          label={T.dashboard.practiceVoice}
          gradient="from-violet-600 to-violet-400"
        />
      </motion.div>

      {/* ── Quick Action: Scenario ── */}
      <motion.div variants={item}>
        <ActionCard
          href="/scenario"
          icon={<MessageSquare size={20} />}
          label={T.dashboard.startChat}
          gradient="from-gold to-gold-300"
        />
      </motion.div>
    </motion.div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function GlassCell({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn(
      "h-full min-h-[120px] rounded-2xl p-4 bg-white/70 backdrop-blur-md border border-white/40 shadow-sm flex flex-col",
      className
    )}>
      {children}
    </div>
  );
}

function ActionCard({
  href, icon, label, gradient, badge,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  gradient: string;
  badge?: string;
}) {
  return (
    <Link href={href} className="block h-full min-h-[100px]">
      <div className={cn(
        "h-full rounded-2xl p-4 flex flex-col justify-between cursor-pointer",
        "bg-gradient-to-br", gradient,
        "shadow-md hover:shadow-lg active:scale-95 transition-all duration-200 relative overflow-hidden"
      )}>
        <div className="absolute -top-3 -right-3 w-16 h-16 rounded-full bg-white/10" />
        <div className="text-white">{icon}</div>
        <div className="flex items-end justify-between">
          <p className="text-white text-sm font-semibold leading-tight">{label}</p>
          {badge && (
            <Badge className="bg-white/25 text-white border-0 text-xs px-2">{badge}</Badge>
          )}
        </div>
      </div>
    </Link>
  );
}

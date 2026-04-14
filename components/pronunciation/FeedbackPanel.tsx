"use client";

import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, AlertCircle, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PhoneticFeedback } from "@/types";

interface FeedbackPanelProps {
  feedback: PhoneticFeedback;
  isLoading?: boolean;
}

export function FeedbackPanel({ feedback, isLoading }: FeedbackPanelProps) {
  if (isLoading) {
    return (
      <div className="rounded-2xl bg-white/70 backdrop-blur-sm border border-white/30 p-5 space-y-3 animate-pulse">
        <div className="h-4 bg-charcoal/10 rounded w-1/3" />
        <div className="h-8 bg-charcoal/10 rounded" />
        <div className="h-3 bg-charcoal/10 rounded w-2/3" />
      </div>
    );
  }

  const { score, feedback: feedbackText, corrections, encouragement } = feedback;
  const scoreColor = score >= 80 ? "text-green-600" : score >= 50 ? "text-amber-500" : "text-red-500";
  const barColor = score >= 80 ? "bg-green-500" : score >= 50 ? "bg-amber-400" : "bg-red-400";
  const icon = score >= 80 ? CheckCircle2 : AlertCircle;
  const Icon = icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/30 shadow-sm overflow-hidden"
    >
      {/* Score header */}
      <div
        className={cn(
          "px-5 py-4 flex items-center gap-4",
          score >= 80 ? "bg-green-50" : score >= 50 ? "bg-amber-50" : "bg-red-50"
        )}
      >
        <Icon size={28} className={scoreColor} />
        <div className="flex-1">
          <div className="flex items-baseline gap-2">
            <span className={cn("text-3xl font-black", scoreColor)}>{score}</span>
            <span className="text-sm text-charcoal/40">/100</span>
          </div>
          <Progress
            value={score}
            className="h-1.5 mt-1"
            indicatorClassName={barColor}
          />
        </div>
      </div>

      {/* Feedback text */}
      <div className="px-5 py-4 space-y-3">
        <p className="text-sm text-charcoal leading-relaxed">{feedbackText}</p>

        {corrections.length > 0 && (
          <div className="space-y-1.5">
            {corrections.map((c, i) => (
              <div key={i} className="flex items-start gap-2">
                <Lightbulb size={14} className="text-amber-500 shrink-0 mt-0.5" />
                <p className="text-sm text-charcoal/70">{c}</p>
              </div>
            ))}
          </div>
        )}

        {encouragement && (
          <p className="text-sm font-medium text-terracotta italic">{encouragement}</p>
        )}
      </div>
    </motion.div>
  );
}

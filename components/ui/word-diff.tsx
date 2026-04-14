"use client";

import { motion } from "framer-motion";
import type { DiffToken } from "@/lib/utils/spellcheck";

interface WordDiffProps {
  diff: DiffToken[];
  /** Show the corrected (correct) form, not the typed form */
  showCorrection?: boolean;
}

/**
 * WordDiff — renders a character-level diff with colour coding.
 *
 * equal       → normal colour
 * substitute  → wrong char strikethrough (red) + correct char below (green)
 * insert      → missing char highlighted in green
 * delete      → extra char in red with strikethrough
 */
export function WordDiff({ diff, showCorrection = true }: WordDiffProps) {
  return (
    <span className="inline-flex flex-wrap items-baseline gap-0 font-mono text-2xl leading-none select-none">
      {diff.map((token, i) => (
        <DiffChar key={i} token={token} showCorrection={showCorrection} />
      ))}
    </span>
  );
}

function DiffChar({ token, showCorrection }: { token: DiffToken; showCorrection: boolean }) {
  switch (token.op) {
    case "equal":
      return (
        <span className="text-charcoal">{token.correct}</span>
      );

    case "substitute":
      // Show the wrong char (red strikethrough) stacked above the right char (green)
      return (
        <motion.span
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative inline-flex flex-col items-center mx-0.5"
        >
          {/* Wrong char — what the user typed */}
          <span className="text-red-500 line-through text-lg leading-none">
            {token.typed}
          </span>
          {/* Correct char — what it should be */}
          {showCorrection && (
            <span className="text-green-600 font-bold text-2xl leading-none">
              {token.correct}
            </span>
          )}
        </motion.span>
      );

    case "insert":
      // A character that was missing — show it in green
      return (
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-green-600 font-bold underline decoration-dotted mx-0.5"
        >
          {token.correct}
        </motion.span>
      );

    case "delete":
      // An extra character the user added — show in red strikethrough
      return (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-red-400 line-through mx-0.5"
        >
          {token.typed}
        </motion.span>
      );
  }
}

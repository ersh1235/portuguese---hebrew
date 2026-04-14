import type { LeitnerBox, UserProgress } from "@/types";

/** Review intervals in days for each Leitner box */
export const LEITNER_INTERVALS: Record<LeitnerBox, number> = {
  1: 1,
  2: 2,
  3: 4,
  4: 8,
  5: 16,
};

export const BOX_LABELS: Record<LeitnerBox, string> = {
  1: "New",
  2: "Learning",
  3: "Familiar",
  4: "Practiced",
  5: "Mastered",
};

export const BOX_COLORS: Record<LeitnerBox, string> = {
  1: "#ef4444",
  2: "#f97316",
  3: "#eab308",
  4: "#22c55e",
  5: "#3b82f6",
};

/** Compute the next review date given a Leitner box number */
export function getNextReviewDate(box: LeitnerBox): Date {
  const days = LEITNER_INTERVALS[box];
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Advance or demote a card after a review attempt */
export function processReview(
  currentBox: LeitnerBox,
  correct: boolean
): { newBox: LeitnerBox; nextReviewAt: Date } {
  const newBox: LeitnerBox = correct
    ? (Math.min(currentBox + 1, 5) as LeitnerBox)
    : 1;
  return { newBox, nextReviewAt: getNextReviewDate(newBox) };
}

/** Is this card due for review right now? */
export function isDue(progress: UserProgress): boolean {
  return new Date(progress.next_review_at) <= new Date();
}

/**
 * Sort a list of progress records: overdue first, then by box ascending
 * so easier (lower box) cards surface before mastered ones.
 */
export function sortDueCards(cards: UserProgress[]): UserProgress[] {
  return [...cards]
    .filter(isDue)
    .sort((a, b) => {
      const diff = new Date(a.next_review_at).getTime() - new Date(b.next_review_at).getTime();
      if (diff !== 0) return diff;
      return a.leitner_box - b.leitner_box;
    });
}

/** Distribution summary for the stats panel */
export function boxDistribution(cards: UserProgress[]): Record<LeitnerBox, number> {
  const dist: Record<LeitnerBox, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const c of cards) dist[c.leitner_box]++;
  return dist;
}

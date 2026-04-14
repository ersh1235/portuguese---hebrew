/**
 * Spellcheck & Phonetic Correction Engine
 *
 * Handles two scripts:
 *   "he"  — Hebrew (RTL, Unicode 0x05D0–0x05EA)
 *   "pt"  — Portuguese / Latin alphabet
 *
 * Flow:
 *  1. Compute raw Levenshtein distance between typed and correct.
 *  2. Phonetically normalize both strings and recompute distance.
 *  3. If phonetic distance < raw distance → the error is purely
 *     phonetic (same sound, different letter) → very positive feedback.
 *  4. Produce a char-level diff so the UI can highlight mistakes.
 */

// ─── Phonetic normalization maps ────────────────────────────────────────────

/**
 * Hebrew characters that are phonetically interchangeable in
 * modern colloquial Hebrew (and therefore easy to confuse when typing).
 * Maps "confused" char → "canonical" char.
 */
const HE_PHONETIC: Record<string, string> = {
  // /t/ sounds: ת and ט are both /t/ in modern Hebrew
  "ת": "ט",
  // /kh/ sounds: כ (without dagesh) and ח are both /x/
  "כ": "ח",
  "ך": "ח", // final kaf
  // /s/ sounds: ס and שׂ (sin) both /s/ — normalise ס → ש
  "ס": "ש",
  // Alef/Ayin — both silent in modern Hebrew
  "ע": "א",
  // Tsadi — normalise final form
  "ץ": "צ",
  // Pe — normalise final form
  "ף": "פ",
  // Nun — final form
  "ן": "נ",
  // Mem — final form
  "ם": "מ",
  // Kaf — regular to final (handled above for ח)
  // Vav used as /u/ or /v/ — don't normalise (different sounds)
};

/**
 * Portuguese phonetic substitutions — pairs that sound alike
 * and are commonly confused by learners.
 */
const PT_PHONETIC: Record<string, string> = {
  // ç / ss / s are all /s/ before e, i
  "ç": "s",
  "ss": "s",
  // lh → ly sound
  "lh": "li",
  // nh → ny sound
  "nh": "ni",
  // rr → r (strong /r/)
  "rr": "r",
  // Brazilian: final -o → -u sound
  "ou": "o",
  // ão / am — nasal /aw̃/
  "ão": "am",
  // ei / ai confusion
  "ei": "ai",
  // x / ch both /ʃ/ in many words
  "ch": "x",
  // g / j before e, i both /ʒ/
  // (handled at word level — too context-sensitive here)
};

// ─── Core algorithms ─────────────────────────────────────────────────────────

/** Classic Levenshtein edit distance */
export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] =
        a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[m][n];
}

/** Apply a phonetic normalization map to reduce a string to canonical form */
function applyPhoneticMap(str: string, map: Record<string, string>): string {
  // Sort keys by length desc so multi-char sequences match first
  const keys = Object.keys(map).sort((a, b) => b.length - a.length);
  let result = str.toLowerCase();
  for (const key of keys) {
    result = result.split(key).join(map[key]);
  }
  return result;
}

/** Normalise a string for phonetic comparison based on its script */
export function normalizePhonetic(str: string, script: "he" | "pt"): string {
  const map = script === "he" ? HE_PHONETIC : PT_PHONETIC;
  return applyPhoneticMap(str.trim(), map);
}

// ─── Diff ──────────────────────────────────────────────────────────────────

export type DiffOp = "equal" | "substitute" | "insert" | "delete";

export interface DiffToken {
  op: DiffOp;
  typed: string;   // what the user wrote (empty for insert)
  correct: string; // what it should be (empty for delete)
}

/**
 * Backtrack Levenshtein DP to produce a char-level diff between
 * `typed` and `correct`.
 */
export function diffWords(typed: string, correct: string): DiffToken[] {
  const m = typed.length;
  const n = correct.length;

  // Build DP matrix
  const dp: number[][] = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] =
        typed[i - 1] === correct[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);
    }
  }

  // Backtrack
  const tokens: DiffToken[] = [];
  let i = m;
  let j = n;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && typed[i - 1] === correct[j - 1]) {
      tokens.unshift({ op: "equal", typed: typed[i - 1], correct: correct[j - 1] });
      i--; j--;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      tokens.unshift({ op: "substitute", typed: typed[i - 1], correct: correct[j - 1] });
      i--; j--;
    } else if (j > 0 && dp[i][j] === dp[i][j - 1] + 1) {
      tokens.unshift({ op: "insert", typed: "", correct: correct[j - 1] });
      j--;
    } else {
      tokens.unshift({ op: "delete", typed: typed[i - 1], correct: "" });
      i--;
    }
  }

  return tokens;
}

// ─── High-level correction result ─────────────────────────────────────────

export type ErrorType = "exact" | "phonetic" | "typo" | "wrong";

export interface CorrectionResult {
  isCorrect: boolean;
  errorType: ErrorType;
  rawDistance: number;
  phoneticDistance: number;
  diff: DiffToken[];
  /** 0–100 score */
  score: number;
}

/**
 * Main entry point.
 * Compare `typed` against `correct` and return a full correction result.
 *
 * @param typed      What the user entered
 * @param correct    The authoritative spelling
 * @param script     "he" for Hebrew input, "pt" for Portuguese input
 */
export function analyzeTyping(
  typed: string,
  correct: string,
  script: "he" | "pt" = "pt"
): CorrectionResult {
  const t = typed.trim();
  const c = correct.trim();

  if (t.toLowerCase() === c.toLowerCase()) {
    return {
      isCorrect: true,
      errorType: "exact",
      rawDistance: 0,
      phoneticDistance: 0,
      diff: c.split("").map((ch) => ({ op: "equal", typed: ch, correct: ch })),
      score: 100,
    };
  }

  const rawDistance = levenshtein(t.toLowerCase(), c.toLowerCase());
  const phoneticDistance = levenshtein(
    normalizePhonetic(t, script),
    normalizePhonetic(c, script)
  );

  const diff = diffWords(t, c);
  const maxLen = Math.max(t.length, c.length);

  let errorType: ErrorType;
  let score: number;

  if (phoneticDistance === 0) {
    // Sounds identical — pure phonetic substitution (e.g. ת vs ט)
    errorType = "phonetic";
    score = 95;
  } else if (rawDistance <= 2 && rawDistance <= Math.ceil(c.length * 0.3)) {
    // Very close — small typo
    errorType = "typo";
    score = Math.max(60, 100 - rawDistance * 15);
  } else if (phoneticDistance < rawDistance) {
    // Partially phonetic
    errorType = "phonetic";
    score = Math.max(40, 85 - phoneticDistance * 10);
  } else {
    errorType = "wrong";
    score = Math.max(0, 100 - (rawDistance / maxLen) * 100);
  }

  return {
    isCorrect: false,
    errorType,
    rawDistance,
    phoneticDistance,
    diff,
    score: Math.round(score),
  };
}

// ─── Feedback messages ────────────────────────────────────────────────────

const FEEDBACK_EN: Record<ErrorType, (typed: string, correct: string) => string> = {
  exact: () => "Perfect! Exactly right.",
  phonetic: (typed, correct) =>
    `You wrote "${typed}" — and you're actually right in how it sounds! The correct spelling is "${correct}", but your version reflects the pronunciation perfectly. Just remember the spelling for next time.`,
  typo: (typed, correct) =>
    `Almost! You wrote "${typed}" but the correct spelling is "${correct}". Very close — just a small slip.`,
  wrong: (_, correct) =>
    `Not quite. The correct spelling is "${correct}". Keep practising!`,
};

const FEEDBACK_HE: Record<ErrorType, (typed: string, correct: string) => string> = {
  exact: () => "מושלם! כתבת נכון לחלוטין.",
  phonetic: (typed, correct) =>
    `כתבת "${typed}" — ואתה בעצם צודק מבחינת ההגייה! האיות הנכון הוא "${correct}", אבל הגרסה שלך משקפת את ההגייה בצורה מושלמת. רק זכור את האיות לפעם הבאה.`,
  typo: (typed, correct) =>
    `כמעט! כתבת "${typed}" אבל האיות הנכון הוא "${correct}". קרוב מאוד — רק טעות קטנה.`,
  wrong: (_, correct) =>
    `לא בדיוק. האיות הנכון הוא "${correct}". המשך להתאמן!`,
};

export function getTypingFeedback(
  result: CorrectionResult,
  typed: string,
  correct: string,
  lang: "en" | "he" = "en"
): string {
  const map = lang === "he" ? FEEDBACK_HE : FEEDBACK_EN;
  return map[result.errorType](typed, correct);
}

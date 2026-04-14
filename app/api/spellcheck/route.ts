import { type NextRequest, NextResponse } from "next/server";
import { analyzeTyping, getTypingFeedback } from "@/lib/utils/spellcheck";
import type { SourceLanguage } from "@/types";

export interface SpellcheckRequest {
  typed: string;
  correct: string;
  script?: "he" | "pt";
  sourceLanguage?: SourceLanguage;
}

export interface SpellcheckResponse {
  isCorrect: boolean;
  errorType: "exact" | "phonetic" | "typo" | "wrong";
  score: number;
  rawDistance: number;
  phoneticDistance: number;
  feedback: string;
  diff: Array<{
    op: "equal" | "substitute" | "insert" | "delete";
    typed: string;
    correct: string;
  }>;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body = await req.json().catch(() => null) as SpellcheckRequest | null;

  if (!body?.typed || !body?.correct) {
    return NextResponse.json({ error: "typed and correct are required" }, { status: 400 });
  }

  const { typed, correct, script = "pt", sourceLanguage = "en" } = body;

  const result = analyzeTyping(typed, correct, script);
  const feedback = getTypingFeedback(result, typed, correct, sourceLanguage);

  const response: SpellcheckResponse = {
    isCorrect: result.isCorrect,
    errorType: result.errorType,
    score: result.score,
    rawDistance: result.rawDistance,
    phoneticDistance: result.phoneticDistance,
    feedback,
    diff: result.diff,
  };

  return NextResponse.json(response);
}

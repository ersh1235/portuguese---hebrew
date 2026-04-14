import { type NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import type { FeedbackRequest, PhoneticFeedback } from "@/types";

const client = new Anthropic();

const SYSTEM: Record<string, string> = {
  en: `You are a Portuguese pronunciation coach giving feedback to an English speaker.
Compare the target Portuguese word/phrase with the user's transcription.
Calculate phonetic similarity and give specific, actionable feedback.
Always respond with ONLY a JSON object — no prose, no markdown, no backticks:
{"score": <0-100>, "feedback": "<one concise sentence>", "corrections": ["<specific tip>", ...], "encouragement": "<motivating sentence>"}`,

  he: `אתה מאמן הגייה פורטוגלית שנותן משוב לדובר עברית.
השווה את המילה/ביטוי הפורטוגלי עם תמלול הדיבור של המשתמש.
חשב דמיון פונטי ותן משוב ספציפי ומעשי.
ענה תמיד ONLY עם אובייקט JSON — ללא פרוזה, ללא markdown, ללא backticks:
{"score": <0-100>, "feedback": "<משפט תמציתי>", "corrections": ["<טיפ ספציפי>", ...], "encouragement": "<משפט מעודד>"}`,
};

export async function POST(req: NextRequest): Promise<NextResponse> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "ANTHROPIC_API_KEY not configured" }, { status: 503 });
  }

  const body = await req.json().catch(() => null) as FeedbackRequest | null;
  if (!body?.target || !body?.transcribed) {
    return NextResponse.json({ error: "target and transcribed are required" }, { status: 400 });
  }

  const { target, transcribed, sourceLanguage = "en" } = body;

  try {
    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 256,
      system: SYSTEM[sourceLanguage] ?? SYSTEM.en,
      messages: [
        {
          role: "user",
          content: `Target: "${target}"\nUser said: "${transcribed}"`,
        },
      ],
    });

    const raw = message.content[0].type === "text" ? message.content[0].text : "";
    const feedback = JSON.parse(raw) as PhoneticFeedback;

    return NextResponse.json(feedback);
  } catch (err) {
    // Fallback scoring when Claude is unavailable or JSON parse fails
    const similarity = roughSimilarity(target.toLowerCase(), transcribed.toLowerCase());
    const fallback: PhoneticFeedback = {
      score: similarity,
      feedback: similarity > 70 ? "Good attempt!" : "Keep practising.",
      corrections: [],
      encouragement: "Every repetition builds fluency.",
    };
    console.error("[feedback]", err);
    return NextResponse.json(fallback);
  }
}

/** Rough Jaccard similarity as a fallback (0–100) */
function roughSimilarity(a: string, b: string): number {
  const setA = new Set(a.split(""));
  const setB = new Set(b.split(""));
  const intersection = [...setA].filter((c) => setB.has(c)).length;
  const union = new Set([...setA, ...setB]).size;
  return union === 0 ? 0 : Math.round((intersection / union) * 100);
}

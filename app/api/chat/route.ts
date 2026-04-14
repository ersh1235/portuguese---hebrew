import { type NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import type { ChatRequest } from "@/types";

const client = new Anthropic();

function buildSystem(req: ChatRequest): string {
  const { scenario, sourceLanguage } = req;
  const nativeLang = sourceLanguage === "he" ? "Hebrew" : "English";
  return `You are playing the role of a ${scenario.role} in ${scenario.location}.
You are having a short conversation in Portuguese (${scenario.region === "BR" ? "Brazilian Portuguese" : "European Portuguese"}) with a language learner.

Rules:
1. Speak ONLY in Portuguese in your main reply (1–3 sentences, ${scenario.difficulty} level).
2. On a separate line, prefixed with [${nativeLang.toUpperCase()}]:, add a short note in ${nativeLang}:
   - If the user made an error: gently correct it.
   - If the user was correct: one word of encouragement.
   - If this is the opening turn: brief context about the scene.
3. Keep the roleplay immersive and realistic.
4. Do not break character.`;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "ANTHROPIC_API_KEY not configured" }, { status: 503 });
  }

  const body = await req.json().catch(() => null) as ChatRequest | null;
  if (!body?.scenario || !body?.messages) {
    return NextResponse.json({ error: "scenario and messages are required" }, { status: 400 });
  }

  try {
    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 300,
      system: buildSystem(body),
      messages: body.messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    });

    const raw = message.content[0].type === "text" ? message.content[0].text.trim() : "";

    // Split Portuguese reply from coach note
    const langPrefix = body.sourceLanguage === "he" ? "[HEBREW]:" : "[ENGLISH]:";
    const splitIdx = raw.indexOf(langPrefix);
    const portuguese = splitIdx > -1 ? raw.slice(0, splitIdx).trim() : raw;
    const correction = splitIdx > -1 ? raw.slice(splitIdx + langPrefix.length).trim() : undefined;

    return NextResponse.json({ content: portuguese, correction });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Chat failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

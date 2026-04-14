/**
 * /api/transcribe-he — Hebrew Speech-to-Text via OpenAI Whisper
 *
 * Accepts a multipart form with an "audio" field (Blob/File, up to 25 MB).
 * Returns:
 *   { text: string, confidence: "high"|"medium"|"low" }
 *
 * Confidence is estimated from text length heuristics (Whisper doesn't expose
 * a raw confidence score in the "text" response_format; for detailed word-level
 * scores use response_format: "verbose_json" if needed).
 *
 * Env required: OPENAI_API_KEY
 */

import { type NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export interface HeTranscribeResponse {
  text: string;
  confidence: "high" | "medium" | "low";
}

function estimateConfidence(text: string): "high" | "medium" | "low" {
  // Very short results or results with many Latin chars in a Hebrew transcription
  // suggest poor recognition quality.
  if (!text || text.trim().length < 2) return "low";
  const hebrewChars = (text.match(/[\u05D0-\u05EA]/g) ?? []).length;
  const ratio = hebrewChars / text.replace(/\s/g, "").length;
  if (ratio >= 0.7) return "high";
  if (ratio >= 0.4) return "medium";
  return "low";
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY not configured. Add it to .env.local." },
      { status: 503 }
    );
  }

  const form = await req.formData().catch(() => null);
  const audioFile = form?.get("audio");

  if (!audioFile || !(audioFile instanceof Blob)) {
    return NextResponse.json({ error: "audio field (Blob) is required" }, { status: 400 });
  }

  if (audioFile.size > 25 * 1024 * 1024) {
    return NextResponse.json({ error: "Audio exceeds 25 MB Whisper limit" }, { status: 400 });
  }
  if (audioFile.size < 1000) {
    // Likely silence or mic not captured
    return NextResponse.json<HeTranscribeResponse>(
      { text: "", confidence: "low" },
      { status: 200 }
    );
  }

  const client = new OpenAI({ apiKey });

  try {
    const file = new File([audioFile], "recording.webm", { type: audioFile.type || "audio/webm" });

    const transcription = await client.audio.transcriptions.create({
      file,
      model: "whisper-1",
      language: "he",        // Force Hebrew — improves accuracy significantly
      response_format: "text",
      prompt: "זהו תרגול עברית. המשתמש מדבר עברית.",  // Prompt nudges Whisper
    });

    const text = typeof transcription === "string"
      ? transcription
      : (transcription as { text: string }).text;

    const trimmed = text.trim();
    return NextResponse.json<HeTranscribeResponse>({
      text: trimmed,
      confidence: estimateConfidence(trimmed),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Transcription failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

import { type NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest): Promise<NextResponse> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "OPENAI_API_KEY not configured" }, { status: 503 });
  }

  const form = await req.formData().catch(() => null);
  const audioFile = form?.get("audio");

  if (!audioFile || !(audioFile instanceof Blob)) {
    return NextResponse.json({ error: "audio file is required" }, { status: 400 });
  }

  if (audioFile.size > 25 * 1024 * 1024) {
    return NextResponse.json({ error: "Audio file exceeds 25 MB limit" }, { status: 400 });
  }

  const client = new OpenAI({ apiKey });

  try {
    // Whisper requires a File object with a name
    const file = new File([audioFile], "recording.webm", { type: audioFile.type });

    const transcription = await client.audio.transcriptions.create({
      file,
      model: "whisper-1",
      language: "pt", // hint: we're learning Portuguese
      response_format: "text",
    });

    const text = typeof transcription === "string" ? transcription : (transcription as { text: string }).text;

    return NextResponse.json({ text: text.trim() });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Transcription failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

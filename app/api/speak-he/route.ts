/**
 * /api/speak-he — Hebrew Text-to-Speech via ElevenLabs
 *
 * Uses the eleven_multilingual_v2 model which supports Hebrew natively.
 * Voice IDs configurable via env:
 *   ELEVENLABS_VOICE_HE_F  — female Hebrew voice (default: Charlotte)
 *   ELEVENLABS_VOICE_HE_M  — male Hebrew voice   (default: Adam)
 *
 * Gender is selected via the request body: { text, gender?: "m"|"f" }
 * Results are cached in Supabase Storage under bucket "tts-cache" with key
 * prefix "he-".
 */

import { type NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";

const ELEVENLABS_API = "https://api.elevenlabs.io/v1";
const MODEL_ID = "eleven_multilingual_v2";
const MAX_CHARS = 500;

// Default multilingual voices that handle Hebrew well
const VOICE_F = process.env.ELEVENLABS_VOICE_HE_F ?? "XB0fDUnXU5powFXDhCwa"; // Charlotte
const VOICE_M = process.env.ELEVENLABS_VOICE_HE_M ?? "pNInz6obpgDQGcFmaJgB"; // Adam

function cacheKey(text: string, gender: "m" | "f"): string {
  return "he-" + createHash("sha256").update(`${gender}:${text}`).digest("hex").slice(0, 28);
}

async function getFromCache(key: string): Promise<Buffer | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return null;
  try {
    const res = await fetch(`${url}/storage/v1/object/public/tts-cache/${key}.mp3`);
    if (!res.ok) return null;
    return Buffer.from(await res.arrayBuffer());
  } catch {
    return null;
  }
}

async function saveToCache(key: string, audio: Buffer): Promise<void> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const token = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !token) return;
  try {
    await fetch(`${url}/storage/v1/object/tts-cache/${key}.mp3`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "audio/mpeg",
        "x-upsert": "false",
      },
      body: new Uint8Array(audio),
    });
  } catch {
    // non-fatal
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body = await req.json().catch(() => null);
  const { text, gender = "f" } = (body ?? {}) as { text?: string; gender?: "m" | "f" };

  if (!text || typeof text !== "string" || !text.trim()) {
    return NextResponse.json({ error: "text is required" }, { status: 400 });
  }
  if (text.length > MAX_CHARS) {
    return NextResponse.json({ error: `text exceeds ${MAX_CHARS} characters` }, { status: 400 });
  }

  const safeGender: "m" | "f" = gender === "m" ? "m" : "f";
  const voiceId = safeGender === "f" ? VOICE_F : VOICE_M;
  const key = cacheKey(text.trim(), safeGender);

  // Cache hit
  const cached = await getFromCache(key);
  if (cached) {
    return new NextResponse(new Uint8Array(cached), {
      headers: {
        "Content-Type": "audio/mpeg",
        "X-Cache": "HIT",
        "Cache-Control": "public, max-age=604800",
      },
    });
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "ELEVENLABS_API_KEY not configured. Add it to .env.local." },
      { status: 503 }
    );
  }

  const elevenRes = await fetch(`${ELEVENLABS_API}/text-to-speech/${voiceId}`, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "audio/mpeg",
    },
    body: JSON.stringify({
      text: text.trim(),
      model_id: MODEL_ID,
      voice_settings: {
        stability: 0.55,
        similarity_boost: 0.80,
        style: 0.0,
        use_speaker_boost: true,
      },
    }),
  });

  if (!elevenRes.ok) {
    const errText = await elevenRes.text();
    return NextResponse.json(
      { error: `ElevenLabs error ${elevenRes.status}`, detail: errText },
      { status: 502 }
    );
  }

  const audio = Buffer.from(await elevenRes.arrayBuffer());
  saveToCache(key, audio).catch(() => {});

  return new NextResponse(new Uint8Array(audio), {
    headers: {
      "Content-Type": "audio/mpeg",
      "X-Cache": "MISS",
      "Cache-Control": "public, max-age=604800",
    },
  });
}

import { type NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import type { Region } from "@/types";

const ELEVENLABS_API = "https://api.elevenlabs.io/v1";
const MODEL_ID = "eleven_multilingual_v2";
const MAX_CHARS = 2500;

const VOICES: Record<Region, string> = {
  PT: process.env.ELEVENLABS_VOICE_PT ?? "XrExE9yKIg1WjnnlVkGX",
  BR: process.env.ELEVENLABS_VOICE_BR ?? "pqHfZKP75CvOlQylNhV4",
};

function cacheKey(text: string, region: Region): string {
  return createHash("sha256").update(`${region}:${text}`).digest("hex").slice(0, 32);
}

// ── Supabase Storage cache ────────────────────────────────────────────────────

async function getFromCache(key: string): Promise<Buffer | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return null;
  try {
    const fileUrl = `${url}/storage/v1/object/public/tts-cache/${key}.mp3`;
    const res = await fetch(fileUrl);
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
    // Non-fatal — cache miss on next request is fine
  }
}

// ── Handler ───────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body = await req.json().catch(() => null);
  const { text, region } = (body ?? {}) as { text?: string; region?: string };

  if (!text || typeof text !== "string" || !text.trim()) {
    return NextResponse.json({ error: "text is required" }, { status: 400 });
  }
  if (!region || (region !== "PT" && region !== "BR")) {
    return NextResponse.json({ error: 'region must be "PT" or "BR"' }, { status: 400 });
  }
  if (text.length > MAX_CHARS) {
    return NextResponse.json({ error: `text exceeds ${MAX_CHARS} characters` }, { status: 400 });
  }

  const safeRegion = region as Region;
  const key = cacheKey(text.trim(), safeRegion);

  // Cache hit
  const cached = await getFromCache(key);
  if (cached) {
    return new NextResponse(new Uint8Array(cached), {
      headers: {
        "Content-Type": "audio/mpeg",
        "X-Cache": "HIT",
        "Cache-Control": "public, max-age=86400",
      },
    });
  }

  // Generate via ElevenLabs
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "ELEVENLABS_API_KEY not configured" }, { status: 503 });
  }

  const elevenRes = await fetch(`${ELEVENLABS_API}/text-to-speech/${VOICES[safeRegion]}`, {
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
        stability: 0.5,
        similarity_boost: 0.75,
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

  // Persist cache in background
  saveToCache(key, audio).catch(() => {});

  return new NextResponse(new Uint8Array(audio), {
    headers: {
      "Content-Type": "audio/mpeg",
      "X-Cache": "MISS",
      "Cache-Control": "public, max-age=86400",
    },
  });
}

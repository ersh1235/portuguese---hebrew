"use client";

import { useRef, useState, useCallback } from "react";
import type { Region } from "@/types";

interface UseAudioReturn {
  speak: (text: string, region: Region, speed?: number) => Promise<void>;
  stop: () => void;
  isLoading: boolean;
  isPlaying: boolean;
  activeSpeed: number | null;
  error: string | null;
}

/**
 * useAudio — fetches MP3 from /api/speak and plays it via the HTML5 Audio API.
 * speed=0.5 engages pitch-preserving slow-motion via audio.preservesPitch.
 */
export function useAudio(): UseAudioReturn {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSpeed, setActiveSpeed] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    setIsPlaying(false);
    setActiveSpeed(null);
  }, []);

  const speak = useCallback(
    async (text: string, region: Region, speed = 1.0) => {
      if (!text.trim()) return;
      stop();
      setError(null);
      setIsLoading(true);

      try {
        const res = await fetch("/api/speak", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: text.trim(), region, speed }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({})) as { error?: string };
          throw new Error(data.error ?? `Server error ${res.status}`);
        }

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);

        // Pitch-preserving time-stretch (phase vocoder in the browser)
        audio.playbackRate = speed;
        audio.preservesPitch = true;
        (audio as HTMLAudioElement & { webkitPreservesPitch?: boolean }).webkitPreservesPitch = true;

        audioRef.current = audio;

        audio.addEventListener("ended", () => {
          URL.revokeObjectURL(url);
          setIsPlaying(false);
          setActiveSpeed(null);
        });

        audio.addEventListener("error", () => {
          URL.revokeObjectURL(url);
          setIsPlaying(false);
          setActiveSpeed(null);
          setError("Audio playback failed");
        });

        await audio.play();
        setIsPlaying(true);
        setActiveSpeed(speed);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setIsLoading(false);
      }
    },
    [stop]
  );

  return { speak, stop, isLoading, isPlaying, activeSpeed, error };
}

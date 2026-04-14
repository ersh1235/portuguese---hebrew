"use client";

import { useRef, useState, useCallback } from "react";

type RecorderState = "idle" | "requesting" | "recording" | "processing" | "done" | "error";

interface UseVoiceRecorderReturn {
  state: RecorderState;
  transcript: string | null;
  error: string | null;
  start: () => Promise<void>;
  stop: () => void;
  reset: () => void;
}

/**
 * useVoiceRecorder — records audio via MediaRecorder, then sends the
 * resulting blob to /api/transcribe (Whisper) for transcription.
 */
export function useVoiceRecorder(): UseVoiceRecorderReturn {
  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [state, setState] = useState<RecorderState>("idle");
  const [transcript, setTranscript] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const stop = useCallback(() => {
    if (mediaRef.current && mediaRef.current.state !== "inactive") {
      mediaRef.current.stop();
    }
  }, []);

  const reset = useCallback(() => {
    stop();
    chunksRef.current = [];
    setState("idle");
    setTranscript(null);
    setError(null);
  }, [stop]);

  const start = useCallback(async () => {
    reset();
    setState("requesting");

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setState("error");
      setError("Microphone access denied");
      return;
    }

    const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
      ? "audio/webm;codecs=opus"
      : "audio/webm";

    const recorder = new MediaRecorder(stream, { mimeType });
    mediaRef.current = recorder;
    chunksRef.current = [];

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      setState("processing");

      const blob = new Blob(chunksRef.current, { type: mimeType });
      const form = new FormData();
      form.append("audio", blob, "recording.webm");

      try {
        const res = await fetch("/api/transcribe", { method: "POST", body: form });
        if (!res.ok) throw new Error(`Transcription failed (${res.status})`);
        const { text } = (await res.json()) as { text: string };
        setTranscript(text);
        setState("done");
      } catch (err) {
        setError((err as Error).message);
        setState("error");
      }
    };

    recorder.start(250); // collect chunks every 250ms
    setState("recording");
  }, [reset]);

  return { state, transcript, error, start, stop, reset };
}

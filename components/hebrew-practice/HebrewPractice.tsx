"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2, Mic, MicOff, Square, Loader2, ChevronRight, ChevronLeft,
  CheckCircle2, AlertCircle, RefreshCw, BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { HEBREW_PHRASES, HE_CATEGORIES, type HebrewPhrase, type HeCategory } from "@/lib/data/hebrew-phrases";
import type { HeTranscribeResponse } from "@/app/api/transcribe-he/route";

// ── Levenshtein for scoring ───────────────────────────────────────────────────
function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
  return dp[m][n];
}

function scoreMatch(typed: string, target: string): number {
  if (!typed) return 0;
  // Normalise: remove punctuation, collapse spaces
  const clean = (s: string) => s.replace(/[^\u05D0-\u05EAa-zA-Z0-9\s]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  const t = clean(typed), c = clean(target);
  if (t === c) return 100;
  const dist = levenshtein(t, c);
  const maxLen = Math.max(t.length, c.length, 1);
  return Math.max(0, Math.round((1 - dist / maxLen) * 100));
}

type ScoreLevel = "exact" | "close" | "partial" | "retry";

function scoreLevel(score: number): ScoreLevel {
  if (score >= 95) return "exact";
  if (score >= 75) return "close";
  if (score >= 45) return "partial";
  return "retry";
}

const SCORE_CONFIG: Record<ScoreLevel, { bg: string; border: string; text: string; emoji: string; label_pt: string; label_en: string }> = {
  exact:   { bg: "bg-green-50",  border: "border-green-300",  text: "text-green-700",  emoji: "🎯", label_pt: "Perfeito!",         label_en: "Perfect!" },
  close:   { bg: "bg-blue-50",   border: "border-blue-300",   text: "text-blue-700",   emoji: "🔊", label_pt: "Muito próximo!",    label_en: "Very close!" },
  partial: { bg: "bg-amber-50",  border: "border-amber-300",  text: "text-amber-700",  emoji: "📝", label_pt: "Quase lá!",         label_en: "Almost there!" },
  retry:   { bg: "bg-red-50",    border: "border-red-300",    text: "text-red-600",    emoji: "💪", label_pt: "Tenta de novo!",    label_en: "Try again!" },
};

// ── Recording hook ────────────────────────────────────────────────────────────
type RecordState = "idle" | "requesting" | "recording" | "processing" | "done" | "error";

function useHeRecorder(onResult: (text: string, confidence: "high" | "medium" | "low") => void) {
  const [state, setState] = useState<RecordState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopTimer = () => { if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; } };

  const start = useCallback(async () => {
    setError(null);
    setSeconds(0);
    setState("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream, { mimeType: MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "audio/ogg" });
      chunksRef.current = [];
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      mr.onstop = async () => {
        stopTimer();
        setState("processing");
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: mr.mimeType });
        try {
          const fd = new FormData();
          fd.append("audio", blob, "recording.webm");
          const res = await fetch("/api/transcribe-he", { method: "POST", body: fd });
          if (!res.ok) throw new Error(`Server error ${res.status}`);
          const data = await res.json() as HeTranscribeResponse;
          onResult(data.text, data.confidence);
          setState("done");
        } catch (e) {
          setError(e instanceof Error ? e.message : "Transcription failed");
          setState("error");
        }
      };
      mr.start(250);
      mediaRef.current = mr;
      setState("recording");
      timerRef.current = setInterval(() => setSeconds((s) => {
        if (s >= 60) { stop(); return s; }
        return s + 1;
      }), 1000);
    } catch {
      setError("Microphone access denied. Please allow microphone use.");
      setState("error");
    }
  }, [onResult]);

  const stop = useCallback(() => {
    stopTimer();
    if (mediaRef.current?.state === "recording") mediaRef.current.stop();
  }, []);

  const reset = useCallback(() => { setState("idle"); setError(null); setSeconds(0); }, []);

  return { state, error, seconds, start, stop, reset };
}

// ── Audio player hook ─────────────────────────────────────────────────────────
function useHeAudio() {
  const [loading, setLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const speak = useCallback(async (text: string, gender: "m" | "f" = "f", speed = 1.0) => {
    if (loading) return;
    audioRef.current?.pause();
    setLoading(true);
    try {
      const res = await fetch("/api/speak-he", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, gender }),
      });
      if (!res.ok) throw new Error(`TTS error ${res.status}`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.playbackRate = speed;
      (audio as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
      (audio as HTMLAudioElement & { webkitPreservesPitch?: boolean }).webkitPreservesPitch = true;
      audioRef.current = audio;
      audio.onplay = () => setPlaying(true);
      audio.onended = () => { setPlaying(false); URL.revokeObjectURL(url); };
      audio.onerror = () => setPlaying(false);
      await audio.play();
    } catch {
      // silent — user sees no TTS error; they can try again
    } finally {
      setLoading(false);
    }
  }, [loading]);

  return { speak, loading, playing };
}

// ── Main component ────────────────────────────────────────────────────────────
interface HebrewPracticeProps {
  /** "pt" = Portuguese UI (default), "en" = English UI */
  uiLang?: "pt" | "en";
}

export function HebrewPractice({ uiLang = "pt" }: HebrewPracticeProps) {
  const isBR = uiLang === "pt";
  const t = (pt: string, en: string) => isBR ? pt : en;

  // Phrase navigation
  const [category, setCategory] = useState<HeCategory>("all");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [gender, setGender] = useState<"m" | "f">("f");

  const phrases = category === "all" ? HEBREW_PHRASES : HEBREW_PHRASES.filter((p) => p.category === category);
  const phrase: HebrewPhrase | undefined = phrases[phraseIndex];

  // Score state
  const [transcribed, setTranscribed] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<"high" | "medium" | "low">("high");
  const [score, setScore] = useState<number | null>(null);

  // Reset score when phrase changes
  useEffect(() => {
    setTranscribed(null);
    setScore(null);
    recorder.reset();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phrase?.id]);

  const handleResult = useCallback((text: string, conf: "high" | "medium" | "low") => {
    setTranscribed(text);
    setConfidence(conf);
    if (phrase) setScore(scoreMatch(text, phrase.he));
  }, [phrase]);

  const recorder = useHeRecorder(handleResult);
  const audio = useHeAudio();
  const slowAudio = useHeAudio();

  if (!phrase) return (
    <div className="text-center text-charcoal/50 py-12">
      {t("Nenhuma frase nesta categoria.", "No phrases in this category.")}
    </div>
  );

  const level = score !== null ? scoreLevel(score) : null;
  const cfg = level ? SCORE_CONFIG[level] : null;

  const prev = () => { setPhraseIndex((i) => (i - 1 + phrases.length) % phrases.length); };
  const next = () => { setPhraseIndex((i) => (i + 1) % phrases.length); };

  return (
    <div className="space-y-5">

      {/* Category selector */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {HE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => { setCategory(cat.id as HeCategory); setPhraseIndex(0); }}
            className={cn(
              "shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap",
              category === cat.id
                ? "bg-terracotta text-white shadow-sm"
                : "bg-charcoal/8 text-charcoal/60 hover:bg-charcoal/12"
            )}
          >
            <span>{cat.emoji}</span>
            <span>{isBR ? cat.label_pt : cat.label_en}</span>
          </button>
        ))}
      </div>

      {/* Phrase card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={phrase.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="glass-card p-6 space-y-4"
        >
          {/* Difficulty badge */}
          <div className="flex items-center justify-between">
            <span className={cn(
              "text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide",
              phrase.difficulty === "beginner" ? "bg-green-100 text-green-700" :
              phrase.difficulty === "intermediate" ? "bg-amber-100 text-amber-700" :
              "bg-red-100 text-red-600"
            )}>
              {phrase.difficulty === "beginner" ? t("Iniciante", "Beginner") :
               phrase.difficulty === "intermediate" ? t("Intermédio", "Intermediate") :
               t("Avançado", "Advanced")}
            </span>
            <span className="text-xs text-charcoal/40">{phraseIndex + 1}/{phrases.length}</span>
          </div>

          {/* Hebrew text — large RTL */}
          <div className="text-center py-3">
            <p dir="rtl" lang="he" className="text-5xl font-bold text-charcoal leading-relaxed tracking-wide">
              {phrase.he}
            </p>
            <p className="text-sm font-mono text-charcoal/40 mt-2">/{phrase.phonetic}/</p>
          </div>

          {/* Translation */}
          <div className="flex items-start gap-3 pt-2 border-t border-charcoal/8">
            <div className="flex-1 space-y-0.5">
              <p className="text-sm font-semibold text-charcoal/80">
                🇧🇷 {phrase.pt}
              </p>
              <p className="text-xs text-charcoal/40">🇺🇸 {phrase.en}</p>
            </div>
            {phrase.audio_tip && (
              <div className="shrink-0 max-w-[120px]">
                <p className="text-xs text-amber-600 bg-amber-50 rounded-lg px-2 py-1 leading-tight">
                  💡 {phrase.audio_tip}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* TTS controls */}
      <div className="glass-card p-4">
        <p className="text-xs font-bold text-charcoal/40 uppercase tracking-wide mb-3">
          {t("Ouvir", "Listen")}
        </p>
        <div className="flex gap-3 flex-wrap">
          {/* Gender selector */}
          <div className="flex p-0.5 bg-charcoal/8 rounded-lg">
            {([["f", "👩", t("Feminino","Female")], ["m", "👨", t("Masculino","Male")]] as const).map(([g, emoji, label]) => (
              <button
                key={g}
                onClick={() => setGender(g)}
                className={cn(
                  "flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold transition-all",
                  gender === g ? "bg-white shadow-sm text-charcoal" : "text-charcoal/50"
                )}
              >
                {emoji} {label}
              </button>
            ))}
          </div>

          {/* Normal speed */}
          <button
            onClick={() => audio.speak(phrase.he, gender)}
            disabled={audio.loading || audio.playing}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all",
              "bg-terracotta text-white hover:bg-terracotta/90 disabled:opacity-50"
            )}
          >
            {audio.loading ? <Loader2 size={15} className="animate-spin" /> : <Volume2 size={15} />}
            {t("Normal", "Normal")}
          </button>

          {/* Slow speed */}
          <button
            onClick={() => slowAudio.speak(phrase.he, gender, 0.7)}
            disabled={slowAudio.loading || slowAudio.playing}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all",
              "bg-charcoal/10 text-charcoal hover:bg-charcoal/15 disabled:opacity-50"
            )}
          >
            {slowAudio.loading ? <Loader2 size={15} className="animate-spin" /> : <span className="text-base">🐢</span>}
            {t("Lento", "Slow")}
          </button>
        </div>
      </div>

      {/* Recording panel */}
      <div className="glass-card p-5 space-y-4">
        <p className="text-xs font-bold text-charcoal/40 uppercase tracking-wide">
          {t("A sua pronúncia", "Your pronunciation")}
        </p>

        {/* Record button */}
        <div className="flex flex-col items-center gap-3">
          {recorder.state === "idle" || recorder.state === "done" || recorder.state === "error" ? (
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => { recorder.reset(); recorder.start(); setTranscribed(null); setScore(null); }}
              className="w-20 h-20 rounded-full bg-terracotta text-white flex items-center justify-center shadow-lg hover:bg-terracotta/90 transition-all"
            >
              <Mic size={32} />
            </motion.button>
          ) : recorder.state === "recording" ? (
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={recorder.stop}
              className="w-20 h-20 rounded-full bg-red-500 text-white flex items-center justify-center shadow-lg"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
            >
              <Square size={28} />
            </motion.button>
          ) : (
            <div className="w-20 h-20 rounded-full bg-charcoal/10 flex items-center justify-center">
              <Loader2 size={28} className="animate-spin text-charcoal/50" />
            </div>
          )}

          {/* Timer */}
          {recorder.state === "recording" && (
            <p className="text-sm font-mono text-red-500 tabular-nums">
              {String(Math.floor(recorder.seconds / 60)).padStart(2, "0")}:{String(recorder.seconds % 60).padStart(2, "0")}
              <span className="text-xs text-charcoal/30 ml-1">/60s</span>
            </p>
          )}

          {/* State labels */}
          <p className="text-xs text-charcoal/40 text-center">
            {recorder.state === "idle" && t("Prima o botão para gravar", "Press the button to record")}
            {recorder.state === "requesting" && t("A pedir acesso ao microfone…", "Requesting microphone…")}
            {recorder.state === "recording" && t("A gravar… prima para parar", "Recording… press to stop")}
            {recorder.state === "processing" && t("A processar…", "Processing…")}
            {recorder.state === "done" && t("Gravação completa", "Recording complete")}
            {recorder.state === "error" && <span className="text-red-500">{recorder.error}</span>}
          </p>
        </div>

        {/* Transcription result */}
        <AnimatePresence>
          {transcribed !== null && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              {/* What we heard */}
              <div className="rounded-xl bg-charcoal/4 p-3">
                <p className="text-xs text-charcoal/40 mb-1 flex items-center gap-1">
                  <BookOpen size={11} />
                  {t("O que ouvimos", "What we heard")}
                  {confidence === "low" && (
                    <span className="ml-1 text-amber-500 flex items-center gap-0.5">
                      <AlertCircle size={10} />
                      {t("qualidade baixa", "low quality")}
                    </span>
                  )}
                </p>
                <p dir="rtl" lang="he" className="text-2xl font-bold text-charcoal">
                  {transcribed || <span className="text-charcoal/30 text-base italic">{t("(silêncio)", "(silence)")}</span>}
                </p>
              </div>

              {/* Score */}
              {score !== null && cfg && level && (
                <div className={cn("rounded-xl p-4 border-2 text-center", cfg.bg, cfg.border)}>
                  <span className="text-3xl">{cfg.emoji}</span>
                  <p className={cn("text-2xl font-black mt-1", cfg.text)}>{score}/100</p>
                  <p className={cn("text-sm font-bold mt-0.5", cfg.text)}>
                    {t(cfg.label_pt, cfg.label_en)}
                  </p>
                  {confidence === "low" && (
                    <p className="text-xs text-amber-600 mt-1">
                      {t("⚠️ O áudio estava fraco — tenta mais perto do microfone.", "⚠️ Audio was weak — try closer to the mic.")}
                    </p>
                  )}
                </div>
              )}

              {/* Retry */}
              <button
                onClick={() => { recorder.reset(); setTranscribed(null); setScore(null); }}
                className="flex items-center gap-2 text-xs text-charcoal/50 hover:text-charcoal transition-colors mx-auto"
              >
                <RefreshCw size={12} />
                {t("Tentar de novo", "Try again")}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-1">
        <Button variant="outline" size="sm" onClick={prev}>
          <ChevronLeft size={16} />
          {t("Anterior", "Previous")}
        </Button>
        <Button variant="outline" size="sm" onClick={next}>
          {t("Próxima", "Next")}
          <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  );
}

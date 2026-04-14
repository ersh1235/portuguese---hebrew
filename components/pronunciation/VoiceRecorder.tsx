"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Mic, Square, RotateCcw, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVoiceRecorder } from "@/lib/hooks/useVoiceRecorder";
import { useT } from "@/lib/i18n/translations";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface VoiceRecorderProps {
  onTranscript: (text: string) => void;
}

export function VoiceRecorder({ onTranscript }: VoiceRecorderProps) {
  const { state, transcript, error, start, stop, reset } = useVoiceRecorder();
  const { sourceLanguage } = useStore();
  const T = useT(sourceLanguage);

  // Propagate transcript up
  if (state === "done" && transcript) {
    onTranscript(transcript);
  }

  const isRecording = state === "recording";
  const isProcessing = state === "processing" || state === "requesting";

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Recording button */}
      <div className="relative">
        {isRecording && (
          <>
            <motion.div
              className="absolute inset-0 rounded-full bg-red-400"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute inset-0 rounded-full bg-red-300"
              animate={{ scale: [1, 1.7, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut", delay: 0.3 }}
            />
          </>
        )}

        <button
          onClick={isRecording ? stop : start}
          disabled={isProcessing}
          className={cn(
            "relative z-10 w-20 h-20 rounded-full flex items-center justify-center shadow-xl transition-all duration-200 active:scale-95",
            isRecording
              ? "bg-red-500 hover:bg-red-600"
              : isProcessing
              ? "bg-charcoal/20 cursor-wait"
              : "bg-terracotta hover:bg-terracotta-600"
          )}
        >
          {isProcessing ? (
            <Loader2 size={28} className="text-white animate-spin" />
          ) : isRecording ? (
            <Square size={24} className="text-white fill-white" />
          ) : (
            <Mic size={28} className="text-white" />
          )}
        </button>
      </div>

      {/* Status label */}
      <AnimatePresence mode="wait">
        <motion.p
          key={state}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          className="text-sm text-charcoal/60 font-medium"
        >
          {isRecording
            ? T.pronunciation.recording
            : isProcessing
            ? T.common.loading
            : state === "done"
            ? "✓ " + transcript
            : state === "error"
            ? "⚠ " + (error ?? T.common.error)
            : T.pronunciation.record}
        </motion.p>
      </AnimatePresence>

      {/* Reset */}
      {(state === "done" || state === "error") && (
        <Button variant="ghost" size="sm" onClick={reset} className="text-charcoal/50">
          <RotateCcw size={14} />
          {T.pronunciation.retry}
        </Button>
      )}
    </div>
  );
}

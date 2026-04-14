"use client";

import { motion } from "framer-motion";
import { AudioControls } from "@/components/flashcard/AudioControls";
import { cn } from "@/lib/utils";
import type { ChatMessage, Region } from "@/types";

interface MessageBubbleProps {
  message: ChatMessage;
  region: Region;
}

export function MessageBubble({ message, region }: MessageBubbleProps) {
  const isAssistant = message.role === "assistant";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      className={cn("flex items-end gap-2", isAssistant ? "justify-start" : "justify-end")}
    >
      {/* Avatar */}
      {isAssistant && (
        <div className="w-8 h-8 rounded-full bg-terracotta flex items-center justify-center text-white text-xs font-bold shrink-0">
          AI
        </div>
      )}

      <div className={cn("max-w-[75%] flex flex-col gap-1", isAssistant ? "items-start" : "items-end")}>
        {/* Bubble */}
        <div
          className={cn(
            "px-4 py-3 rounded-2xl text-sm leading-relaxed",
            isAssistant
              ? "bg-white/80 backdrop-blur-sm border border-white/30 text-charcoal rounded-bl-sm"
              : "bg-terracotta text-white rounded-br-sm"
          )}
        >
          {message.content}
        </div>

        {/* TTS button for AI messages */}
        {isAssistant && (
          <div className="px-1">
            <AudioControls
              text={message.content}
              region={region}
              size="sm"
              className="[&_button]:bg-charcoal/8 [&_button]:text-charcoal/60 [&_button]:hover:bg-charcoal/12"
            />
          </div>
        )}

        {/* Coach correction note */}
        {isAssistant && message.correction && (
          <div className="text-xs text-charcoal/50 italic px-1 max-w-xs leading-snug">
            💬 {message.correction}
          </div>
        )}

        {/* Timestamp */}
        <span className="text-[10px] text-charcoal/30 px-1">
          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>

      {/* User avatar */}
      {!isAssistant && (
        <div className="w-8 h-8 rounded-full bg-charcoal/20 flex items-center justify-center text-xs font-bold text-charcoal shrink-0">
          You
        </div>
      )}
    </motion.div>
  );
}

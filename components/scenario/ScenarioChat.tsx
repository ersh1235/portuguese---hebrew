"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mic, Loader2 } from "lucide-react";
import { MessageBubble } from "./MessageBubble";
import { Button } from "@/components/ui/button";
import { VoiceRecorder } from "@/components/pronunciation/VoiceRecorder";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import type { ChatMessage, Scenario } from "@/types";

interface ScenarioChatProps {
  scenario: Scenario;
}

let msgIdCounter = 0;
function nextId() { return `msg-${++msgIdCounter}`; }

export function ScenarioChat({ scenario }: ScenarioChatProps) {
  const { sourceLanguage, targetRegion } = useStore();
  const T = useT(sourceLanguage);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: nextId(),
      role: "assistant",
      content: scenario.opening_pt,
      timestamp: new Date(),
      correction: sourceLanguage === "he"
        ? `${scenario.title_he} — ${scenario.location}`
        : `${scenario.title_en} — ${scenario.location}`,
    },
  ]);
  const [input, setInput] = useState("");
  const [isAIThinking, setIsAIThinking] = useState(false);
  const [showVoice, setShowVoice] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isAIThinking) return;
      setInput("");
      setShowVoice(false);

      const userMsg: ChatMessage = {
        id: nextId(),
        role: "user",
        content: text.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsAIThinking(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [...messages, userMsg].map((m) => ({
              role: m.role,
              content: m.content,
            })),
            scenario,
            sourceLanguage,
          }),
        });

        if (!res.ok) throw new Error(`Chat error ${res.status}`);
        const { content, correction } = await res.json() as { content: string; correction?: string };

        setMessages((prev) => [
          ...prev,
          {
            id: nextId(),
            role: "assistant",
            content,
            correction,
            timestamp: new Date(),
          },
        ]);
      } catch (err) {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId(),
            role: "assistant",
            content: "Desculpe, houve um problema técnico. Pode repetir?",
            correction: (err as Error).message,
            timestamp: new Date(),
          },
        ]);
      } finally {
        setIsAIThinking(false);
      }
    },
    [messages, scenario, sourceLanguage, isAIThinking]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-200px)] w-full max-w-2xl mx-auto">
      {/* Scenario header */}
      <div className="px-4 py-3 bg-white/60 backdrop-blur-sm border-b border-white/30 flex items-center gap-3 rounded-t-2xl">
        <span className="text-2xl">{scenario.emoji}</span>
        <div>
          <p className="font-semibold text-charcoal text-sm">
            {sourceLanguage === "he" ? scenario.title_he : scenario.title_en}
          </p>
          <p className="text-xs text-charcoal/50">{scenario.location}</p>
        </div>
        <div className="ml-auto">
          <span className={cn(
            "text-xs px-2.5 py-1 rounded-full font-medium",
            targetRegion === "PT" ? "bg-terracotta/10 text-terracotta" : "bg-gold/10 text-gold-600"
          )}>
            {targetRegion === "PT" ? "🇵🇹 PT" : "🇧🇷 BR"}
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-cream/50">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} region={targetRegion} />
          ))}
        </AnimatePresence>

        {isAIThinking && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-end gap-2"
          >
            <div className="w-8 h-8 rounded-full bg-terracotta flex items-center justify-center text-white text-xs font-bold">AI</div>
            <div className="bg-white/80 border border-white/30 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
              {[0, 0.2, 0.4].map((d) => (
                <motion.div
                  key={d}
                  className="w-1.5 h-1.5 rounded-full bg-charcoal/30"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: d }}
                />
              ))}
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="px-4 py-3 bg-white/70 backdrop-blur-sm border-t border-white/30 rounded-b-2xl">
        <AnimatePresence>
          {showVoice && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-3 overflow-hidden"
            >
              <VoiceRecorder onTranscript={(t) => { setInput(t); setShowVoice(false); }} />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={T.scenario.reply}
            rows={1}
            className="flex-1 resize-none bg-charcoal/5 rounded-xl px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:ring-2 focus:ring-terracotta/30 max-h-28"
            style={{ overflowY: "auto" }}
          />
          <button
            onClick={() => setShowVoice((v) => !v)}
            className={cn(
              "p-2.5 rounded-xl transition-all",
              showVoice ? "bg-terracotta text-white" : "bg-charcoal/10 text-charcoal/60 hover:bg-charcoal/15"
            )}
          >
            <Mic size={18} />
          </button>
          <Button
            size="icon"
            variant="terracotta"
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isAIThinking}
            className="shrink-0"
          >
            {isAIThinking ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </Button>
        </div>
      </div>
    </div>
  );
}

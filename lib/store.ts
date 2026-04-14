"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Region, SourceLanguage, SlangLevel } from "@/types";

interface AppState {
  // User preferences
  sourceLanguage: SourceLanguage;
  targetRegion: Region;
  slangLevel: SlangLevel;
  autoPlayAudio: boolean;
  dailyGoal: number;

  // Session stats (reset daily)
  dailyProgress: number;
  sessionStreak: number;
  lastStudyDate: string | null;

  // Actions
  setSourceLanguage: (l: SourceLanguage) => void;
  setTargetRegion: (r: Region) => void;
  setSlangLevel: (l: SlangLevel) => void;
  setAutoPlayAudio: (v: boolean) => void;
  setDailyGoal: (n: number) => void;
  incrementProgress: () => void;
  resetDailyIfNeeded: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      sourceLanguage: "en",
      targetRegion: "PT",
      slangLevel: 1,
      autoPlayAudio: true,
      dailyGoal: 10,
      dailyProgress: 0,
      sessionStreak: 0,
      lastStudyDate: null,

      setSourceLanguage: (l) => set({ sourceLanguage: l }),
      setTargetRegion: (r) => set({ targetRegion: r }),
      setSlangLevel: (l) => set({ slangLevel: l }),
      setAutoPlayAudio: (v) => set({ autoPlayAudio: v }),
      setDailyGoal: (n) => set({ dailyGoal: n }),

      incrementProgress: () => {
        const today = new Date().toDateString();
        const { lastStudyDate, dailyProgress, sessionStreak } = get();
        const isNewDay = lastStudyDate !== today;
        set({
          dailyProgress: isNewDay ? 1 : dailyProgress + 1,
          sessionStreak: isNewDay ? sessionStreak + 1 : sessionStreak,
          lastStudyDate: today,
        });
      },

      resetDailyIfNeeded: () => {
        const today = new Date().toDateString();
        if (get().lastStudyDate !== today) {
          set({ dailyProgress: 0 });
        }
      },
    }),
    { name: "fala-ai-v1" }
  )
);

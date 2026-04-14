export type Region = "PT" | "BR";
export type SourceLanguage = "en" | "he";
export type SlangLevel = 0 | 1 | 2 | 3;
export type LeitnerBox = 1 | 2 | 3 | 4 | 5;
export type Difficulty = "beginner" | "intermediate" | "advanced";

// ── Vocabulary ────────────────────────────────────────────────────────────────

export interface VocabularyWord {
  id: string;
  word: string;
  translation_en: string;
  translation_he: string;
  phonetic: string;
  example_pt: string;
  example_en: string;
  example_he: string;
  region: Region | "Both";
  category: string;
  register: "formal" | "informal" | "slang" | "vulgar";
  slang_level: SlangLevel;
  tags: string[];
  audio_pt_url?: string;
  audio_br_url?: string;
  created_at: string;
}

// ── SRS / Progress ────────────────────────────────────────────────────────────

export interface UserProgress {
  id: string;
  user_id: string;
  vocabulary_id: string;
  leitner_box: LeitnerBox;
  next_review_at: string;
  last_reviewed_at?: string;
  correct_streak: number;
  total_reviews: number;
  created_at: string;
  // Joined
  word?: VocabularyWord;
}

// ── Settings ──────────────────────────────────────────────────────────────────

export interface UserSettings {
  user_id: string;
  source_language: SourceLanguage;
  target_region: Region;
  slang_level: SlangLevel;
  daily_goal: number;
  auto_play_audio: boolean;
}

// ── Flashcard ─────────────────────────────────────────────────────────────────

export type SwipeDirection = "left" | "right";

export interface FlashcardSessionItem {
  word: VocabularyWord;
  progress: UserProgress;
}

// ── Pronunciation ─────────────────────────────────────────────────────────────

export interface PhoneticFeedback {
  score: number; // 0–100
  feedback: string;
  corrections: string[];
  encouragement: string;
}

// ── Scenario / Chat ───────────────────────────────────────────────────────────

export interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  timestamp: Date;
  audioUrl?: string;
  correction?: string;
}

export interface Scenario {
  id: string;
  title_en: string;
  title_he: string;
  location: string;
  role: string;
  opening_pt: string;
  difficulty: Difficulty;
  region: Region;
  emoji: string;
}

// ── API payloads ──────────────────────────────────────────────────────────────

export interface SpeakRequest {
  text: string;
  region: Region;
  speed?: number;
}

export interface TranscribeResponse {
  text: string;
}

export interface FeedbackRequest {
  target: string;
  transcribed: string;
  sourceLanguage: SourceLanguage;
}

export interface ChatRequest {
  messages: { role: "user" | "assistant"; content: string }[];
  scenario: Scenario;
  sourceLanguage: SourceLanguage;
}

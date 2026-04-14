-- ─────────────────────────────────────────────────────────────────────────────
-- FalaAí Database Schema
-- Run this in your Supabase SQL editor
-- ─────────────────────────────────────────────────────────────────────────────

-- Vocabulary master table
CREATE TABLE IF NOT EXISTS vocabulary (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  word            TEXT NOT NULL,
  translation_en  TEXT NOT NULL DEFAULT '',
  translation_he  TEXT NOT NULL DEFAULT '',
  phonetic        TEXT NOT NULL DEFAULT '',
  example_pt      TEXT NOT NULL DEFAULT '',
  example_en      TEXT NOT NULL DEFAULT '',
  example_he      TEXT NOT NULL DEFAULT '',
  region          TEXT NOT NULL DEFAULT 'Both' CHECK (region IN ('PT', 'BR', 'Both')),
  category        TEXT NOT NULL DEFAULT 'general',
  register        TEXT NOT NULL DEFAULT 'informal' CHECK (register IN ('formal', 'informal', 'slang', 'vulgar')),
  slang_level     SMALLINT NOT NULL DEFAULT 0 CHECK (slang_level BETWEEN 0 AND 3),
  tags            TEXT[] NOT NULL DEFAULT '{}',
  audio_pt_url    TEXT,
  audio_br_url    TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- User SRS progress (one row per user × word)
CREATE TABLE IF NOT EXISTS user_progress (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  vocabulary_id     UUID NOT NULL REFERENCES vocabulary(id) ON DELETE CASCADE,
  leitner_box       SMALLINT NOT NULL DEFAULT 1 CHECK (leitner_box BETWEEN 1 AND 5),
  next_review_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_reviewed_at  TIMESTAMPTZ,
  correct_streak    SMALLINT NOT NULL DEFAULT 0,
  total_reviews     SMALLINT NOT NULL DEFAULT 0,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, vocabulary_id)
);

-- User preferences
CREATE TABLE IF NOT EXISTS settings (
  user_id           UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  source_language   TEXT NOT NULL DEFAULT 'en' CHECK (source_language IN ('en', 'he')),
  target_region     TEXT NOT NULL DEFAULT 'PT' CHECK (target_region IN ('PT', 'BR')),
  slang_level       SMALLINT NOT NULL DEFAULT 1 CHECK (slang_level BETWEEN 0 AND 3),
  daily_goal        SMALLINT NOT NULL DEFAULT 10,
  auto_play_audio   BOOLEAN NOT NULL DEFAULT true,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS policies
ALTER TABLE vocabulary ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "vocabulary_public_read" ON vocabulary FOR SELECT USING (true);

CREATE POLICY "user_progress_own" ON user_progress
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "settings_own" ON settings
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Supabase Storage bucket for TTS cache
INSERT INTO storage.buckets (id, name, public)
VALUES ('tts-cache', 'tts-cache', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "tts_cache_public_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'tts-cache');

CREATE POLICY "tts_cache_service_write" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'tts-cache');

-- Indexes
CREATE INDEX IF NOT EXISTS idx_user_progress_due
  ON user_progress (user_id, next_review_at)
  WHERE next_review_at <= NOW();

CREATE INDEX IF NOT EXISTS idx_vocabulary_region ON vocabulary (region);
CREATE INDEX IF NOT EXISTS idx_vocabulary_slang ON vocabulary (slang_level);

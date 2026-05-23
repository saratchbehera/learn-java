-- ============================================================
-- Pregnancy Journey App — Supabase Database Schema
-- ============================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── Profiles (extends Supabase auth.users) ──────────────────────────────────
CREATE TABLE IF NOT EXISTS public.profiles (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email           TEXT NOT NULL,
  name            TEXT NOT NULL DEFAULT '',
  phone           TEXT,
  avatar_url      TEXT,
  due_date        DATE NOT NULL DEFAULT CURRENT_DATE + INTERVAL '280 days',
  pregnancy_week  SMALLINT NOT NULL DEFAULT 1 CHECK (pregnancy_week BETWEEN 1 AND 42),
  country         TEXT NOT NULL DEFAULT 'US',
  language        TEXT NOT NULL DEFAULT 'en',
  religion        TEXT CHECK (religion IN ('Hindu','Muslim','Christian','Sikh','Buddhist','Jain','Jewish','Others')),
  astrology_preference BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- ─── Water Intake ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.water_intake (
  id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id   UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  amount    SMALLINT NOT NULL CHECK (amount > 0),
  unit      TEXT NOT NULL DEFAULT 'ml' CHECK (unit IN ('ml','oz')),
  date      DATE NOT NULL DEFAULT CURRENT_DATE,
  time      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_water_intake_user_date ON public.water_intake (user_id, date DESC);
ALTER TABLE public.water_intake ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own water intake" ON public.water_intake USING (auth.uid() = user_id);

-- ─── Weight Entries ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.weight_entries (
  id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id   UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  weight    DECIMAL(6,2) NOT NULL CHECK (weight > 0),
  unit      TEXT NOT NULL DEFAULT 'kg' CHECK (unit IN ('kg','lbs')),
  date      DATE NOT NULL DEFAULT CURRENT_DATE,
  week      SMALLINT CHECK (week BETWEEN 1 AND 42),
  note      TEXT
);

CREATE INDEX idx_weight_entries_user_date ON public.weight_entries (user_id, date DESC);
ALTER TABLE public.weight_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own weight entries" ON public.weight_entries USING (auth.uid() = user_id);

-- ─── Mood Entries ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.mood_entries (
  id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id   UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  mood      TEXT NOT NULL CHECK (mood IN ('happy','excited','calm','anxious','tired','sad','uncomfortable','nauseous')),
  note      TEXT,
  date      DATE NOT NULL DEFAULT CURRENT_DATE,
  time      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_mood_entries_user_date ON public.mood_entries (user_id, date DESC);
ALTER TABLE public.mood_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own mood entries" ON public.mood_entries USING (auth.uid() = user_id);

-- ─── Kick Counts ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.kick_counts (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  count         SMALLINT NOT NULL DEFAULT 0 CHECK (count >= 0),
  session_start TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  session_end   TIMESTAMPTZ,
  date          DATE NOT NULL DEFAULT CURRENT_DATE,
  week          SMALLINT CHECK (week BETWEEN 1 AND 42),
  note          TEXT
);

CREATE INDEX idx_kick_counts_user_date ON public.kick_counts (user_id, date DESC);
ALTER TABLE public.kick_counts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own kick counts" ON public.kick_counts USING (auth.uid() = user_id);

-- ─── Blood Pressure ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.blood_pressure (
  id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id   UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  systolic  SMALLINT NOT NULL CHECK (systolic BETWEEN 60 AND 250),
  diastolic SMALLINT NOT NULL CHECK (diastolic BETWEEN 40 AND 180),
  pulse     SMALLINT NOT NULL CHECK (pulse BETWEEN 30 AND 200),
  date      DATE NOT NULL DEFAULT CURRENT_DATE,
  time      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  note      TEXT
);

CREATE INDEX idx_blood_pressure_user_date ON public.blood_pressure (user_id, date DESC);
ALTER TABLE public.blood_pressure ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own blood pressure" ON public.blood_pressure USING (auth.uid() = user_id);

-- ─── Sleep Entries ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.sleep_entries (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  hours_slept   DECIMAL(4,2) NOT NULL CHECK (hours_slept BETWEEN 0 AND 24),
  quality       SMALLINT NOT NULL CHECK (quality BETWEEN 1 AND 5),
  date          DATE NOT NULL DEFAULT CURRENT_DATE,
  bedtime       TEXT NOT NULL,
  wake_time     TEXT NOT NULL,
  note          TEXT
);

CREATE INDEX idx_sleep_entries_user_date ON public.sleep_entries (user_id, date DESC);
ALTER TABLE public.sleep_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own sleep entries" ON public.sleep_entries USING (auth.uid() = user_id);

-- ─── Contraction Timer ──────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.contractions (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  start_time TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  end_time   TIMESTAMPTZ,
  duration   INTEGER,  -- seconds
  interval   INTEGER,  -- seconds since last contraction
  intensity  TEXT CHECK (intensity IN ('mild','moderate','strong')),
  date       DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE INDEX idx_contractions_user_date ON public.contractions (user_id, date DESC);
ALTER TABLE public.contractions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own contractions" ON public.contractions USING (auth.uid() = user_id);

-- ─── Appointments ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.appointments (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id          UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title            TEXT NOT NULL,
  doctor_name      TEXT NOT NULL DEFAULT '',
  location         TEXT NOT NULL DEFAULT '',
  date_time        TIMESTAMPTZ NOT NULL,
  type             TEXT NOT NULL DEFAULT 'Checkup' CHECK (type IN ('Checkup','Ultrasound','Blood Test','Dental','Specialist','Other')),
  notes            TEXT,
  reminder         BOOLEAN DEFAULT TRUE,
  reminder_minutes INTEGER DEFAULT 60
);

CREATE INDEX idx_appointments_user_date ON public.appointments (user_id, date_time ASC);
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own appointments" ON public.appointments USING (auth.uid() = user_id);

-- ─── Favorites (names, exercises, articles) ──────────────────────────────────
CREATE TABLE IF NOT EXISTS public.favorites (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  item_id      TEXT NOT NULL,
  item_type    TEXT NOT NULL CHECK (item_type IN ('name','exercise','article')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, item_id, item_type)
);

CREATE INDEX idx_favorites_user_type ON public.favorites (user_id, item_type);
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own favorites" ON public.favorites USING (auth.uid() = user_id);

-- ─── Journal Entries ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.journal_entries (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title        TEXT NOT NULL,
  content      TEXT NOT NULL,
  mood         TEXT CHECK (mood IN ('happy','excited','calm','anxious','tired','sad','uncomfortable','nauseous')),
  week         SMALLINT,
  photo_url    TEXT,
  date         DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_journal_user_date ON public.journal_entries (user_id, date DESC);
ALTER TABLE public.journal_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own journal entries" ON public.journal_entries USING (auth.uid() = user_id);

-- ─── Medicine Reminders ──────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.medicine_reminders (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  medicine_name TEXT NOT NULL,
  dosage        TEXT,
  frequency     TEXT NOT NULL DEFAULT 'Daily',
  reminder_time TEXT NOT NULL,
  start_date    DATE NOT NULL DEFAULT CURRENT_DATE,
  end_date      DATE,
  is_active     BOOLEAN DEFAULT TRUE,
  notes         TEXT
);

ALTER TABLE public.medicine_reminders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own medicine reminders" ON public.medicine_reminders USING (auth.uid() = user_id);

-- ─── Triggers for updated_at ─────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_journal_updated_at BEFORE UPDATE ON public.journal_entries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

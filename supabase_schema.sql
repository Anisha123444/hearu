-- Supabase Schema for HEAR YOU

-- Users Table
CREATE TABLE public.users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username TEXT NOT NULL,
    mobile TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Journal Entries
CREATE TABLE public.journal_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id),
    date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    content TEXT,
    stickers JSONB
);

-- Tarot History
CREATE TABLE public.tarot_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id),
    reading_type TEXT,
    cards_drawn TEXT,
    date TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Mood Tracking
CREATE TABLE public.mood_tracking (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id),
    mood TEXT,
    date TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Stats (Streaks, etc.)
CREATE TABLE public.user_stats (
    user_id UUID REFERENCES public.users(id) PRIMARY KEY,
    breath_streak INTEGER DEFAULT 0,
    last_breath_date TIMESTAMP WITH TIME ZONE
);

-- Saved Thoughts (History)
CREATE TABLE public.saved_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id),
    type TEXT,
    data TEXT,
    date TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

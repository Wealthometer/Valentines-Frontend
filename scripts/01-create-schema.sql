-- Valentine Platform Database Schema
-- Run this script to set up all required tables

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  display_name VARCHAR(255) NOT NULL,
  avatar_url VARCHAR(500),
  pronouns VARCHAR(50),
  bio TEXT,
  interests JSONB DEFAULT '[]'::jsonb,
  favorite_colors JSONB DEFAULT '[]'::jsonb,
  relationship_status VARCHAR(50) DEFAULT 'single', -- single, in_relationship, married, divorced, widowed
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create couples table
CREATE TABLE IF NOT EXISTS couples (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  user2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  matched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(50) DEFAULT 'active', -- active, paused, archived
  anniversary_date DATE,
  relationship_start_date DATE,
  custom_notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT different_users CHECK (user1_id != user2_id)
);

-- Create connection_requests table
CREATE TABLE IF NOT EXISTS connection_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  to_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  request_type VARCHAR(50) NOT NULL, -- manual_invite, match_suggestion
  status VARCHAR(50) DEFAULT 'pending', -- pending, accepted, rejected
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  responded_at TIMESTAMP,
  CONSTRAINT different_users CHECK (from_user_id != to_user_id)
);

-- Create love_letters table
CREATE TABLE IF NOT EXISTS love_letters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  couple_id UUID REFERENCES couples(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  tone VARCHAR(100), -- romantic, funny, poetic, sincere, playful, passionate
  theme VARCHAR(100), -- date_night, long_distance, anniversary, proposal, reconciliation
  ai_generated BOOLEAN DEFAULT false,
  customization_options JSONB DEFAULT '{}'::jsonb,
  version INT DEFAULT 1,
  parent_id UUID REFERENCES love_letters(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create valentine_cards table
CREATE TABLE IF NOT EXISTS valentine_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  couple_id UUID REFERENCES couples(id) ON DELETE CASCADE,
  design_template VARCHAR(100), -- elegant, modern, romantic, fun
  customization JSONB DEFAULT '{}'::jsonb,
  recipient_message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  sent_at TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create matches_suggestions table
CREATE TABLE IF NOT EXISTS matches_suggestions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  suggested_match_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  compatibility_score FLOAT NOT NULL,
  reason VARCHAR(255), -- interest_match, preference_match, location_match
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  dismissed_at TIMESTAMP,
  CONSTRAINT different_users CHECK (user_id != suggested_match_id)
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(100) NOT NULL, -- connection_request, message, match_suggestion, card_received, love_letter_received
  related_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  content TEXT NOT NULL,
  read_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create ai_generation_history table
CREATE TABLE IF NOT EXISTS ai_generation_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(100) NOT NULL, -- love_letter, card_message, suggestion
  prompt TEXT NOT NULL,
  ai_model VARCHAR(100) DEFAULT 'gpt-4',
  usage_tokens INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create couple_messages table (for real-time chat)
CREATE TABLE IF NOT EXISTS couple_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id UUID NOT NULL REFERENCES couples(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create couple_calendar table (for shared events)
CREATE TABLE IF NOT EXISTS couple_calendar (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id UUID NOT NULL REFERENCES couples(id) ON DELETE CASCADE,
  created_by_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  event_time TIME,
  category VARCHAR(100), -- anniversary, date_night, vacation, reminder, other
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indices for better query performance
CREATE INDEX idx_couples_user1 ON couples(user1_id);
CREATE INDEX idx_couples_user2 ON couples(user2_id);
CREATE INDEX idx_connection_requests_from ON connection_requests(from_user_id);
CREATE INDEX idx_connection_requests_to ON connection_requests(to_user_id);
CREATE INDEX idx_love_letters_user ON love_letters(user_id);
CREATE INDEX idx_love_letters_couple ON love_letters(couple_id);
CREATE INDEX idx_valentine_cards_user ON valentine_cards(user_id);
CREATE INDEX idx_valentine_cards_couple ON valentine_cards(couple_id);
CREATE INDEX idx_matches_suggestions_user ON matches_suggestions(user_id);
CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_ai_generation_history_user ON ai_generation_history(user_id);
CREATE INDEX idx_couple_messages_couple ON couple_messages(couple_id);
CREATE INDEX idx_couple_messages_sender ON couple_messages(sender_id);
CREATE INDEX idx_couple_calendar_couple ON couple_calendar(couple_id);

-- Enable RLS (Row Level Security) for privacy
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE couples ENABLE ROW LEVEL SECURITY;
ALTER TABLE connection_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE love_letters ENABLE ROW LEVEL SECURITY;
ALTER TABLE valentine_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches_suggestions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_generation_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE couple_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE couple_calendar ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view their own data" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own data" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Allow public read of user profiles" ON users
  FOR SELECT USING (true);

-- RLS Policies for couples table
CREATE POLICY "Only couple members can view couple data" ON couples
  FOR SELECT USING (auth.uid() = user1_id OR auth.uid() = user2_id);

CREATE POLICY "Only couple members can update couple data" ON couples
  FOR UPDATE USING (auth.uid() = user1_id OR auth.uid() = user2_id);

-- RLS Policies for connection_requests table
CREATE POLICY "Users can view requests involving them" ON connection_requests
  FOR SELECT USING (auth.uid() = from_user_id OR auth.uid() = to_user_id);

CREATE POLICY "Users can update requests sent to them" ON connection_requests
  FOR UPDATE USING (auth.uid() = to_user_id);

-- RLS Policies for love_letters table
CREATE POLICY "Users can view their own letters" ON love_letters
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Couple members can view couple letters" ON love_letters
  FOR SELECT USING (couple_id IN (
    SELECT id FROM couples WHERE auth.uid() = user1_id OR auth.uid() = user2_id
  ));

-- RLS Policies for valentine_cards table
CREATE POLICY "Users can view their own cards" ON valentine_cards
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Couple members can view couple cards" ON valentine_cards
  FOR SELECT USING (couple_id IN (
    SELECT id FROM couples WHERE auth.uid() = user1_id OR auth.uid() = user2_id
  ));

-- RLS Policies for notifications table
CREATE POLICY "Users can view their own notifications" ON notifications
  FOR SELECT USING (auth.uid() = user_id);

-- RLS Policies for couple_messages table
CREATE POLICY "Couple members can view couple messages" ON couple_messages
  FOR SELECT USING (couple_id IN (
    SELECT id FROM couples WHERE auth.uid() = user1_id OR auth.uid() = user2_id
  ));

-- RLS Policies for couple_calendar table
CREATE POLICY "Couple members can view couple calendar" ON couple_calendar
  FOR SELECT USING (couple_id IN (
    SELECT id FROM couples WHERE auth.uid() = user1_id OR auth.uid() = user2_id
  ));

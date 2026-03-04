-- Create Campaign Stages Enum
CREATE TYPE campaign_stage AS ENUM ('discovery', 'creative', 'active', 'reporting');

-- Create Campaigns Table
CREATE TABLE IF NOT EXISTS campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  title TEXT NOT NULL,
  client_name TEXT NOT NULL,
  budget DECIMAL(12, 2) DEFAULT 0,
  stage campaign_stage DEFAULT 'discovery',
  platform TEXT DEFAULT 'Meta Ads',
  description TEXT,
  user_id UUID REFERENCES auth.users(id)
);

-- Enable Row Level Security
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;

-- Create Policies
CREATE POLICY "Users can view their own campaigns" 
  ON campaigns FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own campaigns" 
  ON campaigns FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own campaigns" 
  ON campaigns FOR UPDATE 
  USING (auth.uid() = user_id);

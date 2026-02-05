/*
  # Trivia Learning Game Database Schema

  1. New Tables
    - `fields`
      - `id` (uuid, primary key)
      - `name` (text) - Professional field name (e.g., "Information Technology")
      - `description` (text) - Brief description of the field
      - `icon_name` (text) - Lucide icon name for UI
      - `color` (text) - Primary color for the field (hex code)
      - `created_at` (timestamptz)
    
    - `subcategories`
      - `id` (uuid, primary key)
      - `field_id` (uuid, foreign key to fields)
      - `name` (text) - Subcategory name (e.g., "Software Development")
      - `description` (text) - Brief description
      - `created_at` (timestamptz)
    
    - `questions`
      - `id` (uuid, primary key)
      - `field_id` (uuid, foreign key to fields)
      - `subcategory_id` (uuid, foreign key to subcategories)
      - `question_text` (text) - The question
      - `option_a` through `option_e` (text) - Five answer options
      - `correct_answer` (text) - Letter of correct option ('a', 'b', 'c', 'd', 'e')
      - `explanation` (text) - Educational explanation of the answer
      - `difficulty` (text) - 'beginner', 'intermediate', 'advanced'
      - `is_brain_teaser` (boolean) - Whether this is a brain teaser question
      - `brain_teaser_type` (text) - 'logic', 'scenario', 'problem_solving', or null
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (no authentication required)
*/

-- Create fields table
CREATE TABLE IF NOT EXISTS fields (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  icon_name text NOT NULL,
  color text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create subcategories table
CREATE TABLE IF NOT EXISTS subcategories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  field_id uuid NOT NULL REFERENCES fields(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create questions table
CREATE TABLE IF NOT EXISTS questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  field_id uuid NOT NULL REFERENCES fields(id) ON DELETE CASCADE,
  subcategory_id uuid NOT NULL REFERENCES subcategories(id) ON DELETE CASCADE,
  question_text text NOT NULL,
  option_a text NOT NULL,
  option_b text NOT NULL,
  option_c text NOT NULL,
  option_d text NOT NULL,
  option_e text NOT NULL,
  correct_answer text NOT NULL CHECK (correct_answer IN ('a', 'b', 'c', 'd', 'e')),
  explanation text NOT NULL,
  difficulty text NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  is_brain_teaser boolean DEFAULT false,
  brain_teaser_type text CHECK (brain_teaser_type IN ('logic', 'scenario', 'problem_solving', NULL)),
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE fields ENABLE ROW LEVEL SECURITY;
ALTER TABLE subcategories ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access to fields"
  ON fields FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to subcategories"
  ON subcategories FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to questions"
  ON questions FOR SELECT
  TO anon
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_subcategories_field_id ON subcategories(field_id);
CREATE INDEX IF NOT EXISTS idx_questions_field_id ON questions(field_id);
CREATE INDEX IF NOT EXISTS idx_questions_subcategory_id ON questions(subcategory_id);
CREATE INDEX IF NOT EXISTS idx_questions_difficulty ON questions(difficulty);
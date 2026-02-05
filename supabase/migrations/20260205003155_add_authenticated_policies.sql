/*
  # Add authenticated user policies

  1. Changes
    - Add SELECT policies for authenticated users on all tables
    - Ensures both anonymous and authenticated users can read data

  2. Security
    - Maintains RLS while allowing both user types to read data
*/

-- Add policies for authenticated users
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'fields' 
    AND policyname = 'Allow authenticated read access to fields'
  ) THEN
    CREATE POLICY "Allow authenticated read access to fields"
      ON fields FOR SELECT
      TO authenticated
      USING (true);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'subcategories' 
    AND policyname = 'Allow authenticated read access to subcategories'
  ) THEN
    CREATE POLICY "Allow authenticated read access to subcategories"
      ON subcategories FOR SELECT
      TO authenticated
      USING (true);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'questions' 
    AND policyname = 'Allow authenticated read access to questions'
  ) THEN
    CREATE POLICY "Allow authenticated read access to questions"
      ON questions FOR SELECT
      TO authenticated
      USING (true);
  END IF;
END $$;
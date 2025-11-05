-- ============================================================================
-- MeuApp - Database Schema (Fase 1)
-- Supabase/PostgreSQL
-- ============================================================================
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- PROFILES TABLE
-- ============================================================================
CREATE TABLE profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  display_name text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE
  profiles ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view own profile" ON profiles FOR
SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles FOR
UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles FOR
INSERT
  WITH CHECK (auth.uid() = id);

-- ============================================================================
-- MODULES DEFINITIONS TABLE (Global module metadata)
-- ============================================================================
CREATE TABLE modules_definitions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  title text NOT NULL,
  description text,
  icon text,
  created_at timestamptz DEFAULT now()
);

-- Public read access (no RLS needed - allow all to read)
ALTER TABLE
  modules_definitions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view modules" ON modules_definitions FOR
SELECT
  USING (true);

-- Insert default modules
INSERT INTO
  modules_definitions (key, title, description, icon)
VALUES
  (
    'tasks',
    'Tarefas',
    'Gerencie suas tarefas diárias',
    'checklist'
  ),
  (
    'inspirations',
    'Inspirações',
    'Capture suas inspirações e ideias',
    'light-bulb'
  ),
  (
    'thoughts',
    'Pensamentos',
    'Registre seus pensamentos e reflexões',
    'comment'
  ),
  (
    'finance',
    'Financeiro',
    'Controle suas finanças pessoais',
    'graph'
  );

-- ============================================================================
-- USER MODULES TABLE (User module preferences)
-- ============================================================================
CREATE TABLE user_modules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  module_key text NOT NULL,
  visible boolean DEFAULT true,
  position int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, module_key)
);

-- Enable RLS
ALTER TABLE
  user_modules ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can manage own module preferences" ON user_modules USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- ITEMS TABLE (Generic items for tasks, inspirations, thoughts)
-- ============================================================================
CREATE TABLE items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  module_key text NOT NULL,
  title text NOT NULL,
  content text,
  date date NOT NULL,
  is_public boolean DEFAULT false,
  completed boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create index for faster queries
CREATE INDEX items_user_date_idx ON items(user_id, date);

CREATE INDEX items_module_idx ON items(module_key);

-- Enable RLS
ALTER TABLE
  items ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can manage own items" ON items USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Public items can be read by anyone
CREATE POLICY "Public items are viewable by everyone" ON items FOR
SELECT
  USING (is_public = true);

-- ============================================================================
-- CATEGORIES TABLE (Public categories for all users)
-- ============================================================================
CREATE TABLE categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  description text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS - public read
ALTER TABLE
  categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view categories" ON categories FOR
SELECT
  USING (true);

-- Only authenticated users with admin claim can insert/update
-- For MVP, categories will be seeded via SQL
-- Insert default categories
INSERT INTO
  categories (code, description)
VALUES
  ('FOOD', 'Alimentação'),
  ('TRANSPORT', 'Transporte'),
  ('HOUSING', 'Moradia'),
  ('UTILITIES', 'Contas e Serviços'),
  ('HEALTH', 'Saúde'),
  ('EDUCATION', 'Educação'),
  ('ENTERTAINMENT', 'Entretenimento'),
  ('SHOPPING', 'Compras'),
  ('SALARY', 'Salário'),
  ('INVESTMENT', 'Investimentos'),
  ('OTHER_INCOME', 'Outras Receitas'),
  ('OTHER_EXPENSE', 'Outras Despesas');

-- ============================================================================
-- TRANSACTIONS TABLE (Financial transactions)
-- ============================================================================
CREATE TABLE transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  category_id uuid REFERENCES categories(id),
  amount numeric(12, 2) NOT NULL,
  type text CHECK (type IN ('debit', 'credit')) NOT NULL,
  date date NOT NULL,
  note text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create index for faster queries
CREATE INDEX transactions_user_date_idx ON transactions(user_id, date);

CREATE INDEX transactions_type_idx ON transactions(type);

-- Enable RLS
ALTER TABLE
  transactions ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can manage own transactions" ON transactions USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- FUNCTIONS
-- ============================================================================
-- Function to automatically update updated_at timestamp
CREATE
OR REPLACE FUNCTION update_updated_at_column() RETURNS TRIGGER AS $ $ BEGIN NEW.updated_at = now();

RETURN NEW;

END;

$ $ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE
UPDATE
  ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_modules_updated_at BEFORE
UPDATE
  ON user_modules FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_items_updated_at BEFORE
UPDATE
  ON items FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_transactions_updated_at BEFORE
UPDATE
  ON transactions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- FUNCTION: Initialize user defaults after signup
-- ============================================================================
CREATE
OR REPLACE FUNCTION handle_new_user() RETURNS TRIGGER AS $ $ BEGIN -- Create profile
INSERT INTO
  public.profiles (id, email, display_name)
VALUES
  (
    NEW.id,
    NEW.email,
    COALESCE(
      NEW.raw_user_meta_data ->> 'display_name',
      split_part(NEW.email, '@', 1)
    )
  );

-- Create default module preferences
INSERT INTO
  public.user_modules (user_id, module_key, visible, position)
SELECT
  NEW.id,
  key,
  true,
  CASE
    WHEN key = 'tasks' THEN 0
    WHEN key = 'inspirations' THEN 1
    WHEN key = 'thoughts' THEN 2
    WHEN key = 'finance' THEN 3
    ELSE 99
  END
FROM
  public.modules_definitions;

RETURN NEW;

END;

$ $ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to run after user signup
CREATE TRIGGER on_auth_user_created
AFTER
INSERT
  ON auth.users FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================================================
-- GRANT PERMISSIONS
-- ============================================================================
-- Grant necessary permissions to authenticated users
GRANT USAGE ON SCHEMA public TO authenticated;

GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;

GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- ============================================================================
-- NOTES
-- ============================================================================
-- 1. Run this script in your Supabase SQL Editor
-- 2. The trigger handle_new_user() will automatically create profile and 
--    default module preferences when a user signs up
-- 3. Categories are pre-seeded and public (read-only for users)
-- 4. All user data is protected by RLS policies
-- 5. For admin operations (like adding categories), use the Supabase dashboard
--    or service role key
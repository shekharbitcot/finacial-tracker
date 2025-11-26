-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  color TEXT DEFAULT '#3B82F6',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_by UUID NOT NULL REFERENCES auth.users(id)
);

-- Create tags table
CREATE TABLE IF NOT EXISTS tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  color TEXT DEFAULT '#10B981',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_by UUID NOT NULL REFERENCES auth.users(id)
);

-- Create transaction_tags junction table
CREATE TABLE IF NOT EXISTS transaction_tags (
  transaction_id UUID NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  PRIMARY KEY (transaction_id, tag_id)
);

-- Add category_id and receipt_url columns to transactions if not exists
ALTER TABLE transactions 
ADD COLUMN IF NOT EXISTS category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
ADD COLUMN IF NOT EXISTS receipt_url TEXT,
ADD COLUMN IF NOT EXISTS reconciled BOOLEAN DEFAULT false;

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_categories_company_id ON categories(company_id);
CREATE INDEX IF NOT EXISTS idx_tags_company_id ON tags(company_id);
CREATE INDEX IF NOT EXISTS idx_transaction_tags_tag_id ON transaction_tags(tag_id);
CREATE INDEX IF NOT EXISTS idx_transactions_category_id ON transactions(category_id);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE transaction_tags ENABLE ROW LEVEL SECURITY;

-- RLS Policies for categories
CREATE POLICY "Users can view categories in their companies" ON categories
  FOR SELECT USING (company_id IN (SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()));

CREATE POLICY "Users can create categories in their companies" ON categories
  FOR INSERT WITH CHECK (company_id IN (SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()));

CREATE POLICY "Users can update categories in their companies" ON categories
  FOR UPDATE USING (company_id IN (SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()));

CREATE POLICY "Owners and admins can delete categories" ON categories
  FOR DELETE USING (company_id IN (SELECT company_id FROM user_company_roles WHERE user_id = auth.uid() AND role IN ('owner', 'admin')));

-- RLS Policies for tags
CREATE POLICY "Users can view tags in their companies" ON tags
  FOR SELECT USING (company_id IN (SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()));

CREATE POLICY "Users can create tags in their companies" ON tags
  FOR INSERT WITH CHECK (company_id IN (SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()));

CREATE POLICY "Users can update tags in their companies" ON tags
  FOR UPDATE USING (company_id IN (SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()));

CREATE POLICY "Owners and admins can delete tags" ON tags
  FOR DELETE USING (company_id IN (SELECT company_id FROM user_company_roles WHERE user_id = auth.uid() AND role IN ('owner', 'admin')));

-- RLS Policies for transaction_tags
CREATE POLICY "Users can view transaction tags" ON transaction_tags
  FOR SELECT USING (transaction_id IN (SELECT id FROM transactions WHERE company_id IN (SELECT company_id FROM user_company_roles WHERE user_id = auth.uid())));

CREATE POLICY "Users can create transaction tags" ON transaction_tags
  FOR INSERT WITH CHECK (transaction_id IN (SELECT id FROM transactions WHERE company_id IN (SELECT company_id FROM user_company_roles WHERE user_id = auth.uid())));

CREATE POLICY "Users can delete transaction tags" ON transaction_tags
  FOR DELETE USING (transaction_id IN (SELECT id FROM transactions WHERE company_id IN (SELECT company_id FROM user_company_roles WHERE user_id = auth.uid())));

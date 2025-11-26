-- Create categories table for transaction organization
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('income', 'expense', 'both')),
  color VARCHAR(7) DEFAULT '#6B7280',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(company_id, name)
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view categories for their companies
CREATE POLICY "Users can view company categories"
  ON categories FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_company_roles
      WHERE user_company_roles.company_id = categories.company_id
      AND user_company_roles.user_id = auth.uid()
    )
  );

-- Policy: Admins and owners can create categories
CREATE POLICY "Admins can create categories"
  ON categories FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_company_roles
      WHERE user_company_roles.company_id = categories.company_id
      AND user_company_roles.user_id = auth.uid()
      AND user_company_roles.role IN ('owner', 'admin')
    )
  );

-- Policy: Admins and owners can update categories
CREATE POLICY "Admins can update categories"
  ON categories FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_company_roles
      WHERE user_company_roles.company_id = categories.company_id
      AND user_company_roles.user_id = auth.uid()
      AND user_company_roles.role IN ('owner', 'admin')
    )
  );

-- Policy: Admins and owners can delete categories
CREATE POLICY "Admins can delete categories"
  ON categories FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM user_company_roles
      WHERE user_company_roles.company_id = categories.company_id
      AND user_company_roles.user_id = auth.uid()
      AND user_company_roles.role IN ('owner', 'admin')
    )
  );

-- Create index for better query performance
CREATE INDEX idx_categories_company_id ON categories(company_id);

-- v2.0: Create transactions table
-- This table stores all income and expense transactions

CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  amount DECIMAL(15, 2) NOT NULL CHECK (amount > 0),
  date DATE NOT NULL,
  vendor TEXT,
  notes TEXT,
  created_by UUID NOT NULL REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_transactions_company_id ON transactions(company_id);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date);
CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_transactions_updated_at
  BEFORE UPDATE ON transactions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Enable RLS
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for transactions
-- Users can only see transactions for companies they belong to
CREATE POLICY "Users can view transactions for their companies"
  ON transactions FOR SELECT
  USING (
    company_id IN (
      SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()
    )
  );

-- Users with proper permissions can insert transactions
CREATE POLICY "Users can create transactions for their companies"
  ON transactions FOR INSERT
  WITH CHECK (
    company_id IN (
      SELECT company_id FROM user_company_roles 
      WHERE user_id = auth.uid() 
      AND role IN ('owner', 'admin', 'member')
    )
  );

-- Users with proper permissions can update transactions
CREATE POLICY "Users can update transactions for their companies"
  ON transactions FOR UPDATE
  USING (
    company_id IN (
      SELECT company_id FROM user_company_roles 
      WHERE user_id = auth.uid() 
      AND role IN ('owner', 'admin', 'member')
    )
  );

-- Only owners and admins can delete transactions
CREATE POLICY "Owners and admins can delete transactions"
  ON transactions FOR DELETE
  USING (
    company_id IN (
      SELECT company_id FROM user_company_roles 
      WHERE user_id = auth.uid() 
      AND role IN ('owner', 'admin')
    )
  );

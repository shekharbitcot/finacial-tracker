-- Add category, receipt, and tag support to transactions
ALTER TABLE transactions 
ADD COLUMN IF NOT EXISTS category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
ADD COLUMN IF NOT EXISTS receipt_url TEXT,
ADD COLUMN IF NOT EXISTS reconciled BOOLEAN DEFAULT false;

-- Create transaction_tags junction table
CREATE TABLE IF NOT EXISTS transaction_tags (
  transaction_id UUID NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (transaction_id, tag_id)
);

-- Enable RLS on junction table
ALTER TABLE transaction_tags ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view transaction tags for their companies
CREATE POLICY "Users can view transaction tags"
  ON transaction_tags FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM transactions t
      JOIN user_company_roles ucr ON t.company_id = ucr.company_id
      WHERE t.id = transaction_tags.transaction_id
      AND ucr.user_id = auth.uid()
    )
  );

-- Policy: Users can manage transaction tags
CREATE POLICY "Users can manage transaction tags"
  ON transaction_tags FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM transactions t
      JOIN user_company_roles ucr ON t.company_id = ucr.company_id
      WHERE t.id = transaction_tags.transaction_id
      AND ucr.user_id = auth.uid()
    )
  );

-- Add indexes
CREATE INDEX idx_transactions_category_id ON transactions(category_id);
CREATE INDEX idx_transactions_reconciled ON transactions(reconciled);
CREATE INDEX idx_transaction_tags_transaction_id ON transaction_tags(transaction_id);
CREATE INDEX idx_transaction_tags_tag_id ON transaction_tags(tag_id);

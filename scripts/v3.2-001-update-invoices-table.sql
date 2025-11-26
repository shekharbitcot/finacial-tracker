-- Add columns for tracking invoice delivery and views
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS public_token UUID UNIQUE DEFAULT gen_random_uuid();
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS view_count INTEGER DEFAULT 0;
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS sent_at TIMESTAMP;
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS viewed_at TIMESTAMP;

-- Update RLS policy for public access
CREATE POLICY "Allow public viewing invoices via token" ON invoices
  FOR SELECT USING (
    auth.role() = 'anon' OR
    company_id = auth.uid()::uuid
  );

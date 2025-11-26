-- Create payments table to track invoice payments
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  amount DECIMAL(12, 2) NOT NULL CHECK (amount > 0),
  payment_method TEXT NOT NULL DEFAULT 'stripe', -- stripe, manual
  stripe_payment_intent_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending', -- pending, completed, failed
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Create index for company lookups
CREATE INDEX payments_company_id_idx ON payments(company_id);
CREATE INDEX payments_invoice_id_idx ON payments(invoice_id);
CREATE INDEX payments_stripe_payment_intent_idx ON payments(stripe_payment_intent_id);

-- Enable RLS
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can only view payments for their company
CREATE POLICY "Users can view payments for their company"
  ON payments FOR SELECT
  USING (
    company_id IN (
      SELECT company_id FROM user_company_roles
      WHERE user_id = auth.uid()
    )
  );

-- RLS Policy: Users can create payments for their company
CREATE POLICY "Users can create payments for their company"
  ON payments FOR INSERT
  WITH CHECK (
    company_id IN (
      SELECT company_id FROM user_company_roles
      WHERE user_id = auth.uid()
    )
  );

-- RLS Policy: Admins/Owners can delete/update payments
CREATE POLICY "Admins can update payments for their company"
  ON payments FOR UPDATE
  USING (
    company_id IN (
      SELECT company_id FROM user_company_roles
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
    )
  );

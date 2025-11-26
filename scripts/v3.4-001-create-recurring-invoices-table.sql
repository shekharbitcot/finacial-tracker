-- Create recurring_invoices table
CREATE TABLE IF NOT EXISTS recurring_invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  frequency TEXT NOT NULL CHECK (frequency IN ('weekly', 'monthly', 'quarterly', 'yearly')),
  next_date DATE NOT NULL,
  end_date DATE,
  active BOOLEAN DEFAULT true,
  auto_send BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Create invoice_reminders table
CREATE TABLE IF NOT EXISTS invoice_reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('before_due', 'on_due', 'overdue')),
  sent_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT now()
);

-- Add reminder settings to companies table
ALTER TABLE companies ADD COLUMN IF NOT EXISTS reminder_days_before INTEGER DEFAULT 3;
ALTER TABLE companies ADD COLUMN IF NOT EXISTS send_overdue_reminders BOOLEAN DEFAULT true;
ALTER TABLE companies ADD COLUMN IF NOT EXISTS overdue_reminder_days INTEGER DEFAULT 7;

-- Create indexes
CREATE INDEX idx_recurring_invoices_company_id ON recurring_invoices(company_id);
CREATE INDEX idx_recurring_invoices_active ON recurring_invoices(active);
CREATE INDEX idx_invoice_reminders_company_id ON invoice_reminders(company_id);
CREATE INDEX idx_invoice_reminders_invoice_id ON invoice_reminders(invoice_id);

-- RLS Policies
ALTER TABLE recurring_invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_reminders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view recurring invoices in their company" ON recurring_invoices
  FOR SELECT USING (
    company_id IN (
      SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create recurring invoices in their company" ON recurring_invoices
  FOR INSERT WITH CHECK (
    company_id IN (
      SELECT company_id FROM user_company_roles 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
    )
  );

CREATE POLICY "Users can update recurring invoices in their company" ON recurring_invoices
  FOR UPDATE USING (
    company_id IN (
      SELECT company_id FROM user_company_roles 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
    )
  );

CREATE POLICY "Users can delete recurring invoices in their company" ON recurring_invoices
  FOR DELETE USING (
    company_id IN (
      SELECT company_id FROM user_company_roles 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
    )
  );

CREATE POLICY "Users can view invoice reminders in their company" ON invoice_reminders
  FOR SELECT USING (
    company_id IN (
      SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()
    )
  );

-- Create inventory_items table
CREATE TABLE inventory_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  sku VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  cost DECIMAL(15,2) NOT NULL DEFAULT 0,
  stock_quantity INTEGER NOT NULL DEFAULT 0,
  low_stock_threshold INTEGER DEFAULT 10,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(company_id, sku)
);

-- Create purchase_entries table
CREATE TABLE purchase_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  item_id UUID NOT NULL REFERENCES inventory_items(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  cost DECIMAL(15,2) NOT NULL,
  date DATE NOT NULL,
  vendor VARCHAR(255),
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE inventory_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchase_entries ENABLE ROW LEVEL SECURITY;

-- RLS policies for inventory_items
CREATE POLICY "Users can view inventory items of their company"
  ON inventory_items FOR SELECT
  USING (company_id IN (
    SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()
  ));

CREATE POLICY "Users can insert inventory items in their company"
  ON inventory_items FOR INSERT
  WITH CHECK (company_id IN (
    SELECT company_id FROM user_company_roles WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
  ));

CREATE POLICY "Users can update inventory items in their company"
  ON inventory_items FOR UPDATE
  USING (company_id IN (
    SELECT company_id FROM user_company_roles WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
  ));

CREATE POLICY "Users can delete inventory items in their company"
  ON inventory_items FOR DELETE
  USING (company_id IN (
    SELECT company_id FROM user_company_roles WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
  ));

-- RLS policies for purchase_entries
CREATE POLICY "Users can view purchase entries of their company"
  ON purchase_entries FOR SELECT
  USING (company_id IN (
    SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()
  ));

CREATE POLICY "Users can insert purchase entries in their company"
  ON purchase_entries FOR INSERT
  WITH CHECK (company_id IN (
    SELECT company_id FROM user_company_roles WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
  ));

CREATE POLICY "Users can update purchase entries in their company"
  ON purchase_entries FOR UPDATE
  USING (company_id IN (
    SELECT company_id FROM user_company_roles WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
  ));

CREATE POLICY "Users can delete purchase entries in their company"
  ON purchase_entries FOR DELETE
  USING (company_id IN (
    SELECT company_id FROM user_company_roles WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
  ));

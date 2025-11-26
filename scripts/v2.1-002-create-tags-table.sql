-- Create tags table for flexible transaction labeling
CREATE TABLE IF NOT EXISTS tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  name VARCHAR(50) NOT NULL,
  color VARCHAR(7) DEFAULT '#3B82F6',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(company_id, name)
);

-- Enable RLS
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view tags for their companies
CREATE POLICY "Users can view company tags"
  ON tags FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_company_roles
      WHERE user_company_roles.company_id = tags.company_id
      AND user_company_roles.user_id = auth.uid()
    )
  );

-- Policy: All users can create tags
CREATE POLICY "Users can create tags"
  ON tags FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_company_roles
      WHERE user_company_roles.company_id = tags.company_id
      AND user_company_roles.user_id = auth.uid()
    )
  );

-- Policy: Admins can update tags
CREATE POLICY "Admins can update tags"
  ON tags FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_company_roles
      WHERE user_company_roles.company_id = tags.company_id
      AND user_company_roles.user_id = auth.uid()
      AND user_company_roles.role IN ('owner', 'admin')
    )
  );

-- Policy: Admins can delete tags
CREATE POLICY "Admins can delete tags"
  ON tags FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM user_company_roles
      WHERE user_company_roles.company_id = tags.company_id
      AND user_company_roles.user_id = auth.uid()
      AND user_company_roles.role IN ('owner', 'admin')
    )
  );

CREATE INDEX idx_tags_company_id ON tags(company_id);

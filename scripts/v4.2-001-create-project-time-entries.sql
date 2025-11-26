CREATE TABLE IF NOT EXISTS project_time_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  hours DECIMAL(10, 2) NOT NULL,
  rate DECIMAL(10, 2) NOT NULL,
  date DATE NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE project_time_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Companies can manage their own time entries" ON project_time_entries
  FOR ALL USING (
    company_id IN (
      SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()
    )
  );

CREATE INDEX idx_project_time_entries_project_id ON project_time_entries(project_id);
CREATE INDEX idx_project_time_entries_company_id ON project_time_entries(company_id);
CREATE INDEX idx_project_time_entries_user_id ON project_time_entries(user_id);
CREATE INDEX idx_project_time_entries_date ON project_time_entries(date);

-- Create projects table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'Planning' CHECK (status IN ('Planning', 'Active', 'Completed', 'On Hold')),
  budget DECIMAL(12, 2),
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create project_expenses junction table
CREATE TABLE project_expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  transaction_id UUID NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create project_items junction table
CREATE TABLE project_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  inventory_item_id UUID NOT NULL REFERENCES inventory_items(id) ON DELETE CASCADE,
  quantity INT NOT NULL CHECK (quantity > 0),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies for projects
CREATE POLICY "Companies can view their own projects" ON projects
  FOR SELECT USING (company_id IN (
    SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()
  ));

CREATE POLICY "Companies can create projects" ON projects
  FOR INSERT WITH CHECK (company_id IN (
    SELECT company_id FROM user_company_roles 
    WHERE user_id = auth.uid() AND role IN ('Owner', 'Admin')
  ));

CREATE POLICY "Companies can update their projects" ON projects
  FOR UPDATE USING (company_id IN (
    SELECT company_id FROM user_company_roles 
    WHERE user_id = auth.uid() AND role IN ('Owner', 'Admin')
  ));

CREATE POLICY "Companies can delete their projects" ON projects
  FOR DELETE USING (company_id IN (
    SELECT company_id FROM user_company_roles 
    WHERE user_id = auth.uid() AND role = 'Owner'
  ));

-- RLS Policies for project_expenses
CREATE POLICY "Companies can view project expenses" ON project_expenses
  FOR SELECT USING (project_id IN (
    SELECT id FROM projects WHERE company_id IN (
      SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()
    )
  ));

CREATE POLICY "Companies can manage project expenses" ON project_expenses
  FOR INSERT WITH CHECK (project_id IN (
    SELECT id FROM projects WHERE company_id IN (
      SELECT company_id FROM user_company_roles 
      WHERE user_id = auth.uid() AND role IN ('Owner', 'Admin')
    )
  ));

-- RLS Policies for project_items
CREATE POLICY "Companies can view project items" ON project_items
  FOR SELECT USING (project_id IN (
    SELECT id FROM projects WHERE company_id IN (
      SELECT company_id FROM user_company_roles WHERE user_id = auth.uid()
    )
  ));

CREATE POLICY "Companies can manage project items" ON project_items
  FOR INSERT WITH CHECK (project_id IN (
    SELECT id FROM projects WHERE company_id IN (
      SELECT company_id FROM user_company_roles 
      WHERE user_id = auth.uid() AND role IN ('Owner', 'Admin')
    )
  ));

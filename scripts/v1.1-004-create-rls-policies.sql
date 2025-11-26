-- RLS Policies for companies table
-- Users can read companies they belong to
CREATE POLICY "Users can view their companies"
  ON companies FOR SELECT
  TO authenticated
  USING (
    id IN (
      SELECT company_id FROM user_company_roles
      WHERE user_id = auth.uid()
    )
  );

-- Users can insert companies (they become owner automatically)
CREATE POLICY "Users can create companies"
  ON companies FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Only owners and admins can update companies
CREATE POLICY "Owners and admins can update companies"
  ON companies FOR UPDATE
  TO authenticated
  USING (
    id IN (
      SELECT company_id FROM user_company_roles
      WHERE user_id = auth.uid()
      AND role IN ('owner', 'admin')
    )
  );

-- Only owners can delete companies
CREATE POLICY "Only owners can delete companies"
  ON companies FOR DELETE
  TO authenticated
  USING (
    id IN (
      SELECT company_id FROM user_company_roles
      WHERE user_id = auth.uid()
      AND role = 'owner'
    )
  );

-- RLS Policies for user_company_roles table
-- Users can view roles in their companies
CREATE POLICY "Users can view roles in their companies"
  ON user_company_roles FOR SELECT
  TO authenticated
  USING (
    company_id IN (
      SELECT company_id FROM user_company_roles
      WHERE user_id = auth.uid()
    )
  );

-- System can insert roles (via function after company creation)
CREATE POLICY "System can insert roles"
  ON user_company_roles FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Owners and admins can update roles (except owner role)
CREATE POLICY "Owners and admins can update roles"
  ON user_company_roles FOR UPDATE
  TO authenticated
  USING (
    company_id IN (
      SELECT company_id FROM user_company_roles
      WHERE user_id = auth.uid()
      AND role IN ('owner', 'admin')
    )
    AND role != 'owner' -- Cannot change owner role
  );

-- Owners and admins can delete roles (except owner role)
CREATE POLICY "Owners and admins can delete roles"
  ON user_company_roles FOR DELETE
  TO authenticated
  USING (
    company_id IN (
      SELECT company_id FROM user_company_roles
      WHERE user_id = auth.uid()
      AND role IN ('owner', 'admin')
    )
    AND role != 'owner' -- Cannot delete owner
  );

-- RLS Policies for invitations table
-- Users can view invitations for their companies
CREATE POLICY "Users can view invitations in their companies"
  ON invitations FOR SELECT
  TO authenticated
  USING (
    company_id IN (
      SELECT company_id FROM user_company_roles
      WHERE user_id = auth.uid()
    )
    OR email = (SELECT email FROM auth.users WHERE id = auth.uid())
  );

-- Owners and admins can create invitations
CREATE POLICY "Owners and admins can create invitations"
  ON invitations FOR INSERT
  TO authenticated
  WITH CHECK (
    company_id IN (
      SELECT company_id FROM user_company_roles
      WHERE user_id = auth.uid()
      AND role IN ('owner', 'admin')
    )
  );

-- Owners and admins can update invitations
CREATE POLICY "Owners and admins can update invitations"
  ON invitations FOR UPDATE
  TO authenticated
  USING (
    company_id IN (
      SELECT company_id FROM user_company_roles
      WHERE user_id = auth.uid()
      AND role IN ('owner', 'admin')
    )
    OR (email = (SELECT email FROM auth.users WHERE id = auth.uid()) AND status = 'pending')
  );

-- Owners and admins can delete invitations
CREATE POLICY "Owners and admins can delete invitations"
  ON invitations FOR DELETE
  TO authenticated
  USING (
    company_id IN (
      SELECT company_id FROM user_company_roles
      WHERE user_id = auth.uid()
      AND role IN ('owner', 'admin')
    )
  );

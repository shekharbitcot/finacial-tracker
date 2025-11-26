import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"

export async function requireAuth() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  return user
}

export async function requireCompany() {
  const user = await requireAuth()
  const supabase = await createClient()

  // Get user's companies
  const { data: companies, error } = await supabase
    .from("user_company_roles")
    .select("company_id, companies(id, name)")
    .eq("user_id", user.id)

  if (error || !companies || companies.length === 0) {
    redirect("/dashboard/companies/create")
  }

  return { user, companies }
}

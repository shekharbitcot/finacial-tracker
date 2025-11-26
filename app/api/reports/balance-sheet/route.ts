import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"

export async function GET(request: NextRequest) {
  const supabase = createServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { data: userCompany } = await supabase
    .from("user_company_roles")
    .select("company_id")
    .eq("user_id", user.id)
    .limit(1)
    .single()

  if (!userCompany) {
    return NextResponse.json({ error: "No company found" }, { status: 400 })
  }

  // Calculate assets (inventory value)
  const { data: inventory } = await supabase
    .from("inventory_items")
    .select("cost, stock_quantity")
    .eq("company_id", userCompany.company_id)

  const assets = inventory?.reduce((sum, item) => sum + item.cost * item.stock_quantity, 0) || 0

  // Calculate liabilities (outstanding payments)
  const { data: unpaidInvoices } = await supabase
    .from("invoices")
    .select("total")
    .eq("company_id", userCompany.company_id)
    .eq("status", "Sent")

  const liabilities = unpaidInvoices?.reduce((sum, inv) => sum + (inv.total || 0), 0) || 0

  // Equity = Assets - Liabilities
  const equity = assets - liabilities

  return NextResponse.json({
    assets,
    liabilities,
    equity,
  })
}

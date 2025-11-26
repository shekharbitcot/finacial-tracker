import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id: projectId } = await params
  const supabase = createServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // Get transactions assigned to project
  const { data: projectExpenses } = await supabase
    .from("project_expenses")
    .select("transaction_id")
    .eq("project_id", projectId)

  const transactionIds = projectExpenses?.map((pe) => pe.transaction_id) || []

  let expensesCost = 0
  if (transactionIds.length > 0) {
    const { data: transactions } = await supabase
      .from("transactions")
      .select("amount")
      .in("id", transactionIds)
      .eq("type", "Expense")

    expensesCost = transactions?.reduce((sum, t) => sum + (t.amount || 0), 0) || 0
  }

  // Get time entries cost
  const { data: timeEntries } = await supabase
    .from("project_time_entries")
    .select("hours, rate")
    .eq("project_id", projectId)

  const timeCost = timeEntries?.reduce((sum, te) => sum + te.hours * te.rate, 0) || 0

  // Get inventory cost
  const { data: projectItems } = await supabase
    .from("project_items")
    .select("quantity, inventory_items(cost)")
    .eq("project_id", projectId)

  const inventoryCost =
    projectItems?.reduce((sum, pi: any) => sum + pi.quantity * (pi.inventory_items?.cost || 0), 0) || 0

  const totalCost = expensesCost + timeCost + inventoryCost

  return NextResponse.json({
    expensesCost,
    timeCost,
    inventoryCost,
    totalCost,
  })
}

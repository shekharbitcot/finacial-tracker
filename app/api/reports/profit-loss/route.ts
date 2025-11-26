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

  const { searchParams } = new URL(request.url)
  const startDate = searchParams.get("startDate")
  const endDate = searchParams.get("endDate")

  // Get user's company
  const { data: userCompany } = await supabase
    .from("user_company_roles")
    .select("company_id")
    .eq("user_id", user.id)
    .limit(1)
    .single()

  if (!userCompany) {
    return NextResponse.json({ error: "No company found" }, { status: 400 })
  }

  // Get transactions
  const { data: transactions } = await supabase
    .from("transactions")
    .select("type, amount, category_id, categories(name)")
    .eq("company_id", userCompany.company_id)
    .gte("date", startDate)
    .lte("date", endDate)

  let totalIncome = 0
  let totalExpenses = 0
  const byCategory: any = {}

  transactions?.forEach((t: any) => {
    const categoryName = t.categories?.name || "Uncategorized"

    if (!byCategory[categoryName]) {
      byCategory[categoryName] = { income: 0, expense: 0 }
    }

    if (t.type === "Income") {
      totalIncome += t.amount
      byCategory[categoryName].income += t.amount
    } else {
      totalExpenses += t.amount
      byCategory[categoryName].expense += t.amount
    }
  })

  return NextResponse.json({
    totalIncome,
    totalExpenses,
    netProfit: totalIncome - totalExpenses,
    byCategory,
  })
}

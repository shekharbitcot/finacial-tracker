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

  const { data: userCompany } = await supabase
    .from("user_company_roles")
    .select("company_id")
    .eq("user_id", user.id)
    .limit(1)
    .single()

  if (!userCompany) {
    return NextResponse.json({ error: "No company found" }, { status: 400 })
  }

  // Operating cash flow = Income - Expenses
  const { data: transactions } = await supabase
    .from("transactions")
    .select("type, amount")
    .eq("company_id", userCompany.company_id)
    .gte("date", startDate)
    .lte("date", endDate)

  let operatingCashFlow = 0
  transactions?.forEach((t: any) => {
    operatingCashFlow += t.type === "Income" ? t.amount : -t.amount
  })

  // For now, investing and financing flows are simplified
  const investingCashFlow = 0
  const financingCashFlow = 0

  return NextResponse.json({
    operatingCashFlow,
    investingCashFlow,
    financingCashFlow,
  })
}

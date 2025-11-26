import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  const supabase = await createServerClient()
  const searchParams = request.nextUrl.searchParams
  const companyId = searchParams.get("company_id")

  if (!companyId) {
    return NextResponse.json({ error: "Company ID is required" }, { status: 400 })
  }

  const { data, error } = await supabase.from("categories").select("*").eq("company_id", companyId).order("name")

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function POST(request: NextRequest) {
  const supabase = await createServerClient()
  const body = await request.json()

  const { data, error } = await supabase.from("categories").insert([body]).select().single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

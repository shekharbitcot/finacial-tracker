import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Get current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get companies with user's role
    const { data: userCompanies, error } = await supabase
      .from("user_company_roles")
      .select(
        `
        role,
        companies (*)
      `,
      )
      .eq("user_id", user.id)

    if (error) {
      console.error("[v0] Error fetching companies:", error)
      return NextResponse.json({ error: "Failed to fetch companies" }, { status: 500 })
    }

    // Transform data to include role
    const companies = userCompanies?.map((uc: any) => ({
      ...uc.companies,
      role: uc.role,
    }))

    return NextResponse.json(companies || [])
  } catch (error) {
    console.error("[v0] Error in GET /api/companies:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Get current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()

    // Create company
    const { data: company, error: companyError } = await supabase
      .from("companies")
      .insert({
        name: body.name,
        email: body.email,
        phone: body.phone,
        website: body.website,
        address: body.address,
        city: body.city,
        state: body.state,
        zip_code: body.zip_code,
        country: body.country,
        tax_id: body.tax_id,
      })
      .select()
      .single()

    if (companyError) {
      console.error("[v0] Error creating company:", companyError)
      return NextResponse.json({ error: "Failed to create company" }, { status: 500 })
    }

    // Add user as owner
    const { error: roleError } = await supabase.from("user_company_roles").insert({
      user_id: user.id,
      company_id: company.id,
      role: "owner",
    })

    if (roleError) {
      console.error("[v0] Error creating user role:", roleError)
      // Rollback: delete company
      await supabase.from("companies").delete().eq("id", company.id)
      return NextResponse.json({ error: "Failed to assign owner role" }, { status: 500 })
    }

    return NextResponse.json({ ...company, role: "owner" }, { status: 201 })
  } catch (error) {
    console.error("[v0] Error in POST /api/companies:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

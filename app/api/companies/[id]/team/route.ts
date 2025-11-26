import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const supabase = await createServerClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get team members with their user info
    const { data: teamMembers, error } = await supabase
      .from("user_company_roles")
      .select(
        `
        id,
        user_id,
        role,
        created_at,
        users:user_id (email)
      `,
      )
      .eq("company_id", params.id)
      .order("created_at", { ascending: true })

    if (error) {
      console.error("[v0] Error fetching team members:", error)
      return NextResponse.json({ error: "Failed to fetch team members" }, { status: 500 })
    }

    // Transform data
    const members = teamMembers?.map((member: any) => ({
      id: member.id,
      user_id: member.user_id,
      email: member.users?.email || "Unknown",
      role: member.role,
      created_at: member.created_at,
    }))

    return NextResponse.json(members || [])
  } catch (error) {
    console.error("[v0] Error in GET /api/companies/[id]/team:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

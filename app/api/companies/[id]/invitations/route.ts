import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@/lib/supabase/server"
import { randomBytes } from "crypto"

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

    const { data: invitations, error } = await supabase
      .from("invitations")
      .select("*")
      .eq("company_id", params.id)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("[v0] Error fetching invitations:", error)
      return NextResponse.json({ error: "Failed to fetch invitations" }, { status: 500 })
    }

    return NextResponse.json(invitations || [])
  } catch (error) {
    console.error("[v0] Error in GET /api/companies/[id]/invitations:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const supabase = await createServerClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()

    // Check if user already exists in company
    const { data: existingRole } = await supabase
      .from("user_company_roles")
      .select("id")
      .eq("company_id", params.id)
      .eq("user_id", user.id)
      .single()

    if (existingRole) {
      return NextResponse.json({ error: "User already in company" }, { status: 400 })
    }

    // Check if invitation already exists
    const { data: existingInvite } = await supabase
      .from("invitations")
      .select("id")
      .eq("email", body.email)
      .eq("company_id", params.id)
      .eq("status", "pending")
      .single()

    if (existingInvite) {
      return NextResponse.json({ error: "Invitation already sent to this email" }, { status: 400 })
    }

    // Generate token
    const token = randomBytes(32).toString("hex")

    // Calculate expiry (7 days from now)
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7)

    // Create invitation
    const { data: invitation, error } = await supabase
      .from("invitations")
      .insert({
        email: body.email,
        company_id: params.id,
        role: body.role,
        token,
        invited_by: user.id,
        expires_at: expiresAt.toISOString(),
      })
      .select()
      .single()

    if (error) {
      console.error("[v0] Error creating invitation:", error)
      return NextResponse.json({ error: "Failed to create invitation" }, { status: 500 })
    }

    // TODO: Send email with invitation link
    // For now, just return the invitation with token

    return NextResponse.json(invitation, { status: 201 })
  } catch (error) {
    console.error("[v0] Error in POST /api/companies/[id]/invitations:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

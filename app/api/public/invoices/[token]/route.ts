import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: { token: string } }) {
  const cookieStore = await cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options)
          })
        },
      },
    },
  )

  try {
    const { data: invoice, error } = await supabase
      .from("invoices")
      .select("*, invoice_items(*), customers(*), companies(*)")
      .eq("public_token", params.token)
      .single()

    if (error) throw error
    if (!invoice) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 })
    }

    // Increment view count
    await supabase
      .from("invoices")
      .update({
        view_count: (invoice.view_count || 0) + 1,
        viewed_at: new Date().toISOString(),
      })
      .eq("id", invoice.id)

    return NextResponse.json(invoice)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

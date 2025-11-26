import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  const cookieStore = await cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
      },
    },
  )

  const body = await request.json()

  // Create purchase entry
  const { data: entry, error: entryError } = await supabase.from("purchase_entries").insert([body]).select().single()

  if (entryError) {
    return NextResponse.json({ message: entryError.message }, { status: 400 })
  }

  // Update inventory item stock
  const { data: item } = await supabase.from("inventory_items").select("stock_quantity").eq("id", body.item_id).single()

  if (item) {
    await supabase
      .from("inventory_items")
      .update({ stock_quantity: item.stock_quantity + body.quantity })
      .eq("id", body.item_id)
  }

  return NextResponse.json(entry, { status: 201 })
}

import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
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

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const page = Number.parseInt(searchParams.get("page") || "1")
  const limit = Number.parseInt(searchParams.get("limit") || "10")
  const offset = (page - 1) * limit

  try {
    // Get company_id from user's current company (you'd store this in a context or cookie)
    const { data: userCompanies } = await supabase
      .from("user_company_roles")
      .select("company_id")
      .eq("user_id", user.id)
      .limit(1)

    if (!userCompanies || userCompanies.length === 0) {
      return NextResponse.json({ error: "No company found" }, { status: 404 })
    }

    const companyId = userCompanies[0].company_id

    const { data: invoices, error } = await supabase
      .from("invoices")
      .select("*, invoice_items(*)")
      .eq("company_id", companyId)
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) throw error

    const { count } = await supabase
      .from("invoices")
      .select("*", { count: "exact", head: true })
      .eq("company_id", companyId)

    return NextResponse.json({
      invoices,
      pagination: {
        current_page: page,
        total_pages: Math.ceil((count || 0) / limit),
        total_items: count || 0,
      },
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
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

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { customer_id, date, due_date, notes, terms, items } = body

    // Get company_id
    const { data: userCompanies } = await supabase
      .from("user_company_roles")
      .select("company_id")
      .eq("user_id", user.id)
      .limit(1)

    if (!userCompanies || userCompanies.length === 0) {
      return NextResponse.json({ error: "No company found" }, { status: 404 })
    }

    const companyId = userCompanies[0].company_id

    // Get next invoice number
    const { data: lastInvoice } = await supabase
      .from("invoices")
      .select("invoice_number")
      .eq("company_id", companyId)
      .order("created_at", { ascending: false })
      .limit(1)

    let nextInvoiceNumber = "INV-001"
    if (lastInvoice && lastInvoice.length > 0) {
      const lastNumber = Number.parseInt(lastInvoice[0].invoice_number.split("-")[1])
      nextInvoiceNumber = `INV-${String(lastNumber + 1).padStart(3, "0")}`
    }

    // Calculate total
    const total = items.reduce((sum: number, item: any) => {
      const itemTotal = item.quantity * item.rate
      const taxAmount = (itemTotal * item.tax_rate) / 100
      return sum + itemTotal + taxAmount
    }, 0)

    // Create invoice
    const { data: invoice, error: invoiceError } = await supabase
      .from("invoices")
      .insert({
        company_id: companyId,
        customer_id,
        invoice_number: nextInvoiceNumber,
        date,
        due_date,
        notes,
        terms,
        total,
        status: "draft",
      })
      .select()
      .single()

    if (invoiceError) throw invoiceError

    // Create invoice items
    if (items && items.length > 0) {
      const itemsToInsert = items.map((item: any) => ({
        invoice_id: invoice.id,
        description: item.description,
        quantity: item.quantity,
        rate: item.rate,
        tax_rate: item.tax_rate || 0,
        amount: item.quantity * item.rate + (item.quantity * item.rate * (item.tax_rate || 0)) / 100,
      }))

      const { error: itemsError } = await supabase.from("invoice_items").insert(itemsToInsert)

      if (itemsError) throw itemsError
    }

    // Fetch created invoice with items
    const { data: createdInvoice } = await supabase
      .from("invoices")
      .select("*, invoice_items(*)")
      .eq("id", invoice.id)
      .single()

    return NextResponse.json(createdInvoice, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { generateInvoiceHTML } from "@/lib/utils/invoice-pdf-generator"

export async function GET(request: Request, { params }: { params: { id: string } }) {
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
    const { data: invoice, error } = await supabase
      .from("invoices")
      .select("*, invoice_items(*), customers(*), companies(*)")
      .eq("id", params.id)
      .single()

    if (error) throw error
    if (!invoice) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 })
    }

    const htmlContent = generateInvoiceHTML({
      invoice_number: invoice.invoice_number,
      date: invoice.date,
      due_date: invoice.due_date,
      total: invoice.total,
      status: invoice.status,
      notes: invoice.notes,
      items: invoice.invoice_items,
      customer: invoice.customers,
      company: invoice.companies,
    })

    return new NextResponse(htmlContent, {
      headers: {
        "Content-Type": "text/html",
        "Content-Disposition": `inline; filename="invoice-${invoice.invoice_number}.html"`,
      },
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

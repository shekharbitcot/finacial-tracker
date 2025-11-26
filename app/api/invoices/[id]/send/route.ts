import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { sendEmail, generateInvoiceEmailBody } from "@/lib/utils/email-utils"

export async function POST(request: Request, { params }: { params: { id: string } }) {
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
    const { email } = body

    const { data: invoice, error: invoiceError } = await supabase
      .from("invoices")
      .select("*, customers(*)")
      .eq("id", params.id)
      .single()

    if (invoiceError) throw invoiceError
    if (!invoice) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 })
    }

    const publicLink = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/public/invoices/${invoice.public_token}`
    const emailBody = generateInvoiceEmailBody(
      invoice.invoice_number,
      publicLink,
      invoice.customers?.name || "Customer",
    )

    const emailResult = await sendEmail({
      to: email,
      subject: `Invoice ${invoice.invoice_number}`,
      body: emailBody,
      htmlContent: emailBody,
    })

    if (!emailResult.success) {
      throw new Error("Failed to send email")
    }

    // Update invoice with sent timestamp and change status to "sent"
    const { data: updated, error: updateError } = await supabase
      .from("invoices")
      .update({ sent_at: new Date().toISOString(), status: "sent" })
      .eq("id", params.id)
      .select()
      .single()

    if (updateError) throw updateError

    return NextResponse.json(updated)
  } catch (error) {
    console.error("[v0] Error sending invoice:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

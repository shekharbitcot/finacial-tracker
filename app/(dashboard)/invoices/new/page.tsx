"use client"

import { useRouter } from "next/navigation"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { createInvoice } from "@/lib/redux/slices/invoice-slice"
import { InvoiceForm } from "@/components/invoices/invoice-form"
import { PageHeader } from "@/components/common/layout/page-header"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import { useState } from "react"

export default function NewInvoicePage() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { customers } = useAppSelector((state) => state.customers)
  const { showSuccess, showError } = useSnackbar()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data: any) => {
    setIsLoading(true)
    try {
      await dispatch(createInvoice(data) as any)
      showSuccess("Invoice created successfully")
      router.push("/invoices")
    } catch (error) {
      showError("Failed to create invoice")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Create Invoice" description="Create a new invoice for your customer" />
      <InvoiceForm customers={customers} onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  )
}

"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { fetchInvoices, deleteInvoice } from "@/lib/redux/slices/invoice-slice"
import { fetchCustomers } from "@/lib/redux/slices/customer-slice"
import { PageHeader } from "@/components/common/layout/page-header"
import { DataTable, type Column, type Action } from "@/components/common/table/data-table"
import { Button } from "@/components/ui/button"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import { format } from "date-fns"
import Link from "next/link"

export default function InvoicesPage() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { invoices, loading, pagination } = useAppSelector((state) => state.invoices)
  const { currentCompany } = useAppSelector((state) => state.company)
  const { showSuccess, showError } = useSnackbar()

  useEffect(() => {
    if (currentCompany) {
      dispatch(fetchInvoices() as any)
      dispatch(fetchCustomers() as any)
    }
  }, [dispatch, currentCompany])

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this invoice?")) {
      dispatch(deleteInvoice(id) as any)
        .then(() => showSuccess("Invoice deleted"))
        .catch(() => showError("Failed to delete invoice"))
    }
  }

  const invoicesData = invoices && Array.isArray(invoices) ? invoices : []

  const columns: Column<any>[] = [
    {
      key: "invoice_number",
      label: "Invoice #",
      sortable: true,
    },
    {
      key: "date",
      label: "Date",
      render: (value) => (value ? format(new Date(value), "MMM dd, yyyy") : "-"),
    },
    {
      key: "customer_id",
      label: "Customer",
      render: (value) => value || "-",
    },
    {
      key: "total",
      label: "Amount",
      align: "right",
      render: (value) => (value ? `$${Number(value).toFixed(2)}` : "$0.00"),
    },
    {
      key: "status",
      label: "Status",
      render: (value) => (
        <span className={`rounded px-2 py-1 text-xs font-semibold ${getStatusColor(value)}`}>{value || "draft"}</span>
      ),
    },
  ]

  const actions: Action<any>[] = [
    {
      label: "View",
      onClick: (invoice) => router.push(`/invoices/${invoice.id}`),
    },
    {
      label: "Edit",
      onClick: (invoice) => router.push(`/invoices/${invoice.id}/edit`),
    },
    {
      label: "Delete",
      onClick: (invoice) => handleDelete(invoice.id),
      variant: "destructive",
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Invoices"
        description="Manage your invoices"
        action={
          <Button asChild>
            <Link href="/invoices/new">Create Invoice</Link>
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={invoicesData}
        loading={loading}
        actions={() => actions}
        emptyMessage="No invoices yet. Create your first invoice to get started."
      />
    </div>
  )
}

function getStatusColor(status: string) {
  const colors: Record<string, string> = {
    draft: "bg-gray-100 text-gray-800",
    sent: "bg-blue-100 text-blue-800",
    viewed: "bg-cyan-100 text-cyan-800",
    paid: "bg-green-100 text-green-800",
    overdue: "bg-red-100 text-red-800",
    cancelled: "bg-slate-100 text-slate-800",
  }
  return colors[status] || "bg-gray-100 text-gray-800"
}

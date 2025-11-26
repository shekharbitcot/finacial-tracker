"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { fetchInvoiceById } from "@/lib/redux/slices/invoice-slice"
import { PageHeader } from "@/components/common/layout/page-header"
import { SkeletonLoader } from "@/components/common/loader/skeleton-loader"
import { Button } from "@/components/ui/button"
import { SendInvoiceModal } from "@/components/invoices/send-invoice-modal"
import { PaymentModal } from "@/components/invoices/payment-modal"
import { fetchInvoicePayments } from "@/lib/redux/slices/payment-slice"
import { calculateRemainingBalance, isInvoicePaid } from "@/lib/utils/payment-utils"
import { Download, Mail, Eye, CreditCard, Repeat2 } from "lucide-react"
import { format } from "date-fns"
import { RecurringInvoiceModal } from "@/components/invoices/recurring-invoice-modal"

export default function InvoiceDetailPage() {
  const params = useParams()
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { currentInvoice: invoice, loading } = useAppSelector((state) => state.invoices)
  const { payments } = useAppSelector((state) => state.payments)
  const [sendModalOpen, setSendModalOpen] = useState(false)
  const [paymentModalOpen, setPaymentModalOpen] = useState(false)
  const [recurringModalOpen, setRecurringModalOpen] = useState(false)

  useEffect(() => {
    if (params.id) {
      dispatch(fetchInvoiceById(params.id as string) as any)
      dispatch(fetchInvoicePayments(params.id as string) as any)
    }
  }, [params.id, dispatch])

  if (loading) {
    return <SkeletonLoader height={400} />
  }

  if (!invoice) {
    return <div>Invoice not found</div>
  }

  const totalPaid = payments?.reduce((sum, p) => sum + p.amount, 0) || 0
  const remainingBalance = calculateRemainingBalance(invoice.total, totalPaid)
  const isPaid = isInvoicePaid(invoice.total, totalPaid)

  const handleDownloadPDF = () => {
    window.open(`/api/invoices/${invoice.id}/pdf`, "_blank")
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Invoice ${invoice.invoice_number}`}
        description={`Status: ${invoice.status}`}
        action={
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleDownloadPDF}>
              <Download className="mr-2 h-4 w-4" /> PDF
            </Button>
            <Button onClick={() => setSendModalOpen(true)}>
              <Mail className="mr-2 h-4 w-4" /> Send
            </Button>
            {!isPaid && (
              <Button onClick={() => setPaymentModalOpen(true)}>
                <CreditCard className="mr-2 h-4 w-4" /> Record Payment
              </Button>
            )}
            {invoice.status === "draft" && (
              <Button variant="outline" onClick={() => setRecurringModalOpen(true)}>
                <Repeat2 className="mr-2 h-4 w-4" /> Recurring
              </Button>
            )}
          </div>
        }
      />

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border p-4">
          <h3 className="font-semibold mb-4">Invoice Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Invoice Date:</span>
              <span>{format(new Date(invoice.date), "MMM dd, yyyy")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Due Date:</span>
              <span>{format(new Date(invoice.due_date), "MMM dd, yyyy")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total:</span>
              <span className="font-semibold">${invoice.total.toFixed(2)}</span>
            </div>
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Paid:</span>
                <span className="font-semibold text-green-600">${totalPaid.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Remaining:</span>
                <span className={`font-semibold ${remainingBalance > 0 ? "text-red-600" : "text-green-600"}`}>
                  ${remainingBalance.toFixed(2)}
                </span>
              </div>
            </div>
            {invoice.sent_at && (
              <div className="flex justify-between">
                <span className="text-gray-600">Sent:</span>
                <span>{format(new Date(invoice.sent_at), "MMM dd, yyyy HH:mm")}</span>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-lg border p-4">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Eye className="h-4 w-4" /> View Tracking
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Views:</span>
              <span className="font-semibold">{invoice.view_count || 0}</span>
            </div>
            {invoice.viewed_at && (
              <div className="flex justify-between">
                <span className="text-gray-600">Last Viewed:</span>
                <span>{format(new Date(invoice.viewed_at), "MMM dd, yyyy HH:mm")}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-lg border p-4">
        <h3 className="font-semibold mb-4">Line Items</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Description</th>
                <th className="text-right py-2">Qty</th>
                <th className="text-right py-2">Rate</th>
                <th className="text-right py-2">Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items?.map((item, i) => (
                <tr key={i} className="border-b last:border-b-0">
                  <td className="py-2">{item.description}</td>
                  <td className="text-right">{item.quantity}</td>
                  <td className="text-right">${item.rate.toFixed(2)}</td>
                  <td className="text-right">${item.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {payments && payments.length > 0 && (
        <div className="rounded-lg border p-4">
          <h3 className="font-semibold mb-4">Payment History</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Date</th>
                  <th className="text-left py-2">Method</th>
                  <th className="text-right py-2">Amount</th>
                  <th className="text-left py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id} className="border-b last:border-b-0">
                    <td className="py-2">{format(new Date(payment.created_at), "MMM dd, yyyy")}</td>
                    <td className="py-2 capitalize">{payment.payment_method}</td>
                    <td className="text-right py-2">${payment.amount.toFixed(2)}</td>
                    <td className="py-2">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          payment.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <SendInvoiceModal open={sendModalOpen} onClose={() => setSendModalOpen(false)} invoiceId={invoice.id} />
      <PaymentModal
        open={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        invoiceId={invoice.id}
        remainingBalance={remainingBalance}
        onPaymentSuccess={() => {
          dispatch(fetchInvoicePayments(invoice.id) as any)
        }}
      />
      <RecurringInvoiceModal
        open={recurringModalOpen}
        onClose={() => setRecurringModalOpen(false)}
        invoiceId={invoice.id}
        onSuccess={() => {
          dispatch(fetchInvoiceById(invoice.id) as any)
        }}
      />
    </div>
  )
}

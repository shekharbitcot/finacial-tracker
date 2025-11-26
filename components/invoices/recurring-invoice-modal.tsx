"use client"

import { useState } from "react"
import { useAppDispatch } from "@/lib/redux/hooks"
import { createRecurringInvoice } from "@/lib/redux/slices/recurring-invoice-slice"
import { BaseModal } from "@/components/common/modal/base-modal"
import { Button } from "@/components/ui/button"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import { format, addMonths } from "date-fns"

interface RecurringInvoiceModalProps {
  open: boolean
  onClose: () => void
  invoiceId: string
  onSuccess?: () => void
}

export function RecurringInvoiceModal({ open, onClose, invoiceId, onSuccess }: RecurringInvoiceModalProps) {
  const dispatch = useAppDispatch()
  const { showSuccess, showError } = useSnackbar()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    frequency: "monthly",
    end_date: format(addMonths(new Date(), 12), "yyyy-MM-dd"),
    auto_send: false,
  })

  const handleSubmit = async () => {
    setLoading(true)
    try {
      await dispatch(
        createRecurringInvoice({
          invoice_id: invoiceId,
          frequency: formData.frequency,
          end_date: formData.end_date,
          auto_send: formData.auto_send,
          next_date: format(new Date(), "yyyy-MM-dd"),
        }) as any,
      )
      showSuccess("Recurring invoice created successfully")
      onClose()
      onSuccess?.()
    } catch (error) {
      showError("Failed to create recurring invoice")
    } finally {
      setLoading(false)
    }
  }

  return (
    <BaseModal open={open} onClose={onClose} title="Setup Recurring Invoice" size="md">
      <div className="space-y-4 py-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Frequency</label>
          <select
            value={formData.frequency}
            onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">End Date (Optional)</label>
          <input
            type="date"
            value={formData.end_date}
            onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="auto_send"
            checked={formData.auto_send}
            onChange={(e) => setFormData({ ...formData, auto_send: e.target.checked })}
            className="w-4 h-4"
          />
          <label htmlFor="auto_send" className="text-sm font-medium">
            Automatically send invoice to customer
          </label>
        </div>

        <div className="flex gap-2 justify-end pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Creating..." : "Create Recurring"}
          </Button>
        </div>
      </div>
    </BaseModal>
  )
}

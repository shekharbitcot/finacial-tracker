"use client"

import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { sendInvoiceEmail } from "@/lib/redux/slices/invoice-slice"
import { FormModal } from "@/components/common/modal/form-modal"
import { FormInput } from "@/components/common/form/form-input"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import { useState } from "react"

interface SendInvoiceModalProps {
  open: boolean
  onClose: () => void
  invoiceId: string
}

export function SendInvoiceModal({ open, onClose, invoiceId }: SendInvoiceModalProps) {
  const dispatch = useAppDispatch()
  const { loading } = useAppSelector((state) => state.invoices)
  const { showSuccess, showError } = useSnackbar()
  const [email, setEmail] = useState("")

  const handleSend = async () => {
    if (!email) {
      showError("Please enter an email address")
      return
    }

    try {
      await dispatch(sendInvoiceEmail({ id: invoiceId, email }) as any).unwrap()
      showSuccess("Invoice sent successfully")
      setEmail("")
      onClose()
    } catch (error) {
      showError("Failed to send invoice")
    }
  }

  return (
    <FormModal open={open} title="Send Invoice" onClose={onClose} onSubmit={handleSend} loading={loading}>
      <FormInput
        label="Customer Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        placeholder="customer@example.com"
        required
      />
    </FormModal>
  )
}

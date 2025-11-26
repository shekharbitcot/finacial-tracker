"use client"

import { useState } from "react"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { recordManualPayment } from "@/lib/redux/slices/payment-slice"
import { FormModal } from "@/components/common/modal/form-modal"
import { FormInput } from "@/components/common/form/form-input"
import { useSnackbar } from "@/lib/hooks/use-snackbar"

interface PaymentModalProps {
  open: boolean
  onClose: () => void
  invoiceId: string
  remainingBalance: number
  onPaymentSuccess?: () => void
}

export function PaymentModal({ open, onClose, invoiceId, remainingBalance, onPaymentSuccess }: PaymentModalProps) {
  const dispatch = useAppDispatch()
  const { loading } = useAppSelector((state) => state.payments)
  const { showSuccess, showError } = useSnackbar()
  const [amount, setAmount] = useState(remainingBalance.toString())

  const handleSubmit = async () => {
    const paymentAmount = Number.parseFloat(amount)

    if (!amount || paymentAmount <= 0) {
      showError("Please enter a valid amount")
      return
    }

    if (paymentAmount > remainingBalance) {
      showError(`Amount cannot exceed remaining balance of $${remainingBalance.toFixed(2)}`)
      return
    }

    try {
      await dispatch(
        recordManualPayment({
          invoiceId,
          amount: paymentAmount,
        }) as any,
      ).unwrap()
      showSuccess("Payment recorded successfully")
      setAmount(remainingBalance.toString())
      onPaymentSuccess?.()
      onClose()
    } catch (error) {
      showError("Failed to record payment")
    }
  }

  return (
    <FormModal open={open} title="Record Payment" onClose={onClose} onSubmit={handleSubmit} loading={loading}>
      <div className="space-y-4">
        <div className="rounded-lg bg-blue-50 p-3">
          <p className="text-sm text-blue-900">
            Remaining Balance: <span className="font-semibold">${remainingBalance.toFixed(2)}</span>
          </p>
        </div>
        <FormInput
          label="Payment Amount"
          type="number"
          step="0.01"
          min="0"
          max={remainingBalance}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          required
        />
      </div>
    </FormModal>
  )
}

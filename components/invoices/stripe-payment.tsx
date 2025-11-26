"use client"

import { useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { createCheckoutSession } from "@/lib/redux/slices/payment-slice"
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js"
import { getStripePromise } from "@/lib/stripe/stripe-client"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import { Spinner } from "@/components/common/loader/spinner"

interface StripePaymentProps {
  invoiceId: string
  amount: number
  customerEmail: string
  onSuccess?: () => void
}

export function StripePayment({ invoiceId, amount, customerEmail, onSuccess }: StripePaymentProps) {
  const dispatch = useAppDispatch()
  const { loading } = useAppSelector((state) => state.payments)
  const { showError } = useSnackbar()
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [stripePromise, setStripePromise] = useState<any>(null)

  useEffect(() => {
    const initStripe = async () => {
      try {
        const stripe = await getStripePromise()
        setStripePromise(stripe)

        const result = await dispatch(
          createCheckoutSession({
            invoiceId,
            amount,
            customerEmail,
          }) as any,
        ).unwrap()

        setClientSecret(result.clientSecret)
      } catch (error) {
        showError("Failed to initialize payment")
      }
    }

    initStripe()
  }, [invoiceId, amount, customerEmail, dispatch, showError])

  if (loading || !clientSecret || !stripePromise) {
    return (
      <div className="flex items-center justify-center py-8">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret }}>
      <EmbeddedCheckout onComplete={onSuccess} />
    </EmbeddedCheckoutProvider>
  )
}

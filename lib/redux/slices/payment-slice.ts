import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api/axios-config"

interface Payment {
  id: string
  invoice_id: string
  amount: number
  payment_method: string
  stripe_payment_intent_id?: string
  status: "pending" | "completed" | "failed"
  created_at: string
}

interface PaymentState {
  payments: Payment[]
  loading: boolean
  error: string | null
  currentPayment: Payment | null
}

const initialState: PaymentState = {
  payments: [],
  loading: false,
  error: null,
  currentPayment: null,
}

// Fetch payments for invoice
export const fetchInvoicePayments = createAsyncThunk("payments/fetchInvoicePayments", async (invoiceId: string) => {
  const { data } = await apiClient.get(`/api/invoices/${invoiceId}/payments`)
  return data
})

// Record manual payment
export const recordManualPayment = createAsyncThunk(
  "payments/recordManualPayment",
  async ({ invoiceId, amount }: { invoiceId: string; amount: number }) => {
    const { data } = await apiClient.post(`/api/invoices/${invoiceId}/payments`, {
      amount,
      payment_method: "manual",
    })
    return data
  },
)

// Create Stripe checkout session
export const createCheckoutSession = createAsyncThunk(
  "payments/createCheckoutSession",
  async ({
    invoiceId,
    amount,
    customerEmail,
  }: {
    invoiceId: string
    amount: number
    customerEmail: string
  }) => {
    const { data } = await apiClient.post(`/api/invoices/${invoiceId}/checkout`, {
      amount,
      customerEmail,
    })
    return data
  },
)

const paymentSlice = createSlice({
  name: "payments",
  initialState,
  reducers: {
    clearPaymentError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // Fetch invoice payments
    builder
      .addCase(fetchInvoicePayments.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchInvoicePayments.fulfilled, (state, action) => {
        state.loading = false
        state.payments = action.payload
      })
      .addCase(fetchInvoicePayments.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to fetch payments"
      })

    // Record manual payment
    builder
      .addCase(recordManualPayment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(recordManualPayment.fulfilled, (state, action) => {
        state.loading = false
        state.payments.push(action.payload)
      })
      .addCase(recordManualPayment.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to record payment"
      })

    // Create checkout session
    builder
      .addCase(createCheckoutSession.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createCheckoutSession.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(createCheckoutSession.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to create checkout session"
      })
  },
})

export const { clearPaymentError } = paymentSlice.actions
export default paymentSlice.reducer

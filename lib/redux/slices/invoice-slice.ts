import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api/axios-config"

export interface InvoiceItem {
  id: string
  invoice_id: string
  description: string
  quantity: number
  rate: number
  tax_rate: number
  amount: number
}

export interface Invoice {
  id: string
  company_id: string
  customer_id: string
  invoice_number: string
  date: string
  due_date: string
  status: "draft" | "sent" | "viewed" | "paid" | "overdue" | "cancelled"
  total: number
  notes?: string
  terms?: string
  created_at: string
  updated_at: string
  items?: InvoiceItem[]
}

interface InvoiceState {
  invoices: Invoice[]
  currentInvoice: Invoice | null
  loading: boolean
  error: string | null
  pagination: {
    current_page: number
    total_pages: number
    total_items: number
  }
}

const initialState: InvoiceState = {
  invoices: [],
  currentInvoice: null,
  loading: false,
  error: null,
  pagination: {
    current_page: 1,
    total_pages: 1,
    total_items: 0,
  },
}

export const fetchInvoices = createAsyncThunk("invoices/fetchInvoices", async (params?: any) => {
  const response = await apiClient.get("/api/invoices", { params })
  return response.data
})

export const fetchInvoiceById = createAsyncThunk("invoices/fetchInvoiceById", async (id: string) => {
  const response = await apiClient.get(`/api/invoices/${id}`)
  return response.data
})

export const createInvoice = createAsyncThunk("invoices/createInvoice", async (data: Partial<Invoice>) => {
  const response = await apiClient.post("/api/invoices", data)
  return response.data
})

export const updateInvoice = createAsyncThunk(
  "invoices/updateInvoice",
  async ({ id, data }: { id: string; data: Partial<Invoice> }) => {
    const response = await apiClient.put(`/api/invoices/${id}`, data)
    return response.data
  },
)

export const deleteInvoice = createAsyncThunk("invoices/deleteInvoice", async (id: string) => {
  await apiClient.delete(`/api/invoices/${id}`)
  return id
})

export const sendInvoiceEmail = createAsyncThunk(
  "invoices/sendInvoiceEmail",
  async ({ id, email }: { id: string; email: string }) => {
    const response = await apiClient.post(`/api/invoices/${id}/send`, { email })
    return response.data
  },
)

const invoiceSlice = createSlice({
  name: "invoices",
  initialState,
  reducers: {
    setCurrentInvoice: (state, action) => {
      state.currentInvoice = action.payload
    },
    clearCurrentInvoice: (state) => {
      state.currentInvoice = null
    },
  },
  extraReducers: (builder) => {
    // Fetch invoices
    builder
      .addCase(fetchInvoices.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchInvoices.fulfilled, (state, action) => {
        state.loading = false
        state.invoices = action.payload.invoices
        state.pagination = action.payload.pagination
      })
      .addCase(fetchInvoices.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to fetch invoices"
      })

    // Fetch invoice by ID
    builder
      .addCase(fetchInvoiceById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchInvoiceById.fulfilled, (state, action) => {
        state.loading = false
        state.currentInvoice = action.payload
      })
      .addCase(fetchInvoiceById.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to fetch invoice"
      })

    // Create invoice
    builder
      .addCase(createInvoice.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createInvoice.fulfilled, (state, action) => {
        state.loading = false
        state.invoices.push(action.payload)
        state.currentInvoice = action.payload
      })
      .addCase(createInvoice.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to create invoice"
      })

    // Update invoice
    builder
      .addCase(updateInvoice.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateInvoice.fulfilled, (state, action) => {
        state.loading = false
        const index = state.invoices.findIndex((inv) => inv.id === action.payload.id)
        if (index >= 0) {
          state.invoices[index] = action.payload
        }
        if (state.currentInvoice?.id === action.payload.id) {
          state.currentInvoice = action.payload
        }
      })
      .addCase(updateInvoice.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to update invoice"
      })

    // Delete invoice
    builder
      .addCase(deleteInvoice.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteInvoice.fulfilled, (state, action) => {
        state.loading = false
        state.invoices = state.invoices.filter((inv) => inv.id !== action.payload)
        if (state.currentInvoice?.id === action.payload) {
          state.currentInvoice = null
        }
      })
      .addCase(deleteInvoice.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to delete invoice"
      })

    // Send invoice email
    builder
      .addCase(sendInvoiceEmail.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(sendInvoiceEmail.fulfilled, (state, action) => {
        state.loading = false
        const index = state.invoices.findIndex((inv) => inv.id === action.payload.id)
        if (index >= 0) {
          state.invoices[index] = action.payload
        }
        if (state.currentInvoice?.id === action.payload.id) {
          state.currentInvoice = action.payload
        }
      })
      .addCase(sendInvoiceEmail.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to send invoice"
      })
  },
})

export const { setCurrentInvoice, clearCurrentInvoice } = invoiceSlice.actions
export default invoiceSlice.reducer

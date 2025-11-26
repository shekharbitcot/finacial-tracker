import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api/axios-config"

export interface RecurringInvoice {
  id: string
  invoice_id: string
  frequency: "weekly" | "monthly" | "quarterly" | "yearly"
  next_date: string
  end_date?: string
  active: boolean
  auto_send: boolean
  created_at: string
  updated_at: string
}

interface RecurringInvoiceState {
  recurringInvoices: RecurringInvoice[]
  loading: boolean
  error: string | null
}

const initialState: RecurringInvoiceState = {
  recurringInvoices: [],
  loading: false,
  error: null,
}

export const fetchRecurringInvoices = createAsyncThunk(
  "recurringInvoices/fetchRecurringInvoices",
  async (params?: any) => {
    const response = await apiClient.get("/api/invoices/recurring", { params })
    return response.data
  },
)

export const createRecurringInvoice = createAsyncThunk(
  "recurringInvoices/createRecurringInvoice",
  async (data: Partial<RecurringInvoice>) => {
    const response = await apiClient.post("/api/invoices/recurring", data)
    return response.data
  },
)

export const updateRecurringInvoice = createAsyncThunk(
  "recurringInvoices/updateRecurringInvoice",
  async ({ id, data }: { id: string; data: Partial<RecurringInvoice> }) => {
    const response = await apiClient.put(`/api/invoices/recurring/${id}`, data)
    return response.data
  },
)

export const deleteRecurringInvoice = createAsyncThunk(
  "recurringInvoices/deleteRecurringInvoice",
  async (id: string) => {
    await apiClient.delete(`/api/invoices/recurring/${id}`)
    return id
  },
)

const recurringInvoiceSlice = createSlice({
  name: "recurringInvoices",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Fetch
    builder
      .addCase(fetchRecurringInvoices.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchRecurringInvoices.fulfilled, (state, action) => {
        state.loading = false
        state.recurringInvoices = action.payload
      })
      .addCase(fetchRecurringInvoices.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to fetch recurring invoices"
      })

    // Create
    builder
      .addCase(createRecurringInvoice.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createRecurringInvoice.fulfilled, (state, action) => {
        state.loading = false
        state.recurringInvoices.push(action.payload)
      })
      .addCase(createRecurringInvoice.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to create recurring invoice"
      })

    // Update
    builder
      .addCase(updateRecurringInvoice.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateRecurringInvoice.fulfilled, (state, action) => {
        state.loading = false
        const index = state.recurringInvoices.findIndex((ri) => ri.id === action.payload.id)
        if (index >= 0) {
          state.recurringInvoices[index] = action.payload
        }
      })
      .addCase(updateRecurringInvoice.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to update recurring invoice"
      })

    // Delete
    builder
      .addCase(deleteRecurringInvoice.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteRecurringInvoice.fulfilled, (state, action) => {
        state.loading = false
        state.recurringInvoices = state.recurringInvoices.filter((ri) => ri.id !== action.payload)
      })
      .addCase(deleteRecurringInvoice.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to delete recurring invoice"
      })
  },
})

export default recurringInvoiceSlice.reducer

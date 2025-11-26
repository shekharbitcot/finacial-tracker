import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api/axios-config"

export interface Customer {
  id: string
  company_id: string
  name: string
  email: string
  phone?: string
  address?: string
  notes?: string
  created_at: string
  updated_at: string
}

interface CustomerState {
  items: Customer[]
  loading: boolean
  error: string | null
}

const initialState: CustomerState = {
  items: [],
  loading: false,
  error: null,
}

// Async thunks
export const fetchCustomers = createAsyncThunk("customers/fetchAll", async (_, { rejectWithValue }) => {
  try {
    const response = await apiClient.get("/api/customers")
    return response.data
  } catch (error) {
    return rejectWithValue("Failed to fetch customers")
  }
})

export const createCustomer = createAsyncThunk(
  "customers/create",
  async (customer: Omit<Customer, "id" | "created_at" | "updated_at">, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("/api/customers", customer)
      return response.data
    } catch (error) {
      return rejectWithValue("Failed to create customer")
    }
  },
)

export const updateCustomer = createAsyncThunk(
  "customers/update",
  async ({ id, data }: { id: string; data: Partial<Customer> }, { rejectWithValue }) => {
    try {
      const response = await apiClient.put(`/api/customers/${id}`, data)
      return response.data
    } catch (error) {
      return rejectWithValue("Failed to update customer")
    }
  },
)

export const deleteCustomer = createAsyncThunk("customers/delete", async (id: string, { rejectWithValue }) => {
  try {
    await apiClient.delete(`/api/customers/${id}`)
    return id
  } catch (error) {
    return rejectWithValue("Failed to delete customer")
  }
})

const customerSlice = createSlice({
  name: "customers",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchCustomers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(createCustomer.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
      .addCase(updateCustomer.fulfilled, (state, action) => {
        const index = state.items.findIndex((c) => c.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      .addCase(deleteCustomer.fulfilled, (state, action) => {
        state.items = state.items.filter((c) => c.id !== action.payload)
      })
  },
})

export default customerSlice.reducer

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api/axios-config"

export interface InventoryItem {
  id: string
  company_id: string
  sku: string
  name: string
  description?: string
  cost: number
  stock_quantity: number
  low_stock_threshold: number
  created_at: string
  updated_at: string
}

export interface PurchaseEntry {
  id: string
  company_id: string
  item_id: string
  quantity: number
  cost: number
  date: string
  vendor?: string
  notes?: string
  created_at: string
  updated_at: string
}

interface InventoryState {
  items: InventoryItem[]
  purchaseEntries: PurchaseEntry[]
  loading: boolean
  error: string | null
  pagination: {
    page: number
    pageSize: number
    total: number
  }
}

const initialState: InventoryState = {
  items: [],
  purchaseEntries: [],
  loading: false,
  error: null,
  pagination: {
    page: 1,
    pageSize: 10,
    total: 0,
  },
}

// Thunks
export const fetchInventoryItems = createAsyncThunk(
  "inventory/fetchItems",
  async ({ page = 1, pageSize = 10 }: { page?: number; pageSize?: number }, { rejectWithValue }) => {
    try {
      const response = await apiClient.get("/api/inventory", {
        params: { page, pageSize },
      })
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch inventory items")
    }
  },
)

export const createInventoryItem = createAsyncThunk(
  "inventory/createItem",
  async (data: Omit<InventoryItem, "id" | "company_id" | "created_at" | "updated_at">, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("/api/inventory", data)
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to create item")
    }
  },
)

export const updateInventoryItem = createAsyncThunk(
  "inventory/updateItem",
  async ({ id, data }: { id: string; data: Partial<InventoryItem> }, { rejectWithValue }) => {
    try {
      const response = await apiClient.put(`/api/inventory/${id}`, data)
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to update item")
    }
  },
)

export const deleteInventoryItem = createAsyncThunk("inventory/deleteItem", async (id: string, { rejectWithValue }) => {
  try {
    await apiClient.delete(`/api/inventory/${id}`)
    return id
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to delete item")
  }
})

export const addPurchaseEntry = createAsyncThunk(
  "inventory/addPurchaseEntry",
  async (data: Omit<PurchaseEntry, "id" | "company_id" | "created_at" | "updated_at">, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("/api/inventory/purchases", data)
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to add purchase entry")
    }
  },
)

// Slice
const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {
    resetInventoryError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // Fetch items
    builder
      .addCase(fetchInventoryItems.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchInventoryItems.fulfilled, (state, action) => {
        state.loading = false
        state.items = Array.isArray(action.payload) ? action.payload : action.payload?.data || []
        state.pagination = action.payload?.pagination || {
          page: 1,
          pageSize: 10,
          total: 0,
        }
      })
      .addCase(fetchInventoryItems.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

    // Create item
    builder
      .addCase(createInventoryItem.pending, (state) => {
        state.loading = true
      })
      .addCase(createInventoryItem.fulfilled, (state, action) => {
        state.loading = false
        state.items.unshift(action.payload)
      })
      .addCase(createInventoryItem.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

    // Update item
    builder
      .addCase(updateInventoryItem.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      .addCase(updateInventoryItem.rejected, (state, action) => {
        state.error = action.payload as string
      })

    // Delete item
    builder
      .addCase(deleteInventoryItem.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload)
      })
      .addCase(deleteInventoryItem.rejected, (state, action) => {
        state.error = action.payload as string
      })

    // Add purchase entry
    builder
      .addCase(addPurchaseEntry.fulfilled, (state, action) => {
        state.purchaseEntries.unshift(action.payload)
      })
      .addCase(addPurchaseEntry.rejected, (state, action) => {
        state.error = action.payload as string
      })
  },
})

export const { resetInventoryError } = inventorySlice.actions
export default inventorySlice.reducer

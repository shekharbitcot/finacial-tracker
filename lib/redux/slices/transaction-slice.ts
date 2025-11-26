import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api/axios-config"
import { API_ENDPOINTS } from "@/lib/api/endpoints"

export interface Transaction {
  id: string
  company_id: string
  type: "income" | "expense"
  amount: number
  date: string
  vendor?: string
  notes?: string
  category_id?: string
  receipt_url?: string
  reconciled: boolean
  tags?: string[]
  created_by: string
  created_at: string
  updated_at: string
}

export interface TransactionFormData {
  type: "income" | "expense"
  amount: number
  date: string
  vendor?: string
  notes?: string
  category_id?: string
  receipt_url?: string
  tags?: string[]
}

export interface TransactionFilters {
  type?: "income" | "expense" | "all"
  category_id?: string
  tags?: string[]
  date_from?: string
  date_to?: string
  amount_min?: number
  amount_max?: number
  search?: string
  reconciled?: boolean
}

interface TransactionState {
  transactions: Transaction[]
  loading: boolean
  error: string | null
  currentTransaction: Transaction | null
  filters: TransactionFilters
  selectedTransactionIds: string[]
  bulkOperationLoading: boolean
}

const initialState: TransactionState = {
  transactions: [],
  loading: false,
  error: null,
  currentTransaction: null,
  filters: {
    type: "all",
  },
  selectedTransactionIds: [],
  bulkOperationLoading: false,
}

export const fetchTransactions = createAsyncThunk(
  "transactions/fetchAll",
  async ({ companyId, filters }: { companyId: string; filters?: TransactionFilters }) => {
    const params = new URLSearchParams({ company_id: companyId })

    if (filters) {
      if (filters.type && filters.type !== "all") params.append("type", filters.type)
      if (filters.category_id) params.append("category_id", filters.category_id)
      if (filters.tags && filters.tags.length > 0) params.append("tags", filters.tags.join(","))
      if (filters.date_from) params.append("date_from", filters.date_from)
      if (filters.date_to) params.append("date_to", filters.date_to)
      if (filters.amount_min !== undefined) params.append("amount_min", filters.amount_min.toString())
      if (filters.amount_max !== undefined) params.append("amount_max", filters.amount_max.toString())
      if (filters.search) params.append("search", filters.search)
      if (filters.reconciled !== undefined) params.append("reconciled", filters.reconciled.toString())
    }

    const response = await apiClient.get(`${API_ENDPOINTS.TRANSACTIONS.LIST}?${params.toString()}`)
    return response.data
  },
)

export const createTransaction = createAsyncThunk(
  "transactions/create",
  async ({
    companyId,
    data,
  }: {
    companyId: string
    data: TransactionFormData
  }) => {
    const response = await apiClient.post(API_ENDPOINTS.TRANSACTIONS.CREATE, {
      ...data,
      company_id: companyId,
    })
    return response.data
  },
)

export const updateTransaction = createAsyncThunk(
  "transactions/update",
  async ({ id, data }: { id: string; data: Partial<TransactionFormData> }) => {
    const response = await apiClient.put(API_ENDPOINTS.TRANSACTIONS.UPDATE(id), data)
    return response.data
  },
)

export const deleteTransaction = createAsyncThunk("transactions/delete", async (id: string) => {
  await apiClient.delete(API_ENDPOINTS.TRANSACTIONS.DELETE(id))
  return id
})

export const bulkDeleteTransactions = createAsyncThunk("transactions/bulkDelete", async (ids: string[]) => {
  await Promise.all(ids.map((id) => apiClient.delete(API_ENDPOINTS.TRANSACTIONS.DELETE(id))))
  return ids
})

export const bulkUpdateTransactions = createAsyncThunk(
  "transactions/bulkUpdate",
  async ({ ids, data }: { ids: string[]; data: Partial<TransactionFormData> }) => {
    const results = await Promise.all(ids.map((id) => apiClient.put(API_ENDPOINTS.TRANSACTIONS.UPDATE(id), data)))
    return results.map((r) => r.data)
  },
)

export const reconcileTransactions = createAsyncThunk(
  "transactions/reconcile",
  async ({ ids, reconciled }: { ids: string[]; reconciled: boolean }) => {
    const results = await Promise.all(
      ids.map((id) => apiClient.put(API_ENDPOINTS.TRANSACTIONS.UPDATE(id), { reconciled })),
    )
    return results.map((r) => r.data)
  },
)

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    setCurrentTransaction: (state, action: PayloadAction<Transaction | null>) => {
      state.currentTransaction = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
    setFilters: (state, action: PayloadAction<TransactionFilters>) => {
      state.filters = action.payload
    },
    clearFilters: (state) => {
      state.filters = { type: "all" }
    },
    setSelectedTransactions: (state, action: PayloadAction<string[]>) => {
      state.selectedTransactionIds = action.payload
    },
    toggleTransactionSelection: (state, action: PayloadAction<string>) => {
      const id = action.payload
      if (state.selectedTransactionIds.includes(id)) {
        state.selectedTransactionIds = state.selectedTransactionIds.filter((tid) => tid !== id)
      } else {
        state.selectedTransactionIds.push(id)
      }
    },
    selectAllTransactions: (state) => {
      state.selectedTransactionIds = state.transactions.map((t) => t.id)
    },
    clearSelection: (state) => {
      state.selectedTransactionIds = []
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTransactions.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(fetchTransactions.fulfilled, (state, action) => {
      state.loading = false
      state.transactions = action.payload
    })
    builder.addCase(fetchTransactions.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message || "Failed to fetch transactions"
    })

    builder.addCase(createTransaction.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(createTransaction.fulfilled, (state, action) => {
      state.loading = false
      state.transactions.unshift(action.payload)
    })
    builder.addCase(createTransaction.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message || "Failed to create transaction"
    })

    builder.addCase(updateTransaction.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(updateTransaction.fulfilled, (state, action) => {
      state.loading = false
      const index = state.transactions.findIndex((t) => t.id === action.payload.id)
      if (index !== -1) {
        state.transactions[index] = action.payload
      }
    })
    builder.addCase(updateTransaction.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message || "Failed to update transaction"
    })

    builder.addCase(deleteTransaction.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(deleteTransaction.fulfilled, (state, action) => {
      state.loading = false
      state.transactions = state.transactions.filter((t) => t.id !== action.payload)
    })
    builder.addCase(deleteTransaction.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message || "Failed to delete transaction"
    })

    builder.addCase(bulkDeleteTransactions.pending, (state) => {
      state.bulkOperationLoading = true
      state.error = null
    })
    builder.addCase(bulkDeleteTransactions.fulfilled, (state, action) => {
      state.bulkOperationLoading = false
      state.transactions = state.transactions.filter((t) => !action.payload.includes(t.id))
      state.selectedTransactionIds = []
    })
    builder.addCase(bulkDeleteTransactions.rejected, (state, action) => {
      state.bulkOperationLoading = false
      state.error = action.error.message || "Failed to delete transactions"
    })

    builder.addCase(bulkUpdateTransactions.pending, (state) => {
      state.bulkOperationLoading = true
      state.error = null
    })
    builder.addCase(bulkUpdateTransactions.fulfilled, (state, action) => {
      state.bulkOperationLoading = false
      action.payload.forEach((updated) => {
        const index = state.transactions.findIndex((t) => t.id === updated.id)
        if (index !== -1) {
          state.transactions[index] = updated
        }
      })
      state.selectedTransactionIds = []
    })
    builder.addCase(bulkUpdateTransactions.rejected, (state, action) => {
      state.bulkOperationLoading = false
      state.error = action.error.message || "Failed to update transactions"
    })

    builder.addCase(reconcileTransactions.pending, (state) => {
      state.bulkOperationLoading = true
      state.error = null
    })
    builder.addCase(reconcileTransactions.fulfilled, (state, action) => {
      state.bulkOperationLoading = false
      action.payload.forEach((updated) => {
        const index = state.transactions.findIndex((t) => t.id === updated.id)
        if (index !== -1) {
          state.transactions[index] = updated
        }
      })
      state.selectedTransactionIds = []
    })
    builder.addCase(reconcileTransactions.rejected, (state, action) => {
      state.bulkOperationLoading = false
      state.error = action.error.message || "Failed to reconcile transactions"
    })
  },
})

export const {
  setCurrentTransaction,
  clearError,
  setFilters,
  clearFilters,
  setSelectedTransactions,
  toggleTransactionSelection,
  selectAllTransactions,
  clearSelection,
} = transactionSlice.actions
export default transactionSlice.reducer

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api/axios-config"

export interface Category {
  id: string
  company_id: string
  name: string
  type: "income" | "expense" | "both"
  color: string
  created_at: string
  updated_at: string
}

export interface CategoryFormData {
  name: string
  type: "income" | "expense" | "both"
  color?: string
}

interface CategoryState {
  categories: Category[]
  loading: boolean
  error: string | null
}

const initialState: CategoryState = {
  categories: [],
  loading: false,
  error: null,
}

export const fetchCategories = createAsyncThunk("categories/fetchAll", async (companyId: string) => {
  const response = await apiClient.get(`/api/categories?company_id=${companyId}`)
  return response.data
})

export const createCategory = createAsyncThunk(
  "categories/create",
  async ({ companyId, data }: { companyId: string; data: CategoryFormData }) => {
    const response = await apiClient.post("/api/categories", {
      ...data,
      company_id: companyId,
    })
    return response.data
  },
)

export const updateCategory = createAsyncThunk(
  "categories/update",
  async ({ id, data }: { id: string; data: Partial<CategoryFormData> }) => {
    const response = await apiClient.put(`/api/categories/${id}`, data)
    return response.data
  },
)

export const deleteCategory = createAsyncThunk("categories/delete", async (id: string) => {
  await apiClient.delete(`/api/categories/${id}`)
  return id
})

const categorySlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false
        state.categories = action.payload
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to fetch categories"
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.categories.push(action.payload)
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        const index = state.categories.findIndex((c) => c.id === action.payload.id)
        if (index !== -1) {
          state.categories[index] = action.payload
        }
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.categories = state.categories.filter((c) => c.id !== action.payload)
      })
  },
})

export const { clearError } = categorySlice.actions
export default categorySlice.reducer

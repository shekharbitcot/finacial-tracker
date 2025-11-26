import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api/axios-config"

export interface Tag {
  id: string
  company_id: string
  name: string
  color: string
  created_at: string
}

export interface TagFormData {
  name: string
  color?: string
}

interface TagState {
  tags: Tag[]
  loading: boolean
  error: string | null
}

const initialState: TagState = {
  tags: [],
  loading: false,
  error: null,
}

export const fetchTags = createAsyncThunk("tags/fetchAll", async (companyId: string) => {
  const response = await apiClient.get(`/api/tags?company_id=${companyId}`)
  return response.data
})

export const createTag = createAsyncThunk(
  "tags/create",
  async ({ companyId, data }: { companyId: string; data: TagFormData }) => {
    const response = await apiClient.post("/api/tags", {
      ...data,
      company_id: companyId,
    })
    return response.data
  },
)

export const deleteTag = createAsyncThunk("tags/delete", async (id: string) => {
  await apiClient.delete(`/api/tags/${id}`)
  return id
})

const tagSlice = createSlice({
  name: "tags",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTags.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTags.fulfilled, (state, action) => {
        state.loading = false
        state.tags = action.payload
      })
      .addCase(fetchTags.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to fetch tags"
      })
      .addCase(createTag.fulfilled, (state, action) => {
        state.tags.push(action.payload)
      })
      .addCase(deleteTag.fulfilled, (state, action) => {
        state.tags = state.tags.filter((t) => t.id !== action.payload)
      })
  },
})

export const { clearError } = tagSlice.actions
export default tagSlice.reducer

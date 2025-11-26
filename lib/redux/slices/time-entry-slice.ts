import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api/axios-config"

export interface TimeEntry {
  id: string
  project_id: string
  user_id: string
  hours: number
  rate: number
  date: string
  notes?: string
  created_at: string
  updated_at: string
}

interface TimeEntryState {
  entries: TimeEntry[]
  loading: boolean
  error: string | null
}

const initialState: TimeEntryState = {
  entries: [],
  loading: false,
  error: null,
}

export const addTimeEntry = createAsyncThunk(
  "timeEntries/add",
  async (
    data: Omit<TimeEntry, "id" | "user_id" | "created_at" | "updated_at"> & { projectId: string },
    { rejectWithValue },
  ) => {
    try {
      const response = await apiClient.post(`/api/projects/${data.projectId}/time`, data)
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to add time entry")
    }
  },
)

export const fetchProjectTimeEntries = createAsyncThunk(
  "timeEntries/fetchByProject",
  async (projectId: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(`/api/projects/${projectId}/time`)
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch time entries")
    }
  },
)

const timeEntrySlice = createSlice({
  name: "timeEntries",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addTimeEntry.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addTimeEntry.fulfilled, (state, action) => {
        state.loading = false
        state.entries.unshift(action.payload)
      })
      .addCase(addTimeEntry.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(fetchProjectTimeEntries.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchProjectTimeEntries.fulfilled, (state, action) => {
        state.loading = false
        state.entries = action.payload
      })
      .addCase(fetchProjectTimeEntries.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const { clearError } = timeEntrySlice.actions
export default timeEntrySlice.reducer

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api/axios-config"

export interface Project {
  id: string
  company_id: string
  name: string
  description?: string
  status: "Planning" | "Active" | "Completed" | "On Hold"
  budget?: number
  start_date?: string
  end_date?: string
  created_at: string
  updated_at: string
}

interface ProjectState {
  projects: Project[]
  selectedProject: Project | null
  loading: boolean
  error: string | null
  pagination: {
    page: number
    pageSize: number
    total: number
  }
}

const initialState: ProjectState = {
  projects: [],
  selectedProject: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    pageSize: 10,
    total: 0,
  },
}

// Thunks
export const fetchProjects = createAsyncThunk(
  "projects/fetchProjects",
  async ({ page = 1, pageSize = 10 }: { page?: number; pageSize?: number }, { rejectWithValue }) => {
    try {
      const response = await apiClient.get("/api/projects", {
        params: { page, pageSize },
      })
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch projects")
    }
  },
)

export const createProject = createAsyncThunk(
  "projects/createProject",
  async (data: Omit<Project, "id" | "company_id" | "created_at" | "updated_at">, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("/api/projects", data)
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to create project")
    }
  },
)

export const updateProject = createAsyncThunk(
  "projects/updateProject",
  async ({ id, data }: { id: string; data: Partial<Project> }, { rejectWithValue }) => {
    try {
      const response = await apiClient.put(`/api/projects/${id}`, data)
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to update project")
    }
  },
)

export const deleteProject = createAsyncThunk("projects/deleteProject", async (id: string, { rejectWithValue }) => {
  try {
    await apiClient.delete(`/api/projects/${id}`)
    return id
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to delete project")
  }
})

export const fetchProjectById = createAsyncThunk(
  "projects/fetchProjectById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(`/api/projects/${id}`)
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch project")
    }
  },
)

// Slice
const projectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    resetProjectError: (state) => {
      state.error = null
    },
    clearSelectedProject: (state) => {
      state.selectedProject = null
    },
  },
  extraReducers: (builder) => {
    // Fetch projects
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false
        state.projects = action.payload.data
        state.pagination = action.payload.pagination
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

    // Create project
    builder
      .addCase(createProject.pending, (state) => {
        state.loading = true
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.loading = false
        state.projects.unshift(action.payload)
      })
      .addCase(createProject.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

    // Update project
    builder
      .addCase(updateProject.fulfilled, (state, action) => {
        const index = state.projects.findIndex((p) => p.id === action.payload.id)
        if (index !== -1) {
          state.projects[index] = action.payload
        }
        if (state.selectedProject?.id === action.payload.id) {
          state.selectedProject = action.payload
        }
      })
      .addCase(updateProject.rejected, (state, action) => {
        state.error = action.payload as string
      })

    // Delete project
    builder
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.projects = state.projects.filter((p) => p.id !== action.payload)
      })
      .addCase(deleteProject.rejected, (state, action) => {
        state.error = action.payload as string
      })

    // Fetch project by ID
    builder
      .addCase(fetchProjectById.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchProjectById.fulfilled, (state, action) => {
        state.loading = false
        state.selectedProject = action.payload
      })
      .addCase(fetchProjectById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const { resetProjectError, clearSelectedProject } = projectSlice.actions
export default projectSlice.reducer

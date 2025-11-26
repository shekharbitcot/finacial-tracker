import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface User {
  id: string
  email: string
  role?: string
}

export interface Company {
  id: string
  name: string
  logo_url?: string
}

interface AuthState {
  user: User | null
  companies: Company[]
  currentCompanyId: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

const initialState: AuthState = {
  user: null,
  companies: [],
  currentCompanyId: null,
  isAuthenticated: false,
  isLoading: true,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload
      state.isAuthenticated = !!action.payload
      state.isLoading = false
    },
    setCompanies: (state, action: PayloadAction<Company[]>) => {
      state.companies = action.payload
      // Set first company as default if no current company
      if (action.payload.length > 0 && !state.currentCompanyId) {
        state.currentCompanyId = action.payload[0].id
      }
    },
    setCurrentCompany: (state, action: PayloadAction<string>) => {
      state.currentCompanyId = action.payload
    },
    logout: (state) => {
      state.user = null
      state.companies = []
      state.currentCompanyId = null
      state.isAuthenticated = false
      state.isLoading = false
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
  },
})

export const { setUser, setCompanies, setCurrentCompany, logout, setLoading } = authSlice.actions
export default authSlice.reducer

import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface Company {
  id: string
  name: string
  logo_url?: string
  address?: string
  city?: string
  state?: string
  zip_code?: string
  country?: string
  tax_id?: string
  phone?: string
  email?: string
  website?: string
  role?: string // User's role in this company
  created_at?: string
  updated_at?: string
}

export interface TeamMember {
  id: string
  user_id: string
  email: string
  role: string
  created_at: string
}

export interface Invitation {
  id: string
  email: string
  company_id: string
  role: string
  status: string
  invited_by: string
  expires_at: string
  created_at: string
}

interface CompanyState {
  companies: Company[]
  currentCompany: Company | null
  teamMembers: TeamMember[]
  invitations: Invitation[]
  isLoading: boolean
  error: string | null
}

const initialState: CompanyState = {
  companies: [],
  currentCompany: null,
  teamMembers: [],
  invitations: [],
  isLoading: false,
  error: null,
}

const companySlice = createSlice({
  name: "company",
  initialState,
  reducers: {
    setCompanies: (state, action: PayloadAction<Company[]>) => {
      state.companies = action.payload
      // Set first company as current if none selected
      if (action.payload.length > 0 && !state.currentCompany) {
        state.currentCompany = action.payload[0]
      }
    },
    setCurrentCompany: (state, action: PayloadAction<Company>) => {
      state.currentCompany = action.payload
    },
    addCompany: (state, action: PayloadAction<Company>) => {
      state.companies.push(action.payload)
      // Set as current if it's the first company
      if (state.companies.length === 1) {
        state.currentCompany = action.payload
      }
    },
    updateCompany: (state, action: PayloadAction<Company>) => {
      const index = state.companies.findIndex((c) => c.id === action.payload.id)
      if (index !== -1) {
        state.companies[index] = action.payload
      }
      if (state.currentCompany?.id === action.payload.id) {
        state.currentCompany = action.payload
      }
    },
    removeCompany: (state, action: PayloadAction<string>) => {
      state.companies = state.companies.filter((c) => c.id !== action.payload)
      if (state.currentCompany?.id === action.payload) {
        state.currentCompany = state.companies[0] || null
      }
    },
    setTeamMembers: (state, action: PayloadAction<TeamMember[]>) => {
      state.teamMembers = action.payload
    },
    addTeamMember: (state, action: PayloadAction<TeamMember>) => {
      state.teamMembers.push(action.payload)
    },
    removeTeamMember: (state, action: PayloadAction<string>) => {
      state.teamMembers = state.teamMembers.filter((m) => m.id !== action.payload)
    },
    updateTeamMemberRole: (state, action: PayloadAction<{ id: string; role: string }>) => {
      const member = state.teamMembers.find((m) => m.id === action.payload.id)
      if (member) {
        member.role = action.payload.role
      }
    },
    setInvitations: (state, action: PayloadAction<Invitation[]>) => {
      state.invitations = action.payload
    },
    addInvitation: (state, action: PayloadAction<Invitation>) => {
      state.invitations.push(action.payload)
    },
    removeInvitation: (state, action: PayloadAction<string>) => {
      state.invitations = state.invitations.filter((i) => i.id !== action.payload)
    },
    updateInvitationStatus: (state, action: PayloadAction<{ id: string; status: string }>) => {
      const invitation = state.invitations.find((i) => i.id === action.payload.id)
      if (invitation) {
        invitation.status = action.payload.status
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
    clearCompanyState: (state) => {
      state.companies = []
      state.currentCompany = null
      state.teamMembers = []
      state.invitations = []
      state.error = null
    },
  },
})

export const {
  setCompanies,
  setCurrentCompany,
  addCompany,
  updateCompany,
  removeCompany,
  setTeamMembers,
  addTeamMember,
  removeTeamMember,
  updateTeamMemberRole,
  setInvitations,
  addInvitation,
  removeInvitation,
  updateInvitationStatus,
  setLoading,
  setError,
  clearCompanyState,
} = companySlice.actions

export default companySlice.reducer

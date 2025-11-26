import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api/axios-config"

export interface ProfitLossReport {
  totalIncome: number
  totalExpenses: number
  netProfit: number
  byCategory: { [key: string]: { income: number; expense: number } }
}

export interface BalanceSheetReport {
  assets: number
  liabilities: number
  equity: number
}

export interface CashFlowReport {
  operatingCashFlow: number
  investingCashFlow: number
  financingCashFlow: number
}

interface ReportState {
  profitLoss: ProfitLossReport | null
  balanceSheet: BalanceSheetReport | null
  cashFlow: CashFlowReport | null
  loading: boolean
  error: string | null
  dateRange: {
    startDate: string
    endDate: string
  }
}

const initialState: ReportState = {
  profitLoss: null,
  balanceSheet: null,
  cashFlow: null,
  loading: false,
  error: null,
  dateRange: {
    startDate: new Date(new Date().getFullYear(), 0, 1).toISOString().split("T")[0],
    endDate: new Date().toISOString().split("T")[0],
  },
}

export const fetchProfitLossReport = createAsyncThunk(
  "reports/fetchProfitLoss",
  async ({ startDate, endDate }: { startDate: string; endDate: string }, { rejectWithValue }) => {
    try {
      const response = await apiClient.get("/api/reports/profit-loss", {
        params: { startDate, endDate },
      })
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch P&L report")
    }
  },
)

export const fetchBalanceSheetReport = createAsyncThunk(
  "reports/fetchBalanceSheet",
  async (date: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.get("/api/reports/balance-sheet", {
        params: { date },
      })
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch balance sheet")
    }
  },
)

export const fetchCashFlowReport = createAsyncThunk(
  "reports/fetchCashFlow",
  async ({ startDate, endDate }: { startDate: string; endDate: string }, { rejectWithValue }) => {
    try {
      const response = await apiClient.get("/api/reports/cash-flow", {
        params: { startDate, endDate },
      })
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch cash flow report")
    }
  },
)

const reportSlice = createSlice({
  name: "reports",
  initialState,
  reducers: {
    setDateRange: (state, action) => {
      state.dateRange = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfitLossReport.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProfitLossReport.fulfilled, (state, action) => {
        state.loading = false
        state.profitLoss = action.payload
      })
      .addCase(fetchProfitLossReport.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(fetchBalanceSheetReport.fulfilled, (state, action) => {
        state.balanceSheet = action.payload
      })
      .addCase(fetchCashFlowReport.fulfilled, (state, action) => {
        state.cashFlow = action.payload
      })
  },
})

export const { setDateRange } = reportSlice.actions
export default reportSlice.reducer

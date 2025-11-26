import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface AppState {
  theme: "light" | "dark" | "system"
  currency: string
  dateFormat: string
  timezone: string
}

const initialState: AppState = {
  theme: "system",
  currency: "USD",
  dateFormat: "MM/DD/YYYY",
  timezone: "UTC",
}

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<"light" | "dark" | "system">) => {
      state.theme = action.payload
    },
    setCurrency: (state, action: PayloadAction<string>) => {
      state.currency = action.payload
    },
    setDateFormat: (state, action: PayloadAction<string>) => {
      state.dateFormat = action.payload
    },
    setTimezone: (state, action: PayloadAction<string>) => {
      state.timezone = action.payload
    },
  },
})

export const { setTheme, setCurrency, setDateFormat, setTimezone } = appSlice.actions
export default appSlice.reducer

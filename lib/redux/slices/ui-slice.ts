import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface ModalState {
  isOpen: boolean
  type: string | null
  data: any
}

interface LoaderState {
  global: boolean
  [key: string]: boolean
}

interface UIState {
  modal: ModalState
  loader: LoaderState
  sidebarOpen: boolean
}

const initialState: UIState = {
  modal: {
    isOpen: false,
    type: null,
    data: null,
  },
  loader: {
    global: false,
  },
  sidebarOpen: true,
}

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<{ type: string; data?: any }>) => {
      state.modal.isOpen = true
      state.modal.type = action.payload.type
      state.modal.data = action.payload.data || null
    },
    closeModal: (state) => {
      state.modal.isOpen = false
      state.modal.type = null
      state.modal.data = null
    },
    showLoader: (state, action: PayloadAction<string | undefined>) => {
      const key = action.payload || "global"
      state.loader[key] = true
    },
    hideLoader: (state, action: PayloadAction<string | undefined>) => {
      const key = action.payload || "global"
      state.loader[key] = false
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload
    },
  },
})

export const { openModal, closeModal, showLoader, hideLoader, toggleSidebar, setSidebarOpen } = uiSlice.actions
export default uiSlice.reducer

import type { AxiosError, InternalAxiosRequestConfig, AxiosResponse } from "axios"
import axiosInstance from "./axios-config"
import { store } from "../redux/store"
import { logout } from "../redux/slices/auth-slice"

// Request interceptor
axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const state = store.getState()
    const { user, currentCompanyId } = state.auth

    // Add auth token if user is logged in
    if (user) {
      // Get Supabase session token
      const { createClient } = await import("@/lib/supabase/client")
      const supabase = createClient()
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (session?.access_token) {
        config.headers.Authorization = `Bearer ${session.access_token}`
      }
    }

    // Add company context
    if (currentCompanyId) {
      config.headers["X-Company-Id"] = currentCompanyId
    }

    // Add request timestamp for debugging
    config.headers["X-Request-Time"] = new Date().toISOString()

    console.log("[v0] API Request:", config.method?.toUpperCase(), config.url)

    return config
  },
  (error: AxiosError) => {
    console.error("[v0] Request Error:", error)
    return Promise.reject(error)
  },
)

// Response interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log("[v0] API Response:", response.status, response.config.url)
    return response
  },
  async (error: AxiosError) => {
    const { handleError } = await import("./error-handler")

    // Handle 401 Unauthorized - logout user
    if (error.response?.status === 401) {
      console.error("[v0] Unauthorized - logging out user")
      store.dispatch(logout())
      // Redirect to login
      if (typeof window !== "undefined") {
        window.location.href = "/auth/login"
      }
    }

    // Handle errors and show snackbar
    handleError(error)

    return Promise.reject(error)
  },
)

export default axiosInstance

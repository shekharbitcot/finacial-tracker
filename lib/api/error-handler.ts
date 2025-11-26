import type { AxiosError } from "axios"
import { enqueueSnackbar } from "notistack"

interface ErrorResponse {
  message?: string
  error?: string
  errors?: Record<string, string[]>
}

export function handleError(error: AxiosError<ErrorResponse>) {
  console.error("[v0] Error Handler:", error)

  let message = "An unexpected error occurred"

  if (error.response) {
    const { status, data } = error.response

    switch (status) {
      case 400:
        message = data.message || "Invalid request"
        break
      case 401:
        message = "You must be logged in to perform this action"
        break
      case 403:
        message = "You do not have permission to perform this action"
        break
      case 404:
        message = "The requested resource was not found"
        break
      case 422:
        // Validation errors
        if (data.errors) {
          const validationErrors = Object.values(data.errors).flat()
          message = validationErrors.join(", ")
        } else {
          message = data.message || "Validation failed"
        }
        break
      case 500:
        message = "Server error. Please try again later."
        break
      default:
        message = data.message || data.error || "An error occurred"
    }
  } else if (error.request) {
    message = "Network error. Please check your connection."
  }

  // Show snackbar notification
  enqueueSnackbar(message, { variant: "error" })

  return message
}

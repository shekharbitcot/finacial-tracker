"use client"

import type React from "react"

import { SnackbarProvider as NotistackProvider } from "notistack"

export function SnackbarProvider({ children }: { children: React.ReactNode }) {
  return (
    <NotistackProvider
      maxSnack={3}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      autoHideDuration={5000}
    >
      {children}
    </NotistackProvider>
  )
}

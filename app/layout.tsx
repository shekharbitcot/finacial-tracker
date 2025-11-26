import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { ReduxProvider } from "@/components/providers/redux-provider"
import { SnackbarProvider } from "@/components/providers/snackbar-provider"

const geistSans = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Financial Record Tracker",
  description: "Manage your business finances with ease",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.className} antialiased`}>
        <ReduxProvider>
          <SnackbarProvider>{children}</SnackbarProvider>
        </ReduxProvider>
      </body>
    </html>
  )
}

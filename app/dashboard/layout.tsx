import type React from "react"
import { requireAuth } from "@/lib/utils/route-guard"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  await requireAuth()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto p-6">{children}</div>
    </div>
  )
}

"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { setUser } from "@/lib/redux/slices/auth-slice"
import { setCompanies } from "@/lib/redux/slices/company-slice"
import { fetchCustomers } from "@/lib/redux/slices/customer-slice"
import { FullPageLoader } from "@/components/common/loader/full-page-loader"
import { CompanySwitcher } from "@/components/company/company-switcher"
import { CreateCompanyModal } from "@/components/company/create-company-modal"
import { InviteUserModal } from "@/components/company/invite-user-modal"
import { apiClient } from "@/lib/api/axios-config"
import { Button } from "@/components/ui/button"
import { LogOut, Settings } from "lucide-react"
import Link from "next/link"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { user, isAuthenticated, isLoading } = useAppSelector((state) => state.auth)
  const { currentCompany } = useAppSelector((state) => state.company)

  useEffect(() => {
    checkAuth()
    dispatch(fetchCustomers() as any)
  }, [])

  const checkAuth = async () => {
    try {
      const response = await apiClient.get("/api/auth/user")
      dispatch(setUser(response.data))

      // Fetch companies
      const companiesRes = await apiClient.get("/api/companies")
      dispatch(setCompanies(companiesRes.data))
    } catch (error) {
      router.push("/login")
    }
  }

  const handleLogout = async () => {
    try {
      await apiClient.post("/api/auth/logout")
      router.push("/login")
    } catch (error) {
      router.push("/login")
    }
  }

  if (isLoading) {
    return <FullPageLoader message="Loading..." />
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            <Link href="/dashboard" className="mr-6 flex items-center space-x-2">
              <span className="font-bold">FinTrack</span>
            </Link>
          </div>

          <nav className="flex items-center space-x-1 text-sm">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/transactions">Transactions</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/invoices">Invoices</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/customers">Customers</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/inventory">Inventory</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/projects">Projects</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/reports">Reports</Link>
            </Button>
          </nav>

          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <div className="w-full flex-1 md:w-auto md:flex-none">
              <CompanySwitcher />
            </div>

            <nav className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/settings/company">
                  <Settings className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="container py-6">{children}</main>

      <CreateCompanyModal />
      <InviteUserModal />
    </div>
  )
}

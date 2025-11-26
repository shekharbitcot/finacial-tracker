"use client"

import { useAppSelector } from "../redux/hooks"

export function useAuth() {
  const { user, isAuthenticated, isLoading, currentCompanyId, companies } = useAppSelector((state) => state.auth)

  const currentCompany = companies.find((c) => c.id === currentCompanyId)

  return {
    user,
    isAuthenticated,
    isLoading,
    currentCompany,
    currentCompanyId,
    companies,
  }
}

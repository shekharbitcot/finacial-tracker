"use client"

import type { Transaction } from "@/lib/redux/slices/transaction-slice"

export function exportToCSV(transactions: Transaction[], filename = "transactions.csv") {
  const headers = ["Date", "Type", "Amount", "Vendor", "Category", "Notes", "Reconciled"]

  const rows = transactions.map((t) => [
    new Date(t.date).toLocaleDateString(),
    t.type,
    t.amount,
    t.vendor || "",
    t.category_id || "",
    t.notes || "",
    t.reconciled ? "Yes" : "No",
  ])

  const csvContent = [headers.join(","), ...rows.map((row) => row.map((cell) => `"${cell}"`).join(","))].join("\n")

  const blob = new Blob([csvContent], { type: "text/csv" })
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  window.URL.revokeObjectURL(url)
}

export function calculateTransactionSummary(transactions?: Transaction[] | null) {
  if (!transactions || !Array.isArray(transactions)) {
    return {
      totalIncome: 0,
      totalExpense: 0,
      netIncome: 0,
    }
  }

  const income = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)

  const expenses = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0)

  return {
    totalIncome: income,
    totalExpense: expenses,
    netIncome: income - expenses,
  }
}

export function getMonthlyBreakdown(transactions?: Transaction[] | null) {
  if (!transactions || !Array.isArray(transactions)) {
    return []
  }

  const breakdown: Record<string, { income: number; expense: number }> = {}

  transactions.forEach((t) => {
    const date = new Date(t.date)
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`

    if (!breakdown[monthKey]) {
      breakdown[monthKey] = { income: 0, expense: 0 }
    }

    if (t.type === "income") {
      breakdown[monthKey].income += t.amount
    } else {
      breakdown[monthKey].expense += t.amount
    }
  })

  return Object.entries(breakdown)
    .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
    .map(([month, data]) => ({
      month,
      income: data.income,
      expense: data.expense,
      net: data.income - data.expense,
    }))
}

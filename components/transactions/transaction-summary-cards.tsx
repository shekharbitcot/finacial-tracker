"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Transaction } from "@/lib/redux/slices/transaction-slice"
import { calculateTransactionSummary } from "@/lib/utils/export-utils"
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react"

interface TransactionSummaryCardsProps {
  transactions?: Transaction[] | null
}

export function TransactionSummaryCards({ transactions }: TransactionSummaryCardsProps) {
  const { totalIncome, totalExpense, netIncome } = calculateTransactionSummary(transactions || [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Income</CardTitle>
          <TrendingUp className="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">${totalIncome.toFixed(2)}</div>
          <CardDescription>All incoming transactions</CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expense</CardTitle>
          <TrendingDown className="h-4 w-4 text-red-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-red-600">${totalExpense.toFixed(2)}</div>
          <CardDescription>All outgoing transactions</CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Net Income</CardTitle>
          <DollarSign className="h-4 w-4 text-blue-600" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${netIncome >= 0 ? "text-green-600" : "text-red-600"}`}>
            ${netIncome.toFixed(2)}
          </div>
          <CardDescription>Income minus expenses</CardDescription>
        </CardContent>
      </Card>
    </div>
  )
}

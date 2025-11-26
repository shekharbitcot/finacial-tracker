"use client"

import { useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { fetchProfitLossReport, setDateRange } from "@/lib/redux/slices/report-slice"
import { PageHeader } from "@/components/common/page-header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function ReportsPage() {
  const dispatch = useAppDispatch()
  const { profitLoss, dateRange } = useAppSelector((state) => state.reports)
  const [localDateRange, setLocalDateRange] = useState(dateRange)

  useEffect(() => {
    dispatch(fetchProfitLossReport({ startDate: dateRange.startDate, endDate: dateRange.endDate }) as any)
  }, [dispatch, dateRange])

  const handleLoadReport = () => {
    dispatch(setDateRange(localDateRange))
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Financial Reports" description="View your financial statements and analysis" />

      <div className="space-y-4">
        <Card className="p-4">
          <div className="flex gap-4">
            <div>
              <label className="text-sm font-medium">Start Date</label>
              <Input
                type="date"
                value={localDateRange.startDate}
                onChange={(e) => setLocalDateRange({ ...localDateRange, startDate: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium">End Date</label>
              <Input
                type="date"
                value={localDateRange.endDate}
                onChange={(e) => setLocalDateRange({ ...localDateRange, endDate: e.target.value })}
              />
            </div>
            <div className="flex items-end">
              <Button onClick={handleLoadReport}>Load Report</Button>
            </div>
          </div>
        </Card>

        {profitLoss && (
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4">Profit & Loss Statement</h2>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">Total Income</p>
                <p className="text-2xl font-bold text-green-600">${profitLoss.totalIncome.toFixed(2)}</p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg">
                <p className="text-sm text-gray-600">Total Expenses</p>
                <p className="text-2xl font-bold text-red-600">${profitLoss.totalExpenses.toFixed(2)}</p>
              </div>
              <div className={`p-4 rounded-lg ${profitLoss.netProfit >= 0 ? "bg-blue-50" : "bg-red-50"}`}>
                <p className="text-sm text-gray-600">Net Profit</p>
                <p className={`text-2xl font-bold ${profitLoss.netProfit >= 0 ? "text-blue-600" : "text-red-600"}`}>
                  ${profitLoss.netProfit.toFixed(2)}
                </p>
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-3">By Category</h3>
            <div className="space-y-2">
              {Object.entries(profitLoss.byCategory).map(([category, amounts]: any) => (
                <div key={category} className="flex justify-between p-2 border rounded">
                  <span>{category}</span>
                  <div className="text-right">
                    {amounts.income > 0 && <p className="text-green-600">+${amounts.income.toFixed(2)}</p>}
                    {amounts.expense > 0 && <p className="text-red-600">-${amounts.expense.toFixed(2)}</p>}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}

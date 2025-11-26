"use client"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ConfirmModal } from "@/components/common/modal/confirm-modal"
import { useState } from "react"
import { Download, Trash2, CheckCircle2 } from "lucide-react"
import { exportToCSV } from "@/lib/utils/export-utils"
import type { Transaction } from "@/lib/redux/slices/transaction-slice"

interface BulkActionToolbarProps {
  selectedCount: number
  selectedTransactions: Transaction[]
  onBulkDelete: () => void
  onBulkReconcile: (reconciled: boolean) => void
  loading?: boolean
}

export function BulkActionToolbar({
  selectedCount,
  selectedTransactions,
  onBulkDelete,
  onBulkReconcile,
  loading,
}: BulkActionToolbarProps) {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)

  if (selectedCount === 0) return null

  const handleExport = () => {
    exportToCSV(selectedTransactions, `transactions-export-${new Date().toISOString().split("T")[0]}.csv`)
  }

  return (
    <>
      <div className="flex items-center gap-3 p-3 bg-muted rounded-lg border">
        <span className="text-sm font-medium">{selectedCount} selected</span>

        <Button variant="outline" size="sm" onClick={() => onBulkReconcile(true)} disabled={loading}>
          <CheckCircle2 className="mr-2 h-4 w-4" />
          Mark Reconciled
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" disabled={loading}>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={handleExport}>Export as CSV</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="destructive" size="sm" onClick={() => setDeleteModalOpen(true)} disabled={loading}>
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </Button>
      </div>

      <ConfirmModal
        open={deleteModalOpen}
        title="Delete Transactions"
        message={`Are you sure you want to delete ${selectedCount} selected transaction(s)? This action cannot be undone.`}
        onConfirm={onBulkDelete}
        onCancel={() => setDeleteModalOpen(false)}
        variant="danger"
      />
    </>
  )
}

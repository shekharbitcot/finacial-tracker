"use client"

import { useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import {
  fetchTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  setCurrentTransaction,
  setFilters,
  clearFilters,
  setSelectedTransactions,
  toggleTransactionSelection,
  selectAllTransactions,
  clearSelection,
  bulkDeleteTransactions,
  reconcileTransactions,
  type Transaction,
  type TransactionFormData,
  type TransactionFilters,
} from "@/lib/redux/slices/transaction-slice"
import { fetchCategories } from "@/lib/redux/slices/category-slice"
import { fetchTags } from "@/lib/redux/slices/tag-slice"
import { PageHeader } from "@/components/common/layout/page-header"
import { DataTable, type Column, type Action } from "@/components/common/table/data-table"
import { TransactionFormModal } from "@/components/transactions/transaction-form-modal"
import { TransactionFilterPanel } from "@/components/transactions/transaction-filter-panel"
import { ConfirmModal } from "@/components/common/modal/confirm-modal"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import { Badge } from "@/components/ui/badge"
import { BulkActionToolbar } from "@/components/transactions/bulk-action-toolbar"
import { TransactionSummaryCards } from "@/components/transactions/transaction-summary-cards"
import { MonthlyBreakdownChart } from "@/components/transactions/monthly-breakdown-chart"

export default function TransactionsPage() {
  const dispatch = useAppDispatch()
  const { showSuccess, showError } = useSnackbar()
  const { transactions, loading, currentTransaction, filters, selectedTransactionIds, bulkOperationLoading } =
    useAppSelector((state) => state.transactions)
  const { currentCompany } = useAppSelector((state) => state.company)
  const { categories } = useAppSelector((state) => state.categories)
  const { tags } = useAppSelector((state) => state.tags)

  const [isFormModalOpen, setIsFormModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [transactionToDelete, setTransactionToDelete] = useState<string | null>(null)

  useEffect(() => {
    if (currentCompany) {
      dispatch(fetchTransactions({ companyId: currentCompany.id, filters }))
      dispatch(fetchCategories(currentCompany.id))
      dispatch(fetchTags(currentCompany.id))
    }
  }, [dispatch, currentCompany, filters])

  const handleApplyFilters = (newFilters: TransactionFilters) => {
    dispatch(setFilters(newFilters))
  }

  const handleClearFilters = () => {
    dispatch(clearFilters())
  }

  const handleAddTransaction = () => {
    dispatch(setCurrentTransaction(null))
    setIsFormModalOpen(true)
  }

  const handleEditTransaction = (transaction: Transaction) => {
    dispatch(setCurrentTransaction(transaction))
    setIsFormModalOpen(true)
  }

  const handleDeleteClick = (transaction: Transaction) => {
    setTransactionToDelete(transaction.id)
    setIsDeleteModalOpen(true)
  }

  const handleSubmitForm = async (data: TransactionFormData) => {
    if (!currentCompany) return

    try {
      if (currentTransaction) {
        await dispatch(updateTransaction({ id: currentTransaction.id, data })).unwrap()
        showSuccess("Transaction updated successfully")
      } else {
        await dispatch(createTransaction({ companyId: currentCompany.id, data })).unwrap()
        showSuccess("Transaction created successfully")
      }
      setIsFormModalOpen(false)
    } catch (error) {
      showError("Failed to save transaction")
    }
  }

  const handleConfirmDelete = async () => {
    if (!transactionToDelete) return

    try {
      await dispatch(deleteTransaction(transactionToDelete)).unwrap()
      showSuccess("Transaction deleted successfully")
      setIsDeleteModalOpen(false)
      setTransactionToDelete(null)
    } catch (error) {
      showError("Failed to delete transaction")
    }
  }

  const handleBulkDelete = async () => {
    try {
      await dispatch(bulkDeleteTransactions(selectedTransactionIds)).unwrap()
      showSuccess("Transactions deleted successfully")
    } catch (error) {
      showError("Failed to delete transactions")
    }
  }

  const handleBulkReconcile = async (reconciled: boolean) => {
    try {
      await dispatch(reconcileTransactions({ ids: selectedTransactionIds, reconciled })).unwrap()
      showSuccess(`Transactions marked as ${reconciled ? "reconciled" : "unreconciled"}`)
    } catch (error) {
      showError("Failed to update transactions")
    }
  }

  const handleSelectAllRows = (checked: boolean) => {
    if (checked) {
      dispatch(selectAllTransactions())
    } else {
      dispatch(clearSelection())
    }
  }

  const handleSelectRow = (id: string, checked: boolean) => {
    if (checked) {
      dispatch(toggleTransactionSelection(id))
    } else {
      dispatch(toggleTransactionSelection(id))
    }
  }

  const getCategoryName = (categoryId?: string) => {
    if (!categoryId) return null
    const category = categories.find((c) => c.id === categoryId)
    return category?.name
  }

  const getTagNames = (tagIds?: string[]) => {
    if (!tagIds || tagIds.length === 0) return []
    return tags.filter((t) => tagIds.includes(t.id)).map((t) => t.name)
  }

  const columns: Column<Transaction>[] = [
    {
      key: "date",
      label: "Date",
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString(),
    },
    {
      key: "type",
      label: "Type",
      render: (value) => (
        <Badge variant={value === "income" ? "default" : "secondary"}>
          {value === "income" ? "Income" : "Expense"}
        </Badge>
      ),
    },
    {
      key: "amount",
      label: "Amount",
      align: "right",
      sortable: true,
      render: (value, row) => (
        <span className={row.type === "income" ? "text-green-600" : "text-red-600"}>
          {row.type === "income" ? "+" : "-"}${value.toFixed(2)}
        </span>
      ),
    },
    {
      key: "category_id",
      label: "Category",
      render: (value) => {
        const categoryName = getCategoryName(value)
        return categoryName ? (
          <Badge variant="outline">{categoryName}</Badge>
        ) : (
          <span className="text-muted-foreground">-</span>
        )
      },
    },
    {
      key: "vendor",
      label: "Vendor/Source",
      render: (value) => value || "-",
    },
    {
      key: "tags",
      label: "Tags",
      render: (value) => {
        const tagNames = getTagNames(value)
        return tagNames.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {tagNames.map((name) => (
              <Badge key={name} variant="secondary" className="text-xs">
                {name}
              </Badge>
            ))}
          </div>
        ) : (
          <span className="text-muted-foreground">-</span>
        )
      },
    },
    {
      key: "receipt_url",
      label: "Receipt",
      render: (value) => (value ? <Badge variant="outline">📎</Badge> : null),
    },
  ]

  const actions = (row: Transaction): Action<Transaction>[] => [
    {
      label: "Edit",
      onClick: handleEditTransaction,
    },
    {
      label: "Delete",
      onClick: handleDeleteClick,
      variant: "destructive",
    },
  ]

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="Transactions"
        description="Manage your income and expenses"
        action={
          <Button onClick={handleAddTransaction}>
            <Plus className="mr-2 h-4 w-4" />
            Add Transaction
          </Button>
        }
      />

      <TransactionSummaryCards transactions={transactions} />

      <MonthlyBreakdownChart transactions={transactions} />

      <TransactionFilterPanel
        filters={filters}
        categories={categories}
        tags={tags}
        onApplyFilters={handleApplyFilters}
        onClearFilters={handleClearFilters}
      />

      {selectedTransactionIds.length > 0 && (
        <BulkActionToolbar
          selectedCount={selectedTransactionIds.length}
          selectedTransactions={transactions.filter((t) => selectedTransactionIds.includes(t.id))}
          onBulkDelete={handleBulkDelete}
          onBulkReconcile={handleBulkReconcile}
          loading={bulkOperationLoading}
        />
      )}

      <DataTable
        columns={columns}
        data={transactions}
        loading={loading}
        actions={actions}
        emptyMessage="No transactions yet. Add your first transaction to get started."
        stickyHeader
        selectable
        selectedRows={selectedTransactionIds}
        onSelectionChange={(ids) => dispatch(setSelectedTransactions(ids))}
      />

      <TransactionFormModal
        open={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleSubmitForm}
        transaction={currentTransaction}
        categories={categories}
        tags={tags}
        loading={loading}
      />

      <ConfirmModal
        open={isDeleteModalOpen}
        title="Delete Transaction"
        message="Are you sure you want to delete this transaction? This action cannot be undone."
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setIsDeleteModalOpen(false)
          setTransactionToDelete(null)
        }}
        variant="danger"
      />
    </div>
  )
}

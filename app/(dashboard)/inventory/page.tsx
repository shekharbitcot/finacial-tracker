"use client"

import { useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { fetchInventoryItems, deleteInventoryItem } from "@/lib/redux/slices/inventory-slice"
import { PageHeader } from "@/components/common/layout/page-header"
import { DataTable } from "@/components/common/table/data-table"
import { Pagination } from "@/components/common/pagination/pagination"
import { ConfirmModal } from "@/components/common/modal/confirm-modal"
import { InventoryFormModal } from "@/components/inventory/inventory-form-modal"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useSnackbar } from "@/lib/hooks/use-snackbar"

export default function InventoryPage() {
  const dispatch = useAppDispatch()
  const { showSuccess, showError } = useSnackbar()
  const { items, loading, pagination } = useAppSelector((state) => state.inventory)
  const [formOpen, setFormOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: string | null }>({
    open: false,
    id: null,
  })

  useEffect(() => {
    dispatch(fetchInventoryItems({ page: pagination.page, pageSize: pagination.pageSize }) as any)
  }, [dispatch, pagination.page, pagination.pageSize])

  const handleEdit = (item: any) => {
    setEditingItem(item)
    setFormOpen(true)
  }

  const handleDeleteClick = (id: string) => {
    setDeleteConfirm({ open: true, id })
  }

  const handleConfirmDelete = async () => {
    if (deleteConfirm.id) {
      try {
        await dispatch(deleteInventoryItem(deleteConfirm.id) as any)
        showSuccess("Item deleted successfully")
        setDeleteConfirm({ open: false, id: null })
      } catch {
        showError("Failed to delete item")
      }
    }
  }

  const handleCloseForm = () => {
    setFormOpen(false)
    setEditingItem(null)
  }

  const columns = [
    { key: "sku", label: "SKU", sortable: true, width: "120px" },
    { key: "name", label: "Item Name", sortable: true },
    { key: "cost", label: "Cost", render: (val: number) => `$${val.toFixed(2)}` },
    {
      key: "stock_quantity",
      label: "Stock",
      render: (val: number, row: any) => (
        <span className={val <= row.low_stock_threshold ? "text-destructive font-semibold" : ""}>{val}</span>
      ),
    },
    { key: "low_stock_threshold", label: "Low Stock Alert" },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inventory Management"
        description="Manage your products and stock levels"
        actions={
          <Button onClick={() => setFormOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Item
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={items}
        loading={loading}
        actions={(row) => [
          {
            label: "Edit",
            onClick: () => handleEdit(row),
          },
          {
            label: "Delete",
            onClick: () => handleDeleteClick(row.id),
            variant: "destructive",
          },
        ]}
      />

      {pagination && pagination.total > pagination.pageSize && (
        <Pagination
          currentPage={pagination.page}
          totalPages={Math.ceil(pagination.total / pagination.pageSize)}
          onPageChange={(page) => {
            dispatch(fetchInventoryItems({ page, pageSize: pagination.pageSize }) as any)
          }}
        />
      )}

      <InventoryFormModal open={formOpen} onClose={handleCloseForm} item={editingItem} />

      <ConfirmModal
        open={deleteConfirm.open}
        title="Delete Item"
        message="Are you sure you want to delete this inventory item?"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirm({ open: false, id: null })}
        variant="danger"
      />
    </div>
  )
}

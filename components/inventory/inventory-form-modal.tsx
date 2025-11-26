"use client"

import type React from "react"

import { useState } from "react"
import { useAppDispatch } from "@/lib/redux/hooks"
import { createInventoryItem, updateInventoryItem } from "@/lib/redux/slices/inventory-slice"
import { BaseModal } from "@/components/common/modal/base-modal"
import { FormInput } from "@/components/common/form/form-input"
import { Button } from "@/components/ui/button"
import { useSnackbar } from "@/lib/hooks/use-snackbar"

interface InventoryFormModalProps {
  open: boolean
  onClose: () => void
  item?: any
}

export function InventoryFormModal({ open, onClose, item }: InventoryFormModalProps) {
  const dispatch = useAppDispatch()
  const { showSuccess, showError } = useSnackbar()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    sku: item?.sku || "",
    name: item?.name || "",
    description: item?.description || "",
    cost: item?.cost || 0,
    stock_quantity: item?.stock_quantity || 0,
    low_stock_threshold: item?.low_stock_threshold || 10,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name.includes("quantity") || name.includes("cost") ? Number.parseFloat(value) : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (item?.id) {
        await dispatch(updateInventoryItem({ id: item.id, data: formData }) as any)
        showSuccess("Item updated successfully")
      } else {
        await dispatch(createInventoryItem(formData) as any)
        showSuccess("Item created successfully")
      }
      onClose()
      setFormData({
        sku: "",
        name: "",
        description: "",
        cost: 0,
        stock_quantity: 0,
        low_stock_threshold: 10,
      })
    } catch (error) {
      showError("Failed to save item")
    } finally {
      setLoading(false)
    }
  }

  return (
    <BaseModal open={open} onClose={onClose} title={item ? "Edit Item" : "Add Item"} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          label="SKU"
          name="sku"
          value={formData.sku}
          onChange={handleChange}
          required
          placeholder="e.g., SKU-001"
        />
        <FormInput
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Item name"
        />
        <FormInput
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Item description"
        />
        <FormInput
          label="Cost"
          name="cost"
          type="number"
          step="0.01"
          value={formData.cost}
          onChange={handleChange}
          required
        />
        <FormInput
          label="Stock Quantity"
          name="stock_quantity"
          type="number"
          value={formData.stock_quantity}
          onChange={handleChange}
          required
        />
        <FormInput
          label="Low Stock Threshold"
          name="low_stock_threshold"
          type="number"
          value={formData.low_stock_threshold}
          onChange={handleChange}
          required
        />

        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </Button>
        </div>
      </form>
    </BaseModal>
  )
}

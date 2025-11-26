"use client"

import type React from "react"

import { useState } from "react"
import { FormModal } from "@/components/common/modal/form-modal"
import { FormInput } from "@/components/common/form/form-input"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { createCustomer, updateCustomer } from "@/lib/redux/slices/customer-slice"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import type { Customer } from "@/lib/redux/slices/customer-slice"

interface CustomerFormModalProps {
  open: boolean
  onClose: () => void
  customer?: Customer | null
}

export function CustomerFormModal({ open, onClose, customer }: CustomerFormModalProps) {
  const dispatch = useAppDispatch()
  const { showSuccess, showError } = useSnackbar()
  const { currentCompany } = useAppSelector((state) => state.company)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState(
    customer || {
      name: "",
      email: "",
      phone: "",
      address: "",
      notes: "",
    },
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async () => {
    if (!formData.name || !formData.email) {
      showError("Name and email are required")
      return
    }

    setLoading(true)
    try {
      if (customer) {
        await dispatch(
          updateCustomer({
            id: customer.id,
            data: formData,
          }),
        ).unwrap()
        showSuccess("Customer updated successfully")
      } else {
        await dispatch(
          createCustomer({
            ...formData,
            company_id: currentCompany?.id,
          } as any),
        ).unwrap()
        showSuccess("Customer created successfully")
      }
      onClose()
      setFormData({ name: "", email: "", phone: "", address: "", notes: "" })
    } catch (error) {
      showError("Failed to save customer")
    } finally {
      setLoading(false)
    }
  }

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title={customer ? "Edit Customer" : "Create New Customer"}
      onSubmit={handleSubmit}
      loading={loading}
    >
      <div className="space-y-4">
        <FormInput
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Customer name"
        />
        <FormInput
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="customer@example.com"
        />
        <FormInput
          label="Phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="(123) 456-7890"
        />
        <FormInput
          label="Address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Street address"
        />
        <div>
          <label className="block text-sm font-medium mb-2">Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Additional notes"
            className="w-full border rounded px-3 py-2 text-sm"
            rows={3}
          />
        </div>
      </div>
    </FormModal>
  )
}

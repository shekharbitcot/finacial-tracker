"use client"

import { useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { fetchCustomers, deleteCustomer } from "@/lib/redux/slices/customer-slice"
import { PageHeader } from "@/components/common/layout/page-header"
import { DataTable } from "@/components/common/table/data-table"
import { CustomerFormModal } from "@/components/customers/customer-form-modal"
import { Edit2, Trash2 } from "lucide-react"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import type { Customer } from "@/lib/redux/slices/customer-slice"

export default function CustomersPage() {
  const dispatch = useAppDispatch()
  const { showSuccess, showError } = useSnackbar()
  const { items: customers, loading } = useAppSelector((state) => state.customers)
  const [formModalOpen, setFormModalOpen] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)

  useEffect(() => {
    dispatch(fetchCustomers())
  }, [dispatch])

  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer)
    setFormModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this customer?")) return

    try {
      await dispatch(deleteCustomer(id)).unwrap()
      showSuccess("Customer deleted successfully")
    } catch (error) {
      showError("Failed to delete customer")
    }
  }

  const columns = [
    { key: "name", label: "Name", sortable: true },
    { key: "email", label: "Email", sortable: true },
    { key: "phone", label: "Phone" },
    {
      key: "address",
      label: "Address",
      render: (value: string) => value || "-",
    },
  ]

  const actions = (customer: Customer) => [
    {
      label: "Edit",
      icon: Edit2,
      onClick: () => handleEdit(customer),
    },
    {
      label: "Delete",
      icon: Trash2,
      onClick: () => handleDelete(customer.id),
      variant: "destructive" as const,
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        description="Manage your customer contacts"
        action={{
          label: "Add Customer",
          onClick: () => {
            setSelectedCustomer(null)
            setFormModalOpen(true)
          },
        }}
      />

      <DataTable columns={columns} data={customers} loading={loading} actions={actions} />

      <CustomerFormModal
        open={formModalOpen}
        onClose={() => {
          setFormModalOpen(false)
          setSelectedCustomer(null)
        }}
        customer={selectedCustomer}
      />
    </div>
  )
}

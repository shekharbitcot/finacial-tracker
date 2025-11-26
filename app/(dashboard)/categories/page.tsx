"use client"

import { useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  type Category,
  type CategoryFormData,
} from "@/lib/redux/slices/category-slice"
import { PageHeader } from "@/components/common/layout/page-header"
import { DataTable, type Column, type Action } from "@/components/common/table/data-table"
import { FormModal } from "@/components/common/modal/form-modal"
import { ConfirmModal } from "@/components/common/modal/confirm-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import { Badge } from "@/components/ui/badge"

export default function CategoriesPage() {
  const dispatch = useAppDispatch()
  const { showSuccess, showError } = useSnackbar()
  const { categories, loading } = useAppSelector((state) => state.categories)
  const { currentCompany } = useAppSelector((state) => state.company)

  const [isFormModalOpen, setIsFormModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null)
  const [categoryToDelete, setCategoryToDelete] = useState<string | null>(null)

  const [formData, setFormData] = useState<CategoryFormData>({
    name: "",
    type: "both",
    color: "#6B7280",
  })

  useEffect(() => {
    if (currentCompany) {
      dispatch(fetchCategories(currentCompany.id))
    }
  }, [dispatch, currentCompany])

  const handleAdd = () => {
    setCurrentCategory(null)
    setFormData({ name: "", type: "both", color: "#6B7280" })
    setIsFormModalOpen(true)
  }

  const handleEdit = (category: Category) => {
    setCurrentCategory(category)
    setFormData({
      name: category.name,
      type: category.type,
      color: category.color,
    })
    setIsFormModalOpen(true)
  }

  const handleDeleteClick = (category: Category) => {
    setCategoryToDelete(category.id)
    setIsDeleteModalOpen(true)
  }

  const handleSubmit = async () => {
    if (!currentCompany) return

    try {
      if (currentCategory) {
        await dispatch(updateCategory({ id: currentCategory.id, data: formData })).unwrap()
        showSuccess("Category updated successfully")
      } else {
        await dispatch(createCategory({ companyId: currentCompany.id, data: formData })).unwrap()
        showSuccess("Category created successfully")
      }
      setIsFormModalOpen(false)
    } catch (error) {
      showError("Failed to save category")
    }
  }

  const handleConfirmDelete = async () => {
    if (!categoryToDelete) return

    try {
      await dispatch(deleteCategory(categoryToDelete)).unwrap()
      showSuccess("Category deleted successfully")
      setIsDeleteModalOpen(false)
      setCategoryToDelete(null)
    } catch (error) {
      showError("Failed to delete category")
    }
  }

  const columns: Column<Category>[] = [
    {
      key: "name",
      label: "Name",
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: row.color }} />
          {value}
        </div>
      ),
    },
    {
      key: "type",
      label: "Type",
      render: (value) => {
        const labels = {
          income: "Income",
          expense: "Expense",
          both: "Both",
        }
        return <Badge variant="outline">{labels[value as keyof typeof labels]}</Badge>
      },
    },
    {
      key: "created_at",
      label: "Created",
      render: (value) => new Date(value).toLocaleDateString(),
    },
  ]

  const actions = (row: Category): Action<Category>[] => [
    {
      label: "Edit",
      onClick: handleEdit,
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
        title="Categories"
        description="Organize your transactions with categories"
        action={
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Add Category
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={categories}
        loading={loading}
        actions={actions}
        emptyMessage="No categories yet. Add your first category to organize transactions."
        stickyHeader
      />

      <FormModal
        open={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={currentCategory ? "Edit Category" : "Add Category"}
        onSubmit={handleSubmit}
        loading={loading}
        size="md"
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">
              Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Office Supplies"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">
              Type <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.type}
              onValueChange={(value: "income" | "expense" | "both") => setFormData({ ...formData, type: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="both">Both Income & Expense</SelectItem>
                <SelectItem value="income">Income Only</SelectItem>
                <SelectItem value="expense">Expense Only</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="color">Color</Label>
            <div className="flex items-center gap-2">
              <Input
                id="color"
                type="color"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="w-20 h-10"
              />
              <span className="text-sm text-muted-foreground">{formData.color}</span>
            </div>
          </div>
        </div>
      </FormModal>

      <ConfirmModal
        open={isDeleteModalOpen}
        title="Delete Category"
        message="Are you sure you want to delete this category? Transactions with this category will not be deleted."
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setIsDeleteModalOpen(false)
          setCategoryToDelete(null)
        }}
        variant="danger"
      />
    </div>
  )
}

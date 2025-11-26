"use client"

import { useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { fetchTags, createTag, deleteTag, type Tag, type TagFormData } from "@/lib/redux/slices/tag-slice"
import { PageHeader } from "@/components/common/layout/page-header"
import { DataTable, type Column, type Action } from "@/components/common/table/data-table"
import { FormModal } from "@/components/common/modal/form-modal"
import { ConfirmModal } from "@/components/common/modal/confirm-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus } from "lucide-react"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import { Badge } from "@/components/ui/badge"

export default function TagsPage() {
  const dispatch = useAppDispatch()
  const { showSuccess, showError } = useSnackbar()
  const { tags, loading } = useAppSelector((state) => state.tags)
  const { currentCompany } = useAppSelector((state) => state.company)

  const [isFormModalOpen, setIsFormModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [tagToDelete, setTagToDelete] = useState<string | null>(null)

  const [formData, setFormData] = useState<TagFormData>({
    name: "",
    color: "#3B82F6",
  })

  useEffect(() => {
    if (currentCompany) {
      dispatch(fetchTags(currentCompany.id))
    }
  }, [dispatch, currentCompany])

  const handleAdd = () => {
    setFormData({ name: "", color: "#3B82F6" })
    setIsFormModalOpen(true)
  }

  const handleDeleteClick = (tag: Tag) => {
    setTagToDelete(tag.id)
    setIsDeleteModalOpen(true)
  }

  const handleSubmit = async () => {
    if (!currentCompany) return

    try {
      await dispatch(createTag({ companyId: currentCompany.id, data: formData })).unwrap()
      showSuccess("Tag created successfully")
      setIsFormModalOpen(false)
    } catch (error) {
      showError("Failed to create tag")
    }
  }

  const handleConfirmDelete = async () => {
    if (!tagToDelete) return

    try {
      await dispatch(deleteTag(tagToDelete)).unwrap()
      showSuccess("Tag deleted successfully")
      setIsDeleteModalOpen(false)
      setTagToDelete(null)
    } catch (error) {
      showError("Failed to delete tag")
    }
  }

  const columns: Column<Tag>[] = [
    {
      key: "name",
      label: "Name",
      render: (value, row) => <Badge style={{ backgroundColor: row.color, color: "#fff" }}>{value}</Badge>,
    },
    {
      key: "created_at",
      label: "Created",
      render: (value) => new Date(value).toLocaleDateString(),
    },
  ]

  const actions = (row: Tag): Action<Tag>[] => [
    {
      label: "Delete",
      onClick: handleDeleteClick,
      variant: "destructive",
    },
  ]

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="Tags"
        description="Label and organize your transactions with tags"
        action={
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Add Tag
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={tags}
        loading={loading}
        actions={actions}
        emptyMessage="No tags yet. Add tags to label and organize your transactions."
        stickyHeader
      />

      <FormModal
        open={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title="Add Tag"
        onSubmit={handleSubmit}
        loading={loading}
        size="sm"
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
              placeholder="e.g., Urgent, Client Work"
              required
            />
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
        title="Delete Tag"
        message="Are you sure you want to delete this tag? It will be removed from all transactions."
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setIsDeleteModalOpen(false)
          setTagToDelete(null)
        }}
        variant="danger"
      />
    </div>
  )
}

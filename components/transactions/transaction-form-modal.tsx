"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { FormModal } from "@/components/common/modal/form-modal"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Upload, X } from "lucide-react"
import type { Transaction, TransactionFormData } from "@/lib/redux/slices/transaction-slice"
import type { Category } from "@/lib/redux/slices/category-slice"
import type { Tag } from "@/lib/redux/slices/tag-slice"

interface TransactionFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: TransactionFormData) => Promise<void>
  transaction?: Transaction | null
  categories: Category[]
  tags: Tag[]
  loading?: boolean
}

export function TransactionFormModal({
  open,
  onClose,
  onSubmit,
  transaction,
  categories,
  tags,
  loading = false,
}: TransactionFormModalProps) {
  const [formData, setFormData] = useState<TransactionFormData>({
    type: "expense",
    amount: 0,
    date: new Date().toISOString().split("T")[0],
    vendor: "",
    notes: "",
    category_id: undefined,
    receipt_url: undefined,
    tags: [],
  })

  const [uploadingReceipt, setUploadingReceipt] = useState(false)

  useEffect(() => {
    if (transaction) {
      setFormData({
        type: transaction.type,
        amount: transaction.amount,
        date: transaction.date,
        vendor: transaction.vendor || "",
        notes: transaction.notes || "",
        category_id: transaction.category_id,
        receipt_url: transaction.receipt_url,
        tags: transaction.tags || [],
      })
    } else {
      setFormData({
        type: "expense",
        amount: 0,
        date: new Date().toISOString().split("T")[0],
        vendor: "",
        notes: "",
        category_id: undefined,
        receipt_url: undefined,
        tags: [],
      })
    }
  }, [transaction, open])

  const handleSubmit = async () => {
    await onSubmit(formData)
    onClose()
  }

  const handleReceiptUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingReceipt(true)
    try {
      // TODO: Implement actual file upload to Vercel Blob in v2.2
      // For now, just create a placeholder URL
      const placeholderUrl = `/placeholder-receipt-${Date.now()}.jpg`
      setFormData({ ...formData, receipt_url: placeholderUrl })
    } catch (error) {
      console.error("Failed to upload receipt:", error)
    } finally {
      setUploadingReceipt(false)
    }
  }

  const toggleTag = (tagId: string) => {
    const currentTags = formData.tags || []
    const newTags = currentTags.includes(tagId) ? currentTags.filter((id) => id !== tagId) : [...currentTags, tagId]

    setFormData({ ...formData, tags: newTags })
  }

  const filteredCategories = categories.filter((cat) => cat.type === formData.type || cat.type === "both")

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title={transaction ? "Edit Transaction" : "Add Transaction"}
      onSubmit={handleSubmit}
      loading={loading}
      size="lg"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="type">
              Type <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.type}
              onValueChange={(value: "income" | "expense") => setFormData({ ...formData, type: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">
              Amount <span className="text-destructive">*</span>
            </Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              min="0"
              value={formData.amount || ""}
              onChange={(e) => setFormData({ ...formData, amount: Number.parseFloat(e.target.value) || 0 })}
              placeholder="0.00"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="date">
              Date <span className="text-destructive">*</span>
            </Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select
              value={formData.category_id || "none"}
              onValueChange={(value) => setFormData({ ...formData, category_id: value === "none" ? undefined : value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No Category</SelectItem>
                {filteredCategories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="vendor">Vendor/Source</Label>
          <Input
            id="vendor"
            type="text"
            value={formData.vendor}
            onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
            placeholder="e.g., Office Supplies Co."
          />
        </div>

        <div className="space-y-2">
          <Label>Tags</Label>
          <div className="flex flex-wrap gap-2 p-3 border rounded-md min-h-[42px]">
            {tags.length === 0 ? (
              <p className="text-sm text-muted-foreground">No tags available</p>
            ) : (
              tags.map((tag) => (
                <Badge
                  key={tag.id}
                  variant={formData.tags?.includes(tag.id) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleTag(tag.id)}
                >
                  {tag.name}
                </Badge>
              ))
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="receipt">Receipt</Label>
          <div className="flex items-center gap-2">
            <Input
              id="receipt"
              type="file"
              accept="image/*"
              onChange={handleReceiptUpload}
              disabled={uploadingReceipt}
              className="hidden"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => document.getElementById("receipt")?.click()}
              disabled={uploadingReceipt}
            >
              <Upload className="h-4 w-4 mr-2" />
              {uploadingReceipt ? "Uploading..." : formData.receipt_url ? "Change Receipt" : "Upload Receipt"}
            </Button>
            {formData.receipt_url && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Receipt attached</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setFormData({ ...formData, receipt_url: undefined })}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Additional details about this transaction..."
            rows={3}
          />
        </div>
      </div>
    </FormModal>
  )
}

"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Filter, X } from "lucide-react"
import type { TransactionFilters } from "@/lib/redux/slices/transaction-slice"
import type { Category } from "@/lib/redux/slices/category-slice"
import type { Tag } from "@/lib/redux/slices/tag-slice"
import { Badge } from "@/components/ui/badge"

interface TransactionFilterPanelProps {
  filters: TransactionFilters
  categories: Category[]
  tags: Tag[]
  onApplyFilters: (filters: TransactionFilters) => void
  onClearFilters: () => void
}

export function TransactionFilterPanel({
  filters,
  categories,
  tags,
  onApplyFilters,
  onClearFilters,
}: TransactionFilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [localFilters, setLocalFilters] = useState<TransactionFilters>(filters)

  const handleApply = () => {
    onApplyFilters(localFilters)
    setIsExpanded(false)
  }

  const handleClear = () => {
    setLocalFilters({ type: "all" })
    onClearFilters()
    setIsExpanded(false)
  }

  const toggleTag = (tagId: string) => {
    const currentTags = localFilters.tags || []
    const newTags = currentTags.includes(tagId) ? currentTags.filter((id) => id !== tagId) : [...currentTags, tagId]

    setLocalFilters({ ...localFilters, tags: newTags })
  }

  const activeFilterCount = Object.entries(filters).filter(([key, value]) => {
    if (key === "type" && value === "all") return false
    if (Array.isArray(value)) return value.length > 0
    return value !== undefined && value !== null && value !== ""
  }).length

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={() => setIsExpanded(!isExpanded)} className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
          {activeFilterCount > 0 && (
            <Badge variant="secondary" className="ml-1">
              {activeFilterCount}
            </Badge>
          )}
        </Button>

        {activeFilterCount > 0 && (
          <Button variant="ghost" size="sm" onClick={handleClear}>
            <X className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      {isExpanded && (
        <Card className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Search</Label>
              <Input
                placeholder="Search vendor or notes..."
                value={localFilters.search || ""}
                onChange={(e) => setLocalFilters({ ...localFilters, search: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Type</Label>
              <Select
                value={localFilters.type || "all"}
                onValueChange={(value: "income" | "expense" | "all") =>
                  setLocalFilters({ ...localFilters, type: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="income">Income</SelectItem>
                  <SelectItem value="expense">Expense</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Category</Label>
              <Select
                value={localFilters.category_id || "all"}
                onValueChange={(value) =>
                  setLocalFilters({ ...localFilters, category_id: value === "all" ? undefined : value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Date From</Label>
              <Input
                type="date"
                value={localFilters.date_from || ""}
                onChange={(e) => setLocalFilters({ ...localFilters, date_from: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Date To</Label>
              <Input
                type="date"
                value={localFilters.date_to || ""}
                onChange={(e) => setLocalFilters({ ...localFilters, date_to: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Min Amount</Label>
              <Input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={localFilters.amount_min || ""}
                onChange={(e) =>
                  setLocalFilters({
                    ...localFilters,
                    amount_min: e.target.value ? Number.parseFloat(e.target.value) : undefined,
                  })
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Max Amount</Label>
              <Input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={localFilters.amount_max || ""}
                onChange={(e) =>
                  setLocalFilters({
                    ...localFilters,
                    amount_max: e.target.value ? Number.parseFloat(e.target.value) : undefined,
                  })
                }
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Tags</Label>
              <div className="flex flex-wrap gap-2">
                {tags.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No tags available</p>
                ) : (
                  tags.map((tag) => (
                    <Badge
                      key={tag.id}
                      variant={localFilters.tags?.includes(tag.id) ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => toggleTag(tag.id)}
                    >
                      {tag.name}
                    </Badge>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setIsExpanded(false)}>
              Cancel
            </Button>
            <Button onClick={handleApply}>Apply Filters</Button>
          </div>
        </Card>
      )}
    </div>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, ArrowUpDown } from "lucide-react"
import { SkeletonLoader } from "@/components/common/loader/skeleton-loader"
import { EmptyState } from "@/components/common/layout/empty-state"

export interface Column<T> {
  key: keyof T | string
  label: string
  sortable?: boolean
  render?: (value: any, row: T) => React.ReactNode
  align?: "left" | "center" | "right"
  width?: string
}

export interface Action<T> {
  label: string
  onClick: (row: T) => void
  variant?: "default" | "destructive"
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  loading?: boolean
  onRowClick?: (row: T) => void
  onSort?: (key: string, direction: "asc" | "desc") => void
  sortKey?: string
  sortDirection?: "asc" | "desc"
  selectable?: boolean
  selectedRows?: string[]
  onSelectionChange?: (ids: string[]) => void
  actions?: (row: T) => Action<T>[]
  emptyMessage?: string
  stickyHeader?: boolean
}

export function DataTable<T extends { id: string }>({
  columns,
  data,
  loading = false,
  onRowClick,
  onSort,
  sortKey,
  sortDirection,
  selectable = false,
  selectedRows = [],
  onSelectionChange,
  actions,
  emptyMessage = "No data available",
  stickyHeader = false,
}: DataTableProps<T>) {
  const [localSortKey, setLocalSortKey] = useState<string | undefined>(sortKey)
  const [localSortDirection, setLocalSortDirection] = useState<"asc" | "desc">(sortDirection || "asc")

  const handleSort = (key: string) => {
    const newDirection = localSortKey === key && localSortDirection === "asc" ? "desc" : "asc"
    setLocalSortKey(key)
    setLocalSortDirection(newDirection)
    onSort?.(key, newDirection)
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onSelectionChange?.(data.map((row) => row.id))
    } else {
      onSelectionChange?.([])
    }
  }

  const handleSelectRow = (id: string, checked: boolean) => {
    if (checked) {
      onSelectionChange?.([...selectedRows, id])
    } else {
      onSelectionChange?.(selectedRows.filter((rowId) => rowId !== id))
    }
  }

  const isAllSelected = data.length > 0 && selectedRows.length === data.length

  if (loading) {
    return (
      <div className="space-y-3">
        <SkeletonLoader count={5} height={60} variant="rectangular" />
      </div>
    )
  }

  if (!data || !columns || columns.length === 0) {
    return <EmptyState message={emptyMessage} />
  }

  if (!loading && data.length === 0) {
    return <EmptyState message={emptyMessage} />
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader className={stickyHeader ? "sticky top-0 bg-background" : ""}>
          <TableRow>
            {selectable && (
              <TableHead className="w-12">
                <Checkbox checked={isAllSelected} onCheckedChange={handleSelectAll} />
              </TableHead>
            )}
            {columns.map((column) => (
              <TableHead
                key={String(column.key)}
                className={column.align === "right" ? "text-right" : ""}
                style={{ width: column.width }}
              >
                {column.sortable ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort(String(column.key))}
                    className="-ml-3 h-8"
                  >
                    {column.label}
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  column.label
                )}
              </TableHead>
            ))}
            {actions && <TableHead className="w-12"></TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row.id} className={onRowClick ? "cursor-pointer" : ""} onClick={() => onRowClick?.(row)}>
              {selectable && (
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <Checkbox
                    checked={selectedRows.includes(row.id)}
                    onCheckedChange={(checked) => handleSelectRow(row.id, checked as boolean)}
                  />
                </TableCell>
              )}
              {columns.map((column) => {
                const value = (row as any)[column.key]
                return (
                  <TableCell key={String(column.key)} className={column.align === "right" ? "text-right" : ""}>
                    {column.render ? column.render(value, row) : value}
                  </TableCell>
                )
              })}
              {actions && (
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {actions(row).map((action, index) => (
                        <DropdownMenuItem
                          key={index}
                          onClick={() => action.onClick(row)}
                          className={action.variant === "destructive" ? "text-destructive" : ""}
                        >
                          {action.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

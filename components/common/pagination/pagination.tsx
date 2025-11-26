"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  pageSize?: number
  onPageSizeChange?: (pageSize: number) => void
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  pageSize = 10,
  onPageSizeChange,
}: PaginationProps) {
  const [inputPage, setInputPage] = useState(currentPage.toString())

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1)
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1)
    }
  }

  const handleFirst = () => {
    onPageChange(1)
  }

  const handleLast = () => {
    onPageChange(totalPages)
  }

  const handleJumpToPage = () => {
    const page = Number.parseInt(inputPage, 10)
    if (page >= 1 && page <= totalPages) {
      onPageChange(page)
    } else {
      setInputPage(currentPage.toString())
    }
  }

  const handlePageSizeChange = (size: number) => {
    onPageSizeChange?.(size)
  }

  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Per page:</span>
        <select
          value={pageSize}
          onChange={(e) => handlePageSizeChange(Number.parseInt(e.target.value))}
          className="rounded border bg-background px-2 py-1 text-sm"
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={handleFirst} disabled={currentPage === 1}>
          First
        </Button>
        <Button variant="outline" size="sm" onClick={handlePrevious} disabled={currentPage === 1}>
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div className="flex items-center gap-2">
          <span className="text-sm">
            Page {currentPage} of {totalPages}
          </span>
        </div>

        <Button variant="outline" size="sm" onClick={handleNext} disabled={currentPage === totalPages}>
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={handleLast} disabled={currentPage === totalPages}>
          Last
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="number"
          min={1}
          max={totalPages}
          value={inputPage}
          onChange={(e) => setInputPage(e.target.value)}
          onBlur={handleJumpToPage}
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              handleJumpToPage()
            }
          }}
          className="w-16 rounded border bg-background px-2 py-1 text-sm"
          placeholder="Jump to"
        />
        <Button variant="outline" size="sm" onClick={handleJumpToPage}>
          Go
        </Button>
      </div>
    </div>
  )
}

export function PaginationInfo({
  currentPage,
  pageSize,
  totalItems,
}: {
  currentPage: number
  pageSize: number
  totalItems: number
}) {
  const startItem = (currentPage - 1) * pageSize + 1
  const endItem = Math.min(currentPage * pageSize, totalItems)

  return (
    <div className="text-sm text-muted-foreground">
      Showing {startItem} to {endItem} of {totalItems} results
    </div>
  )
}

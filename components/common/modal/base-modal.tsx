"use client"

import type React from "react"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface BaseModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  size?: "sm" | "md" | "lg" | "xl" | "full"
  actions?: React.ReactNode
  closeOnOverlayClick?: boolean
  closeOnEsc?: boolean
  showCloseButton?: boolean
}

export function BaseModal({
  open,
  onClose,
  title,
  children,
  size = "md",
  actions,
  closeOnOverlayClick = true,
  closeOnEsc = true,
  showCloseButton = true,
}: BaseModalProps) {
  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    full: "max-w-[95vw]",
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(open) => {
        if (!open && (closeOnOverlayClick || closeOnEsc)) {
          onClose()
        }
      }}
    >
      <DialogContent className={sizeClasses[size]}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {showCloseButton && (
            <Button variant="ghost" size="icon" className="absolute right-4 top-4" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </DialogHeader>
        <div className="mt-4">{children}</div>
        {actions && <div className="mt-6 flex justify-end gap-2">{actions}</div>}
      </DialogContent>
    </Dialog>
  )
}

"use client"

import { BaseModal } from "./base-modal"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Info, AlertCircle } from "lucide-react"

interface ConfirmModalProps {
  open: boolean
  title: string
  message: string
  onConfirm: () => void
  onCancel: () => void
  confirmText?: string
  cancelText?: string
  variant?: "danger" | "warning" | "info"
  loading?: boolean
}

export function ConfirmModal({
  open,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "info",
  loading = false,
}: ConfirmModalProps) {
  const icons = {
    danger: <AlertCircle className="h-6 w-6 text-destructive" />,
    warning: <AlertTriangle className="h-6 w-6 text-yellow-500" />,
    info: <Info className="h-6 w-6 text-blue-500" />,
  }

  const confirmVariants = {
    danger: "destructive",
    warning: "default",
    info: "default",
  } as const

  return (
    <BaseModal
      open={open}
      onClose={onCancel}
      title={title}
      size="sm"
      closeOnOverlayClick={!loading}
      closeOnEsc={!loading}
    >
      <div className="flex items-start gap-4">
        {icons[variant]}
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel} disabled={loading}>
          {cancelText}
        </Button>
        <Button variant={confirmVariants[variant]} onClick={onConfirm} disabled={loading}>
          {loading ? "Processing..." : confirmText}
        </Button>
      </div>
    </BaseModal>
  )
}

"use client"

import type React from "react"

import { BaseModal } from "./base-modal"
import { Button } from "@/components/ui/button"

interface FormModalProps {
  open: boolean
  title: string
  onSubmit: (e: React.FormEvent) => void
  onCancel: () => void
  children: React.ReactNode
  loading?: boolean
  submitText?: string
  cancelText?: string
  size?: "sm" | "md" | "lg" | "xl" | "full"
}

export function FormModal({
  open,
  title,
  onSubmit,
  onCancel,
  children,
  loading = false,
  submitText = "Submit",
  cancelText = "Cancel",
  size = "md",
}: FormModalProps) {
  return (
    <BaseModal
      open={open}
      onClose={onCancel}
      title={title}
      size={size}
      closeOnOverlayClick={!loading}
      closeOnEsc={!loading}
    >
      <form onSubmit={onSubmit}>
        <div className="space-y-4">{children}</div>
        <div className="mt-6 flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
            {cancelText}
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : submitText}
          </Button>
        </div>
      </form>
    </BaseModal>
  )
}

"use client"

import type React from "react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  required?: boolean
}

export function FormInput({ label, error, required, className, id, ...props }: FormInputProps) {
  const inputId = id || `input-${label?.toLowerCase().replace(/\s+/g, "-")}`

  return (
    <div className="space-y-2">
      {label && (
        <Label htmlFor={inputId}>
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </Label>
      )}
      <Input id={inputId} className={cn(error && "border-destructive", className)} {...props} />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}

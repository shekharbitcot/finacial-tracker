"use client"

import { Alert as ShadcnAlert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface AlertProps {
  variant: "success" | "error" | "warning" | "info"
  title?: string
  message: string
  onClose?: () => void
  className?: string
}

export function Alert({ variant, title, message, onClose, className }: AlertProps) {
  const icons = {
    success: <CheckCircle2 className="h-4 w-4" />,
    error: <AlertCircle className="h-4 w-4" />,
    warning: <AlertTriangle className="h-4 w-4" />,
    info: <Info className="h-4 w-4" />,
  }

  const variants = {
    success: "border-green-500 text-green-900 bg-green-50",
    error: "border-red-500 text-red-900 bg-red-50",
    warning: "border-yellow-500 text-yellow-900 bg-yellow-50",
    info: "border-blue-500 text-blue-900 bg-blue-50",
  }

  return (
    <ShadcnAlert className={cn(variants[variant], className)}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2">
          {icons[variant]}
          <div>
            {title && <AlertTitle>{title}</AlertTitle>}
            <AlertDescription>{message}</AlertDescription>
          </div>
        </div>
        {onClose && (
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </ShadcnAlert>
  )
}

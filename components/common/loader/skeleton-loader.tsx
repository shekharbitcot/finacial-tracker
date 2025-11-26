import { cn } from "@/lib/utils"

interface SkeletonLoaderProps {
  count?: number
  height?: number
  width?: number | string
  variant?: "text" | "circular" | "rectangular" | "card"
  className?: string
}

export function SkeletonLoader({ count = 1, height, width, variant = "rectangular", className }: SkeletonLoaderProps) {
  const variantClasses = {
    text: "h-4 w-full rounded",
    circular: "rounded-full",
    rectangular: "rounded",
    card: "h-32 w-full rounded-lg",
  }

  const style = {
    height: height ? `${height}px` : undefined,
    width: typeof width === "number" ? `${width}px` : width,
  }

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={cn("animate-pulse bg-muted", variantClasses[variant], className)} style={style} />
      ))}
    </>
  )
}

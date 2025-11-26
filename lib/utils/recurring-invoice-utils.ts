import { addWeeks, addMonths, addQuarters, addYears } from "date-fns"

export function calculateNextDate(currentDate: Date, frequency: string): Date {
  switch (frequency) {
    case "weekly":
      return addWeeks(currentDate, 1)
    case "monthly":
      return addMonths(currentDate, 1)
    case "quarterly":
      return addQuarters(currentDate, 1)
    case "yearly":
      return addYears(currentDate, 1)
    default:
      return currentDate
  }
}

export function isRecurringDue(nextDate: string, endDate?: string): boolean {
  const now = new Date()
  const next = new Date(nextDate)
  const end = endDate ? new Date(endDate) : null

  return next <= now && (!end || now <= end)
}

export function getFrequencyLabel(frequency: string): string {
  const labels: Record<string, string> = {
    weekly: "Weekly",
    monthly: "Monthly",
    quarterly: "Quarterly",
    yearly: "Yearly",
  }
  return labels[frequency] || frequency
}

// Utility functions for payment calculations and formatting
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount / 100)
}

export function calculateAmountInCents(amount: number): number {
  return Math.round(amount * 100)
}

export function calculateAmountInDollars(amountInCents: number): number {
  return amountInCents / 100
}

export function calculateRemainingBalance(invoiceTotal: number, paidAmount: number): number {
  return Math.max(0, invoiceTotal - paidAmount)
}

export function isInvoicePaid(invoiceTotal: number, paidAmount: number): boolean {
  return paidAmount >= invoiceTotal
}

export interface InvoiceForPDF {
  invoice_number: string
  date: string
  due_date: string
  total: number
  status: string
  notes?: string
  items?: Array<{
    description: string
    quantity: number
    rate: number
    tax_rate: number
    amount: number
  }>
  customer?: {
    name: string
    email: string
    address?: string
  }
  company?: {
    name: string
    address?: string
  }
}

export function generateInvoiceHTML(invoice: InvoiceForPDF): string {
  const subtotal = invoice.items?.reduce((sum, item) => sum + item.quantity * item.rate, 0) || 0
  const tax = invoice.items?.reduce((sum, item) => sum + (item.quantity * item.rate * item.tax_rate) / 100, 0) || 0

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 900px; margin: 0 auto; padding: 20px; }
        .header { display: flex; justify-content: space-between; margin-bottom: 40px; }
        .company-info h1 { margin: 0; font-size: 28px; }
        .invoice-details { text-align: right; }
        .invoice-details div { margin: 5px 0; }
        .label { font-weight: bold; color: #666; }
        table { width: 100%; border-collapse: collapse; margin: 30px 0; }
        th { background: #f0f0f0; padding: 10px; text-align: left; }
        td { padding: 10px; border-bottom: 1px solid #eee; }
        .totals { display: flex; justify-content: flex-end; margin: 20px 0; }
        .total-box { width: 300px; }
        .total-row { display: flex; justify-content: space-between; padding: 5px 0; }
        .total-row.final { font-weight: bold; font-size: 18px; border-top: 2px solid #333; padding-top: 10px; }
        .notes { margin-top: 40px; padding: 20px; background: #f9f9f9; border-radius: 5px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="company-info">
            <h1>${invoice.company?.name || "Company"}</h1>
            <p>${invoice.company?.address || ""}</p>
          </div>
          <div class="invoice-details">
            <div><span class="label">Invoice #:</span> ${invoice.invoice_number}</div>
            <div><span class="label">Date:</span> ${new Date(invoice.date).toLocaleDateString()}</div>
            <div><span class="label">Due Date:</span> ${new Date(invoice.due_date).toLocaleDateString()}</div>
            <div><span class="label">Status:</span> ${invoice.status}</div>
          </div>
        </div>

        <div style="margin-bottom: 30px;">
          <div class="label">Bill To:</div>
          <div>${invoice.customer?.name || "Customer"}</div>
          <div>${invoice.customer?.email || ""}</div>
          <div>${invoice.customer?.address || ""}</div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th style="text-align: right;">Quantity</th>
              <th style="text-align: right;">Rate</th>
              <th style="text-align: right;">Tax %</th>
              <th style="text-align: right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${invoice.items
              ?.map(
                (item) => `
              <tr>
                <td>${item.description}</td>
                <td style="text-align: right;">${item.quantity}</td>
                <td style="text-align: right;">$${item.rate.toFixed(2)}</td>
                <td style="text-align: right;">${item.tax_rate}%</td>
                <td style="text-align: right;">$${item.amount.toFixed(2)}</td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>

        <div class="totals">
          <div class="total-box">
            <div class="total-row">
              <span>Subtotal:</span>
              <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="total-row">
              <span>Tax:</span>
              <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="total-row final">
              <span>Total:</span>
              <span>$${invoice.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        ${
          invoice.notes
            ? `
          <div class="notes">
            <div class="label">Notes:</div>
            <p>${invoice.notes}</p>
          </div>
        `
            : ""
        }
      </div>
    </body>
    </html>
  `
}

export interface EmailPayload {
  to: string
  subject: string
  body: string
  htmlContent?: string
}

export async function sendEmail(payload: EmailPayload): Promise<{ success: boolean; messageId?: string }> {
  try {
    // Using Resend or SendGrid - configure based on your preference
    // For now, this is a placeholder that logs the email
    console.log("[v0] Email sent:", payload)

    return { success: true, messageId: "email-" + Date.now() }
  } catch (error) {
    console.error("[v0] Failed to send email:", error)
    return { success: false }
  }
}

export function generateInvoiceEmailBody(invoiceNumber: string, publicLink: string, customerName: string): string {
  return `
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2>Invoice ${invoiceNumber}</h2>
        <p>Hello ${customerName},</p>
        <p>Your invoice is ready. You can view it using the link below:</p>
        <p><a href="${publicLink}" style="background: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">View Invoice</a></p>
        <p>If you have any questions, please don't hesitate to contact us.</p>
        <p>Thank you!</p>
      </body>
    </html>
  `
}

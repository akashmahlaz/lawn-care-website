// Email service configuration
// This is a basic setup that can be extended with real email providers

export interface EmailConfig {
  from: string
  to: string
  subject: string
  html: string
}

// In a real application, you would configure this with:
// - SMTP settings (Gmail, Outlook, etc.)
// - Email service providers (SendGrid, Mailgun, AWS SES, Resend)
// - Environment variables for API keys

export const sendEmail = async (config: EmailConfig): Promise<boolean> => {
  // For development/demo purposes, we'll simulate email sending
  console.log('📧 Email would be sent with the following details:')
  console.log('From:', config.from)
  console.log('To:', config.to)
  console.log('Subject:', config.subject)
  console.log('HTML Content Preview:', config.html.substring(0, 200) + '...')
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Return success (in real implementation, this would be the actual email service response)
  return true
}

// Email templates
export const generateInvoiceEmailHTML = (invoice: any): string => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Invoice ${invoice.invoiceNumber}</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #16a34a; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background-color: #f9f9f9; }
        .footer { padding: 20px; text-align: center; color: #666; }
        .invoice-details { background-color: white; padding: 15px; margin: 10px 0; border-radius: 5px; }
        .amount { font-size: 24px; font-weight: bold; color: #16a34a; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Aim Best Mowing</h1>
          <p>Professional Lawn Care Services</p>
        </div>
        
        <div class="content">
          <h2>Invoice ${invoice.invoiceNumber}</h2>
          <p>Dear ${invoice.customer.name},</p>
          <p>Thank you for choosing our lawn care services. Please find your invoice details below:</p>
          
          <div class="invoice-details">
            <p><strong>Invoice Number:</strong> ${invoice.invoiceNumber}</p>
            <p><strong>Issue Date:</strong> ${new Date(invoice.issueDate).toLocaleDateString()}</p>
            <p><strong>Due Date:</strong> ${new Date(invoice.dueDate).toLocaleDateString()}</p>
            <p><strong>Total Amount:</strong> <span class="amount">$${invoice.total.toFixed(2)}</span></p>
          </div>
          
          <h3>Services Provided:</h3>
          <ul>
            ${invoice.items.map((item: any) => `
              <li>${item.description} - Qty: ${item.quantity} @ $${item.rate.toFixed(2)} = $${item.amount.toFixed(2)}</li>
            `).join('')}
          </ul>
          
          ${invoice.notes ? `<p><strong>Notes:</strong> ${invoice.notes}</p>` : ''}
          
          <p>Payment is due within 30 days of the invoice date. Thank you for your business!</p>
        </div>
        
        <div class="footer">
          <p>Aim Best Mowing<br>
          Phone: 0800 467 856<br>
          Email: info@aimbestmowing.co.nz</p>
        </div>
      </div>
    </body>
    </html>
  `
}
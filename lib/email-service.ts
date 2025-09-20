import nodemailer from 'nodemailer'

interface EmailOptions {
  from: string
  to: string
  subject: string
  html: string
  pdfBuffer?: Buffer
  invoiceNumber: string
}

interface InvoiceEmailData {
  _id: string
  invoiceNumber: string
  customer: {
    name: string
    email: string
  }
  issueDate: string
  dueDate: string
  total: number
  subtotal: number
  gst: number
  items: Array<{
    description: string
    quantity: number
    rate: number
    amount: number
  }>
  notes?: string
}

export const sendEmail = async (options: EmailOptions): Promise<boolean> => {
  try {
    // Create transporter
    const transporter = nodemailer.createTransporter({
      host: process.env.EMAIL_SERVER_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.EMAIL_SERVER_PORT || '587'),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_SERVER_USER,
        pass: process.env.EMAIL_SERVER_PASSWORD,
      },
    })

    // Verify connection
    await transporter.verify()
    console.log('✅ Email server connection verified')

    // Prepare email data
    const mailOptions: any = {
      from: options.from,
      to: options.to,
      subject: options.subject,
      html: options.html,
    }

    // Add PDF attachment if provided
    if (options.pdfBuffer) {
      mailOptions.attachments = [
        {
          filename: `invoice-${options.invoiceNumber}.pdf`,
          content: options.pdfBuffer,
          contentType: 'application/pdf',
        },
      ]
    }

    // Send email
    const info = await transporter.sendMail(mailOptions)
    console.log('✅ Email sent successfully:', info.messageId)
    
    return true
  } catch (error) {
    console.error('❌ Failed to send email:', error)
    return false
  }
}

export const generateInvoiceEmailHTML = (invoice: InvoiceEmailData, includeDownloadLink: boolean = false): string => {
  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000'
  
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Invoice ${invoice.invoiceNumber}</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #16a34a, #15803d); color: white; padding: 30px; border-radius: 8px; margin-bottom: 30px; text-align: center; }
          .logo { background: rgba(255,255,255,0.2); border-radius: 50%; width: 60px; height: 60px; display: inline-flex; align-items: center; justify-content: center; font-weight: bold; font-size: 24px; margin-bottom: 15px; }
          .invoice-details { background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .invoice-summary { background: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .total-amount { font-size: 24px; font-weight: bold; color: #16a34a; }
          .button { display: inline-block; background: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 10px 5px; }
          .button:hover { background: #15803d; }
          .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; color: #6b7280; font-size: 14px; }
          .items-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          .items-table th, .items-table td { padding: 10px; text-align: left; border-bottom: 1px solid #e5e7eb; }
          .items-table th { background: #f3f4f6; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="logo">ABM</div>
          <h1 style="margin: 0;">Aim Best Mowing</h1>
          <p style="margin: 5px 0 0 0; opacity: 0.9;">Professional Lawn Care Services</p>
        </div>
        
        <h2>Invoice ${invoice.invoiceNumber}</h2>
        
        <p>Dear ${invoice.customer.name},</p>
        
        <p>Thank you for choosing Aim Best Mowing for your lawn care needs. Please find your invoice details below:</p>
        
        <div class="invoice-details">
          <h3>Invoice Details</h3>
          <p><strong>Invoice Number:</strong> ${invoice.invoiceNumber}</p>
          <p><strong>Issue Date:</strong> ${new Date(invoice.issueDate).toLocaleDateString('en-NZ')}</p>
          <p><strong>Due Date:</strong> ${new Date(invoice.dueDate).toLocaleDateString('en-NZ')}</p>
        </div>
        
        <h3>Services Provided</h3>
        <table class="items-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Quantity</th>
              <th>Rate</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            ${invoice.items.map(item => `
              <tr>
                <td>${item.description}</td>
                <td>${item.quantity}</td>
                <td>$${item.rate.toFixed(2)}</td>
                <td>$${item.amount.toFixed(2)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <div class="invoice-summary">
          <h3>Invoice Summary</h3>
          <p><strong>Subtotal:</strong> $${invoice.subtotal.toFixed(2)}</p>
          <p><strong>GST (15%):</strong> $${invoice.gst.toFixed(2)}</p>
          <p class="total-amount"><strong>Total Amount:</strong> $${invoice.total.toFixed(2)}</p>
        </div>
        
        ${invoice.notes ? `
          <div style="background: #f3f4f6; padding: 15px; border-radius: 6px; margin: 20px 0;">
            <h4>Notes:</h4>
            <p style="white-space: pre-wrap; margin: 0;">${invoice.notes}</p>
          </div>
        ` : ''}
        
        ${includeDownloadLink ? `
          <div style="text-align: center; margin: 30px 0;">
            <a href="${baseUrl}/invoices/${invoice._id}" class="button">View Invoice Online</a>
            <a href="${baseUrl}/api/invoices/${invoice._id}/pdf" class="button">Download PDF</a>
          </div>
        ` : ''}
        
        <p><strong>Payment Instructions:</strong></p>
        <ul>
          <li>Payment is due within 30 days of invoice date</li>
          <li>Please include the invoice number (${invoice.invoiceNumber}) with your payment</li>
          <li>Contact us if you have any questions about this invoice</li>
        </ul>
        
        <p>Thank you for your business!</p>
        
        <div class="footer">
          <p><strong>Aim Best Mowing</strong></p>
          <p>Professional Lawn Care Services</p>
          <p>Phone: 0800 467 856 | Email: info@aimbestmowing.co.nz</p>
          <p>New Zealand</p>
        </div>
      </body>
    </html>
  `
}
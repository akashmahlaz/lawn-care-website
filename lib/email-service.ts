import nodemailer from 'nodemailer'
import { generateInvoicePDF } from './pdf-generator'

export interface EmailConfig {
  from: string
  to: string
  subject: string
  html: string
  pdfBuffer?: Buffer
  invoiceNumber?: string
}

// Create nodemailer transporter
const createTransporter = () => {
  // Check if we have email configuration
  const emailHost = process.env.EMAIL_HOST
  const emailPort = process.env.EMAIL_PORT
  const emailUser = process.env.EMAIL_USER
  const emailPass = process.env.EMAIL_PASS
  const emailSecure = process.env.EMAIL_SECURE === 'true'

  if (!emailHost || !emailUser || !emailPass) {
    console.warn('Email configuration not found. Using development mode.')
    return null
  }

  return nodemailer.createTransport({
    host: emailHost,
    port: parseInt(emailPort || '587'),
    secure: emailSecure, // true for 465, false for other ports
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  })
}

export const sendEmail = async (config: EmailConfig): Promise<boolean> => {
  const transporter = createTransporter()
  
  if (!transporter) {
    // Development mode - simulate email sending
    console.log('📧 [DEV MODE] Email would be sent with the following details:')
    console.log('From:', config.from)
    console.log('To:', config.to)
    console.log('Subject:', config.subject)
    console.log('HTML Content Preview:', config.html.substring(0, 200) + '...')
    if (config.pdfBuffer) {
      console.log('PDF Attachment: Yes (' + config.pdfBuffer.length + ' bytes)')
    }
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    return true
  }

  try {
    const mailOptions: any = {
      from: config.from,
      to: config.to,
      subject: config.subject,
      html: config.html,
    }

    // Add PDF attachment if provided
    if (config.pdfBuffer && config.invoiceNumber) {
      mailOptions.attachments = [{
        filename: `invoice-${config.invoiceNumber}.pdf`,
        content: config.pdfBuffer,
        contentType: 'application/pdf'
      }]
    }

    const result = await transporter.sendMail(mailOptions)
    console.log('✅ Email sent successfully:', result.messageId)
    return true
  } catch (error) {
    console.error('❌ Failed to send email:', error)
    return false
  }
}

// Email templates
export const generateInvoiceEmailHTML = (invoice: any, includeDownloadLink: boolean = false): string => {
  const downloadSection = includeDownloadLink ? `
    <div style="text-align: center; margin: 30px 0;">
      <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/invoices/${invoice._id}/pdf" 
         style="background-color: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
        📄 Download PDF Invoice
      </a>
    </div>
  ` : '';

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Invoice ${invoice.invoiceNumber}</title>
      <style>
        body { 
          font-family: Arial, sans-serif; 
          line-height: 1.6; 
          color: #333; 
          margin: 0;
          padding: 0;
          background-color: #f5f5f5;
        }
        .container { 
          max-width: 600px; 
          margin: 0 auto; 
          background-color: white;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        .header { 
          background-color: #16a34a; 
          color: white; 
          padding: 30px 20px; 
          text-align: center; 
        }
        .header h1 {
          margin: 0;
          font-size: 28px;
        }
        .header p {
          margin: 5px 0 0 0;
          opacity: 0.9;
        }
        .content { 
          padding: 30px 20px; 
          background-color: white;
        }
        .footer { 
          padding: 20px; 
          text-align: center; 
          color: #666; 
          background-color: #f9f9f9;
          border-top: 1px solid #eee;
        }
        .invoice-details { 
          background-color: #f8f9fa; 
          padding: 20px; 
          margin: 20px 0; 
          border-radius: 8px;
          border-left: 4px solid #16a34a;
        }
        .amount { 
          font-size: 32px; 
          font-weight: bold; 
          color: #16a34a; 
          text-align: center;
          margin: 20px 0;
        }
        .items-list {
          background-color: white;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          overflow: hidden;
          margin: 20px 0;
        }
        .items-header {
          background-color: #16a34a;
          color: white;
          padding: 15px;
          font-weight: bold;
        }
        .item {
          padding: 15px;
          border-bottom: 1px solid #e5e7eb;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .item:last-child {
          border-bottom: none;
        }
        .item-description {
          flex: 1;
          font-weight: 500;
        }
        .item-details {
          color: #666;
          font-size: 14px;
        }
        .item-amount {
          font-weight: bold;
          color: #16a34a;
        }
        .total-section {
          background-color: #f8f9fa;
          padding: 20px;
          border-radius: 8px;
          margin: 20px 0;
        }
        .total-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
        }
        .total-final {
          border-top: 2px solid #16a34a;
          padding-top: 10px;
          font-size: 18px;
          font-weight: bold;
          color: #16a34a;
        }
        .button {
          background-color: #16a34a;
          color: white;
          padding: 12px 24px;
          text-decoration: none;
          border-radius: 5px;
          font-weight: bold;
          display: inline-block;
          margin: 10px 5px;
        }
        .button:hover {
          background-color: #15803d;
        }
        .note {
          background-color: #fffbeb;
          border: 1px solid #fbbf24;
          border-radius: 8px;
          padding: 15px;
          margin: 20px 0;
        }
        @media only screen and (max-width: 600px) {
          .container {
            width: 100% !important;
            margin: 0 !important;
          }
          .content {
            padding: 20px 15px !important;
          }
          .item {
            flex-direction: column;
            align-items: flex-start;
          }
          .item-amount {
            margin-top: 5px;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Aim Best Mowing</h1>
          <p>Professional Lawn Care Services</p>
        </div>
        
        <div class="content">
          <h2 style="color: #16a34a; margin-top: 0;">Invoice ${invoice.invoiceNumber}</h2>
          <p>Dear ${invoice.customer.name},</p>
          <p>Thank you for choosing our professional lawn care services. Please find your invoice details below:</p>
          
          <div class="invoice-details">
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
              <strong>Invoice Number:</strong> 
              <span>${invoice.invoiceNumber}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
              <strong>Issue Date:</strong> 
              <span>${new Date(invoice.issueDate).toLocaleDateString()}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
              <strong>Due Date:</strong> 
              <span>${new Date(invoice.dueDate).toLocaleDateString()}</span>
            </div>
          </div>
          
          <div class="amount">$${invoice.total.toFixed(2)}</div>
          
          <div class="items-list">
            <div class="items-header">Services Provided</div>
            ${invoice.items.map((item: any) => `
              <div class="item">
                <div>
                  <div class="item-description">${item.description}</div>
                  <div class="item-details">Qty: ${item.quantity} @ $${item.rate.toFixed(2)} each</div>
                </div>
                <div class="item-amount">$${item.amount.toFixed(2)}</div>
              </div>
            `).join('')}
          </div>
          
          <div class="total-section">
            <div class="total-row">
              <span>Subtotal:</span>
              <span>$${invoice.subtotal.toFixed(2)}</span>
            </div>
            <div class="total-row">
              <span>GST (15%):</span>
              <span>$${invoice.gst.toFixed(2)}</span>
            </div>
            <div class="total-row total-final">
              <span>Total Amount:</span>
              <span>$${invoice.total.toFixed(2)}</span>
            </div>
          </div>
          
          ${invoice.notes ? `
            <div class="note">
              <strong>Notes:</strong> ${invoice.notes}
            </div>
          ` : ''}
          
          ${downloadSection}
          
          <div style="text-align: center; margin: 30px 0;">
            <p><strong>Payment Options:</strong></p>
            <p>Payment is due within 30 days of the invoice date.</p>
            <p>Thank you for your business!</p>
          </div>
        </div>
        
        <div class="footer">
          <p><strong>Aim Best Mowing</strong><br>
          Phone: 0800 467 856<br>
          Email: info@aimbestmowing.com<br>
          New Zealand</p>
          <p style="font-size: 12px; color: #999; margin-top: 15px;">
            This is an automated email. Please do not reply to this message.
          </p>
        </div>
      </div>
    </body>
    </html>
  `
}
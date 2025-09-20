import { Invoice } from '@/lib/models'
import { generateInvoicePDFWithJsPDF } from './jspdf-generator'

export const generateInvoicePDF = async (invoice: any): Promise<Buffer> => {
  // This is a simple wrapper that converts the jsPDF generation to return a buffer
  // In a real implementation, you might want to use a server-side PDF library
  
  return new Promise((resolve, reject) => {
    try {
      // For now, we'll create a simple HTML-based PDF
      // In production, you might want to use Puppeteer or another server-side PDF library
      
      const htmlContent = `
        <!DOCTYPE html>
        <html>
          <head>
            <title>Invoice ${invoice.invoiceNumber}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
              .header { background: #16a34a; color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
              .company-info { display: flex; justify-content: space-between; align-items: center; }
              .logo { background: rgba(255,255,255,0.2); border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; font-weight: bold; }
              .invoice-details { text-align: right; }
              .bill-to { background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0; }
              .items-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
              .items-table th { background: #16a34a; color: white; padding: 12px; text-align: left; }
              .items-table td { padding: 10px; border-bottom: 1px solid #e5e7eb; }
              .items-table tr:nth-child(even) { background: #f9fafb; }
              .totals { background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0; }
              .total-row { display: flex; justify-content: space-between; padding: 5px 0; }
              .final-total { background: #16a34a; color: white; padding: 10px; border-radius: 6px; font-weight: bold; font-size: 18px; }
              .footer { margin-top: 30px; text-align: center; color: #6b7280; font-size: 12px; }
            </style>
          </head>
          <body>
            <div class="header">
              <div class="company-info">
                <div style="display: flex; align-items: center; gap: 15px;">
                  <div class="logo">ABM</div>
                  <div>
                    <h1 style="margin: 0; font-size: 24px;">Aim Best Mowing</h1>
                    <p style="margin: 0; opacity: 0.9;">Professional Lawn Care Services</p>
                  </div>
                </div>
                <div class="invoice-details">
                  <h2 style="margin: 0; font-size: 28px;">INVOICE</h2>
                  <div style="background: rgba(255,255,255,0.2); padding: 5px 10px; border-radius: 4px; font-family: monospace; display: inline-block;">${invoice.invoiceNumber}</div>
                  <p style="margin: 5px 0 0 0; font-size: 12px;">
                    Issue: ${new Date(invoice.issueDate).toLocaleDateString('en-NZ')}<br>
                    Due: ${new Date(invoice.dueDate).toLocaleDateString('en-NZ')}
                  </p>
                </div>
              </div>
            </div>
            
            <div class="bill-to">
              <h3 style="margin: 0 0 10px 0;">Bill To:</h3>
              <strong>${invoice.customer.name}</strong><br>
              ${invoice.customer.address.street}<br>
              ${invoice.customer.address.city}, ${invoice.customer.address.state}<br>
              ${invoice.customer.address.postcode}, ${invoice.customer.address.country}<br>
              Email: ${invoice.customer.email}<br>
              ${invoice.customer.phone ? `Phone: ${invoice.customer.phone}` : ''}
            </div>
            
            <table class="items-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th style="text-align: center;">Qty</th>
                  <th style="text-align: right;">Rate</th>
                  <th style="text-align: right;">Amount</th>
                </tr>
              </thead>
              <tbody>
                ${invoice.items.map((item: any) => `
                  <tr>
                    <td>${item.description}</td>
                    <td style="text-align: center;">${item.quantity}</td>
                    <td style="text-align: right;">$${item.rate.toFixed(2)}</td>
                    <td style="text-align: right;">$${item.amount.toFixed(2)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            
            <div class="totals">
              <div class="total-row">
                <span>Subtotal:</span>
                <span>$${invoice.subtotal.toFixed(2)}</span>
              </div>
              <div class="total-row">
                <span>GST (15%):</span>
                <span>$${invoice.gst.toFixed(2)}</span>
              </div>
              <div class="total-row final-total">
                <span>Total:</span>
                <span>$${invoice.total.toFixed(2)}</span>
              </div>
            </div>
            
            ${invoice.notes ? `
              <div style="background: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <h4 style="margin: 0 0 10px 0;">Notes:</h4>
                <p style="margin: 0; white-space: pre-wrap;">${invoice.notes}</p>
              </div>
            ` : ''}
            
            <div class="footer">
              <p><strong>Aim Best Mowing</strong> - Professional Lawn Care Services</p>
              <p>Phone: 0800 467 856 | Email: info@aimbestmowing.co.nz</p>
              <p>Thank you for your business!</p>
            </div>
          </body>
        </html>
      `
      
      // Convert HTML to buffer (simplified - in production use Puppeteer or similar)
      const buffer = Buffer.from(htmlContent, 'utf-8')
      resolve(buffer)
      
    } catch (error) {
      reject(error)
    }
  })
}
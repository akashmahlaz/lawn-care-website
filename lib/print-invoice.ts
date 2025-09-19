import { formatCurrency, formatDate } from './utils'

interface InvoiceData {
  _id: string
  invoiceNumber: string
  customer: {
    name: string
    email: string
    phone?: string
    address: {
      street: string
      city: string
      state: string
      postcode: string
      country: string
    }
  }
  items: Array<{
    id: string
    description: string
    quantity: number
    rate: number
    amount: number
  }>
  subtotal: number
  gst: number
  total: number
  status: string
  issueDate: Date | string
  dueDate: Date | string
  paidDate?: Date | string
  notes?: string
}

// Browser-side PDF generation for print functionality
export function printInvoice(invoice: InvoiceData): void {
  const printWindow = window.open('', '_blank')
  if (!printWindow) return

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Invoice ${invoice.invoiceNumber}</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 40px;
          color: #111827;
          line-height: 1.6;
        }
        .header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 40px;
        }
        .company-name {
          font-size: 24px;
          font-weight: bold;
          color: #16a34a;
          margin-bottom: 8px;
        }
        .company-details {
          font-size: 14px;
          color: #6b7280;
        }
        .invoice-title {
          text-align: right;
        }
        .invoice-title h1 {
          font-size: 32px;
          margin: 0 0 12px 0;
        }
        .invoice-details {
          font-size: 14px;
          color: #4b5563;
        }
        .bill-to {
          margin: 30px 0;
        }
        .bill-to h3 {
          font-size: 16px;
          margin-bottom: 12px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin: 30px 0;
        }
        th {
          background-color: #16a34a;
          color: white;
          padding: 12px;
          text-align: left;
          font-size: 14px;
        }
        td {
          padding: 12px;
          border-bottom: 1px solid #e5e7eb;
          font-size: 14px;
        }
        .text-right {
          text-align: right;
        }
        .text-center {
          text-align: center;
        }
        .totals {
          text-align: right;
          margin-top: 20px;
        }
        .total-row {
          margin-bottom: 8px;
        }
        .final-total {
          font-size: 18px;
          font-weight: bold;
          border-top: 2px solid #e5e7eb;
          padding-top: 12px;
          margin-top: 12px;
        }
        .notes {
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #e5e7eb;
        }
        @media print {
          body {
            margin: 20px;
          }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div>
          <div class="company-name">Aim Best Mowing</div>
          <div class="company-details">
            Professional Lawn Care Services<br>
            New Zealand<br>
            Phone: 0800 467 856<br>
            Email: info@aimbestmowing.co.nz
          </div>
        </div>
        <div class="invoice-title">
          <h1>INVOICE</h1>
          <div class="invoice-details">
            Invoice #: ${invoice.invoiceNumber}<br>
            Issue Date: ${formatDate(new Date(invoice.issueDate))}<br>
            Due Date: ${formatDate(new Date(invoice.dueDate))}
            ${invoice.paidDate ? `<br>Paid Date: ${formatDate(new Date(invoice.paidDate))}` : ''}
          </div>
        </div>
      </div>

      <div class="bill-to">
        <h3>Bill To:</h3>
        <strong>${invoice.customer.name}</strong><br>
        ${invoice.customer.address.street}<br>
        ${invoice.customer.address.city}, ${invoice.customer.address.state} ${invoice.customer.address.postcode}<br>
        ${invoice.customer.address.country}<br>
        ${invoice.customer.email ? `Email: ${invoice.customer.email}<br>` : ''}
        ${invoice.customer.phone ? `Phone: ${invoice.customer.phone}` : ''}
      </div>

      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th class="text-center">Qty</th>
            <th class="text-right">Rate</th>
            <th class="text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          ${invoice.items.map(item => `
            <tr>
              <td>${item.description}</td>
              <td class="text-center">${item.quantity}</td>
              <td class="text-right">${formatCurrency(item.rate)}</td>
              <td class="text-right">${formatCurrency(item.amount)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="totals">
        <div class="total-row">Subtotal: ${formatCurrency(invoice.subtotal)}</div>
        <div class="total-row">GST (15%): ${formatCurrency(invoice.gst)}</div>
        <div class="total-row final-total">Total: ${formatCurrency(invoice.total)}</div>
      </div>

      ${invoice.notes ? `
        <div class="notes">
          <h3>Notes:</h3>
          <p>${invoice.notes}</p>
        </div>
      ` : ''}

      <div class="notes">
        <h3>Payment Terms:</h3>
        <p>Payment is due within 30 days of invoice date.<br>
        Thank you for your business!</p>
      </div>
    </body>
    </html>
  `

  printWindow.document.write(htmlContent)
  printWindow.document.close()
  
  printWindow.onload = () => {
    setTimeout(() => {
      printWindow.print()
      printWindow.close()
    }, 250)
  }
}
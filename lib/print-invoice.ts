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

// Browser-side print functionality that works without opening new window
export function printInvoice(invoice: InvoiceData): void {
  // Check if we're on mobile
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  
  if (isMobile) {
    // On mobile, create a print-friendly page in the same window
    printInCurrentWindow(invoice);
  } else {
    // On desktop, use the existing new window approach but with better fallback
    printInNewWindow(invoice);
  }
}

// Print in current window (mobile-friendly)
function printInCurrentWindow(invoice: InvoiceData): void {
  const originalContent = document.body.innerHTML;
  const printContent = generatePrintHTML(invoice);
  
  // Hide all other content and show only print content
  document.body.innerHTML = printContent;
  
  // Trigger print
  window.print();
  
  // Restore original content after print
  setTimeout(() => {
    document.body.innerHTML = originalContent;
    // Reload the page to restore all event listeners and functionality
    window.location.reload();
  }, 100);
}

// Print in new window (desktop)
function printInNewWindow(invoice: InvoiceData): void {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    // Fallback to current window if popup blocked
    alert('Popup blocked. Switching to current window print mode.');
    printInCurrentWindow(invoice);
    return;
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Invoice ${invoice.invoiceNumber}</title>
      ${getPrintStyles()}
    </head>
    <body>
      ${generatePrintHTML(invoice)}
    </body>
    </html>
  `;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
  
  printWindow.onload = () => {
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  };
}

// Generate print-friendly HTML content
function generatePrintHTML(invoice: InvoiceData): string {
  return `
    <div class="print-container">
      <div class="header">
        <div class="company-info">
          <div class="company-name">Aim Best Mowing</div>
          <div class="company-details">
            Professional Lawn Care Services<br>
            New Zealand<br>
            Phone: 0800 467 856<br>
            Email: info@aimbestmowing.com<br>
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

      <table class="items-table">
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

      <div class="payment-terms">
        <h3>Payment Terms:</h3>
        <p>Payment is due within 30 days of invoice date.<br>
        Thank you for your business!</p>
      </div>
    </div>
  `;
}

// Generate CSS styles for printing
function getPrintStyles(): string {
  return `
    <style>
      body {
        font-family: Arial, sans-serif;
        margin: 0;
        padding: 20px;
        color: #111827;
        line-height: 1.6;
        font-size: 14px;
      }
      .print-container {
        max-width: 800px;
        margin: 0 auto;
      }
      .header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 30px;
        padding-bottom: 20px;
        border-bottom: 2px solid #16a34a;
      }
      .company-info {
        flex: 1;
      }
      .company-name {
        font-size: 24px;
        font-weight: bold;
        color: #16a34a;
        margin-bottom: 8px;
      }
      .company-details {
        font-size: 12px;
        color: #6b7280;
        line-height: 1.4;
      }
      .invoice-title {
        text-align: right;
        flex: 1;
      }
      .invoice-title h1 {
        font-size: 28px;
        margin: 0 0 12px 0;
        color: #111827;
      }
      .invoice-details {
        font-size: 12px;
        color: #4b5563;
        line-height: 1.5;
      }
      .bill-to {
        margin: 25px 0;
        padding: 15px;
        background-color: #f9fafb;
        border-radius: 5px;
      }
      .bill-to h3 {
        font-size: 16px;
        margin: 0 0 10px 0;
        color: #111827;
      }
      .items-table {
        width: 100%;
        border-collapse: collapse;
        margin: 25px 0;
      }
      .items-table th {
        background-color: #16a34a;
        color: white;
        padding: 10px 8px;
        text-align: left;
        font-size: 12px;
        font-weight: bold;
      }
      .items-table td {
        padding: 8px;
        border-bottom: 1px solid #e5e7eb;
        font-size: 12px;
      }
      .items-table tbody tr:nth-child(even) {
        background-color: #f9fafb;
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
        padding-top: 15px;
        border-top: 1px solid #e5e7eb;
      }
      .total-row {
        margin-bottom: 5px;
        font-size: 14px;
      }
      .final-total {
        font-size: 16px;
        font-weight: bold;
        border-top: 2px solid #e5e7eb;
        padding-top: 10px;
        margin-top: 10px;
        color: #16a34a;
      }
      .notes, .payment-terms {
        margin-top: 25px;
        padding: 15px;
        background-color: #f9fafb;
        border-radius: 5px;
      }
      .notes h3, .payment-terms h3 {
        font-size: 14px;
        margin: 0 0 8px 0;
        color: #111827;
      }
      .notes p, .payment-terms p {
        margin: 0;
        font-size: 12px;
        line-height: 1.4;
      }
      
      /* Mobile-specific styles */
      @media screen and (max-width: 768px) {
        body {
          padding: 10px;
          font-size: 12px;
        }
        .header {
          flex-direction: column;
          gap: 15px;
        }
        .invoice-title {
          text-align: left;
        }
        .invoice-title h1 {
          font-size: 24px;
        }
        .company-name {
          font-size: 20px;
        }
        .items-table th,
        .items-table td {
          padding: 6px 4px;
          font-size: 11px;
        }
      }
      
      /* Print-specific styles */
      @media print {
        body {
          margin: 0;
          padding: 15px;
        }
        .print-container {
          max-width: none;
        }
        .header {
          margin-bottom: 20px;
        }
        .items-table {
          margin: 15px 0;
        }
        .notes, .payment-terms {
          break-inside: avoid;
        }
      }
    </style>
  `;
}
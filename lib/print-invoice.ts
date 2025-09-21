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

// Generate print-friendly HTML content with ultra-professional design
function generatePrintHTML(invoice: InvoiceData): string {
  return `
    <div class="print-container">
      <div class="header">
        <div class="company-info">
          <div class="company-details">
            <div class="company-name">AIM BEST MOWING</div>
            <div class="company-tagline">Professional Lawn Care Services</div>
            <div class="company-contact">
              New Zealand<br>
              Phone: 0800 467 856<br>
              Email: info@aimbestmowing.com
            </div>
          </div>
        </div>
        
        <div class="invoice-section">
          <div class="invoice-title">INVOICE</div>
          <div class="invoice-number">${invoice.invoiceNumber}</div>
          <div class="invoice-dates">
            ISSUED: ${formatDate(new Date(invoice.issueDate))}<br>
            DUE: ${formatDate(new Date(invoice.dueDate))}
            ${invoice.paidDate ? `<br>PAID: ${formatDate(new Date(invoice.paidDate))}` : ''}
          </div>
        </div>
      </div>

      <div class="bill-to">
        <h3>BILL TO</h3>
        <div class="customer-name">${invoice.customer.name.toUpperCase()}</div>
        <div class="customer-address">
          ${invoice.customer.address.street}<br>
          ${invoice.customer.address.city}, ${invoice.customer.address.state} ${invoice.customer.address.postcode}<br>
          ${invoice.customer.address.country.toUpperCase()}
        </div>
        ${(invoice.customer.email || invoice.customer.phone) ? `
          <div class="customer-contact">
            <strong>CONTACT</strong><br>
            ${invoice.customer.email ? `${invoice.customer.email}<br>` : ''}
            ${invoice.customer.phone ? `${invoice.customer.phone}` : ''}
          </div>
        ` : ''}
      </div>

      <table class="items-table">
        <thead>
          <tr>
            <th>DESCRIPTION</th>
            <th class="text-center">QTY</th>
            <th class="text-right">RATE</th>
            <th class="text-right">AMOUNT</th>
          </tr>
        </thead>
        <tbody>
          ${invoice.items.map((item, index) => `
            <tr>
              <td class="item-description">${item.description}</td>
              <td class="text-center item-qty">${item.quantity}</td>
              <td class="text-right item-rate">${formatCurrency(item.rate)}</td>
              <td class="text-right item-amount">${formatCurrency(item.amount)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="totals">
        <div class="totals-grid">
          <div class="total-row">
            <div class="total-label">SUBTOTAL:</div>
            <div class="total-amount">${formatCurrency(invoice.subtotal)}</div>
          </div>
          <div class="total-row">
            <div class="total-label">GST (15%):</div>
            <div class="total-amount">${formatCurrency(invoice.gst)}</div>
          </div>
        </div>
        
        <div class="final-total">
          <span>TOTAL AMOUNT</span>
          <span>${formatCurrency(invoice.total)}</span>
        </div>
      </div>

      ${invoice.notes ? `
        <div class="notes">
          <h3>NOTES</h3>
          <p>${invoice.notes.replace(/\n/g, '<br>')}</p>
        </div>
      ` : ''}

      <div class="payment-terms">
        <h3>PAYMENT TERMS</h3>
        <p>Payment is due within 30 days of invoice date.</p>
        <p>Please include invoice number <strong>${invoice.invoiceNumber}</strong> with your payment.</p>
        <p>Thank you for choosing Aim Best Mowing for your professional lawn care needs.</p>
      </div>

      <div class="footer">
        <div class="footer-company">AIM BEST MOWING</div>
        <div class="footer-services">PROFESSIONAL LAWN CARE SERVICES</div>
        <div class="footer-contact">0800 467 856 | INFO@AIMBESTMOWING.COM</div>
      </div>
    </div>
  `;
}

// Generate CSS styles for printing with professional design
function getPrintStyles(): string {
  return `
    <style>
      body {
        font-family: 'Helvetica Neue', Arial, sans-serif;
        margin: 0;
        padding: 20px;
        color: #111827;
        line-height: 1.6;
        font-size: 14px;
        background: #ffffff;
      }
      
      .print-container {
        max-width: 800px;
        margin: 0 auto;
        background: white;
        box-shadow: 0 0 20px rgba(0,0,0,0.05);
        border-radius: 8px;
        overflow: hidden;
      }
      
      .header {
        background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
        color: white;
        padding: 30px;
        position: relative;
        overflow: hidden;
      }
      
      .header::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, #16a34a, #22c55e, #16a34a);
      }
      
      .company-info {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 30px;
      }
      
      .company-details {
        flex: 1;
      }
      
      .company-name {
        font-size: 28px;
        font-weight: 700;
        margin-bottom: 8px;
        text-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }
      
      .company-tagline {
        font-size: 14px;
        opacity: 0.9;
        margin-bottom: 12px;
        font-weight: 300;
      }
      
      .company-contact {
        font-size: 12px;
        opacity: 0.8;
        line-height: 1.4;
      }
      
      .invoice-section {
        text-align: right;
        background: rgba(255,255,255,0.1);
        padding: 20px;
        border-radius: 8px;
        backdrop-filter: blur(10px);
      }
      
      .invoice-title {
        font-size: 32px;
        font-weight: 800;
        margin: 0 0 12px 0;
        letter-spacing: 2px;
      }
      
      .invoice-number {
        background: rgba(255,255,255,0.2);
        padding: 8px 16px;
        border-radius: 6px;
        font-family: 'Courier New', monospace;
        font-weight: 600;
        display: inline-block;
        margin-bottom: 12px;
      }
      
      .invoice-dates {
        font-size: 11px;
        line-height: 1.6;
        opacity: 0.9;
      }
      
      .bill-to {
        margin: 30px 0;
        padding: 25px;
        background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
        border-radius: 12px;
        border: 1px solid #bbf7d0;
        position: relative;
      }
      
      .bill-to::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: #16a34a;
        border-radius: 12px 12px 0 0;
      }
      
      .bill-to h3 {
        font-size: 16px;
        margin: 0 0 15px 0;
        color: #166534;
        font-weight: 600;
      }
      
      .customer-name {
        font-size: 18px;
        font-weight: 700;
        color: #111827;
        margin-bottom: 12px;
      }
      
      .customer-address {
        color: #4b5563;
        line-height: 1.6;
        margin-bottom: 12px;
      }
      
      .customer-contact {
        padding-top: 12px;
        border-top: 1px solid #d1fae5;
        color: #374151;
        font-size: 13px;
        line-height: 1.5;
      }
      
      .items-table {
        width: 100%;
        border-collapse: collapse;
        margin: 30px 0;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 4px 6px rgba(0,0,0,0.05);
      }
      
      .items-table th {
        background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
        color: white;
        padding: 16px 12px;
        text-align: left;
        font-size: 12px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }
      
      .items-table th:first-child {
        border-radius: 12px 0 0 0;
      }
      
      .items-table th:last-child {
        border-radius: 0 12px 0 0;
      }
      
      .items-table td {
        padding: 14px 12px;
        border-bottom: 1px solid #f3f4f6;
        font-size: 13px;
        color: #374151;
      }
      
      .items-table tbody tr:nth-child(even) {
        background-color: #f8fafc;
      }
      
      .items-table tbody tr:hover {
        background-color: #f0fdf4;
      }
      
      .items-table tbody tr:last-child td {
        border-bottom: none;
      }
      
      .text-right {
        text-align: right;
      }
      
      .text-center {
        text-align: center;
      }
      
      .totals {
        margin: 30px 0;
        padding: 25px;
        background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
        border-radius: 12px;
        border: 1px solid #bbf7d0;
      }
      
      .totals-grid {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 12px;
        align-items: center;
      }
      
      .total-row {
        display: contents;
        font-size: 14px;
        color: #374151;
      }
      
      .total-label {
        font-weight: 500;
      }
      
      .total-amount {
        font-weight: 600;
        text-align: right;
      }
      
      .final-total {
        background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        margin-top: 15px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 18px;
        font-weight: 700;
        box-shadow: 0 4px 12px rgba(22, 163, 74, 0.2);
      }
      
      .notes, .payment-terms {
        margin: 25px 0;
        padding: 20px;
        background: #f8fafc;
        border-radius: 12px;
        border-left: 4px solid #16a34a;
      }
      
      .notes h3, .payment-terms h3 {
        font-size: 16px;
        margin: 0 0 12px 0;
        color: #166534;
        font-weight: 600;
      }
      
      .notes p, .payment-terms p {
        margin: 0 0 8px 0;
        font-size: 13px;
        line-height: 1.6;
        color: #475569;
      }
      
      .footer {
        margin-top: 40px;
        padding-top: 20px;
        border-top: 2px solid #f3f4f6;
        text-align: center;
        color: #9ca3af;
        font-size: 11px;
        line-height: 1.5;
      }
      
      .footer-company {
        font-weight: 600;
        color: #16a34a;
        margin-bottom: 4px;
      }
      
      /* Mobile responsive */
      @media screen and (max-width: 768px) {
        body {
          padding: 10px;
          font-size: 13px;
        }
        
        .header {
          padding: 20px;
        }
        
        .company-info {
          flex-direction: column;
          gap: 20px;
        }
        
        .invoice-section {
          text-align: left;
        }
        
        .company-name {
          font-size: 24px;
        }
        
        .invoice-title {
          font-size: 28px;
        }
        
        .items-table th,
        .items-table td {
          padding: 8px 6px;
          font-size: 11px;
        }
        
        .totals-grid {
          gap: 8px;
        }
        
        .final-total {
          font-size: 16px;
          padding: 12px 16px;
        }
      }
      
      /* Print-specific styles */
      @media print {
        body {
          margin: 0;
          padding: 0;
          font-size: 12px;
        }
        
        .print-container {
          max-width: none;
          box-shadow: none;
          border-radius: 0;
        }
        
        .header {
          margin-bottom: 0;
          break-inside: avoid;
        }
        
        .items-table {
          break-inside: avoid;
        }
        
        .totals {
          break-inside: avoid;
        }
        
        .notes, .payment-terms {
          break-inside: avoid;
        }
        
        .footer {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: white;
          padding: 10px 20px;
        }
      }
    </style>
  `;
}
import { formatCurrency, formatDate } from './utils'

// Check if we're in development or production
const isDev = process.env.NODE_ENV === 'development'
const isVercel = process.env.VERCEL === '1'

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

// Server-side PDF generation function using Puppeteer
export async function generateInvoicePDF(invoice: InvoiceData): Promise<Buffer> {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Invoice ${invoice.invoiceNumber}</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          margin: 0;
          padding: 40px;
          color: #111827;
          line-height: 1.6;
          background: white;
        }
        .invoice-container {
          max-width: 800px;
          margin: 0 auto;
          background: white;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 40px;
          padding-bottom: 20px;
          border-bottom: 3px solid #16a34a;
        }
        .company-info {
          flex: 1;
        }
        .company-logo {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .logo-icon {
          width: 48px;
          height: 48px;
          background: #16a34a;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 18px;
        }
        .company-name {
          font-size: 28px;
          font-weight: bold;
          color: #16a34a;
          margin: 0;
        }
        .company-tagline {
          color: #6b7280;
          font-size: 14px;
          margin: 4px 0 0 0;
        }
        .company-details {
          font-size: 14px;
          color: #6b7280;
          line-height: 1.4;
        }
        .invoice-title {
          text-align: right;
          flex: 1;
        }
        .invoice-title h1 {
          font-size: 36px;
          margin: 0 0 16px 0;
          color: #111827;
          font-weight: 700;
        }
        .invoice-details {
          font-size: 14px;
          color: #4b5563;
          text-align: right;
          line-height: 1.6;
        }
        .invoice-number {
          background: #f3f4f6;
          padding: 4px 8px;
          border-radius: 4px;
          font-family: monospace;
          font-weight: bold;
        }
        .bill-to {
          margin: 40px 0;
          background: #f9fafb;
          padding: 24px;
          border-radius: 8px;
          border-left: 4px solid #16a34a;
        }
        .bill-to h3 {
          font-size: 18px;
          margin: 0 0 16px 0;
          color: #111827;
          font-weight: 600;
        }
        .customer-name {
          font-size: 18px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 8px;
        }
        .customer-details {
          font-size: 14px;
          color: #4b5563;
          line-height: 1.5;
        }
        .items-table {
          width: 100%;
          border-collapse: collapse;
          margin: 40px 0;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border-radius: 8px;
          overflow: hidden;
        }
        .items-table th {
          background: #16a34a;
          color: white;
          padding: 16px 12px;
          text-align: left;
          font-size: 14px;
          font-weight: 600;
        }
        .items-table td {
          padding: 16px 12px;
          border-bottom: 1px solid #e5e7eb;
          font-size: 14px;
        }
        .items-table tbody tr:nth-child(even) {
          background: #f9fafb;
        }
        .items-table tbody tr:hover {
          background: #f3f4f6;
        }
        .text-right {
          text-align: right;
        }
        .text-center {
          text-align: center;
        }
        .font-medium {
          font-weight: 500;
        }
        .font-semibold {
          font-weight: 600;
        }
        .totals {
          margin-top: 32px;
          text-align: right;
        }
        .total-row {
          display: flex;
          justify-content: flex-end;
          margin-bottom: 8px;
          font-size: 14px;
        }
        .total-row > div:first-child {
          min-width: 120px;
          text-align: right;
          margin-right: 32px;
          color: #4b5563;
        }
        .total-row > div:last-child {
          min-width: 100px;
          text-align: right;
          font-weight: 600;
          color: #111827;
        }
        .final-total {
          border-top: 2px solid #e5e7eb;
          padding-top: 16px;
          margin-top: 16px;
          font-size: 18px;
          font-weight: 700;
        }
        .final-total > div:last-child {
          color: #16a34a;
          font-size: 20px;
        }
        .notes {
          margin-top: 40px;
          background: #fffbeb;
          border: 1px solid #fbbf24;
          border-radius: 8px;
          padding: 20px;
        }
        .notes-title {
          font-size: 16px;
          font-weight: 600;
          color: #92400e;
          margin-bottom: 12px;
        }
        .notes-text {
          color: #92400e;
          font-size: 14px;
          line-height: 1.5;
        }
        .payment-terms {
          margin-top: 32px;
          background: #dbeafe;
          border: 1px solid #3b82f6;
          border-radius: 8px;
          padding: 20px;
        }
        .payment-terms-title {
          font-size: 16px;
          font-weight: 600;
          color: #1e40af;
          margin-bottom: 12px;
        }
        .payment-terms-text {
          color: #1e40af;
          font-size: 14px;
          line-height: 1.6;
        }
        .status-watermark {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(-45deg);
          font-size: 120px;
          color: rgba(0, 0, 0, 0.05);
          font-weight: bold;
          z-index: -1;
          pointer-events: none;
        }
        @media print {
          body {
            padding: 20px;
          }
          .status-watermark {
            opacity: 0.03;
          }
        }
      </style>
    </head>
    <body>
      <div class="invoice-container">
        ${invoice.status !== 'paid' ? `<div class="status-watermark">${invoice.status.toUpperCase()}</div>` : ''}
        
        <div class="header">
          <div class="company-info">
            <div class="company-logo">
              <div class="logo-icon">ABM</div>
              <div>
                <h1 class="company-name">Aim Best Mowing</h1>
                <p class="company-tagline">Professional Lawn Care Services</p>
              </div>
            </div>
            <div class="company-details">
              New Zealand<br>
              Phone: 0800 467 856<br>
              Email:info@aimbestmowing.com
            </div>
          </div>
          
          <div class="invoice-title">
            <h1>INVOICE</h1>
            <div class="invoice-details">
              <div>Invoice #: <span class="invoice-number">${invoice.invoiceNumber}</span></div>
              <div>Issue Date: ${formatDate(new Date(invoice.issueDate))}</div>
              <div>Due Date: ${formatDate(new Date(invoice.dueDate))}</div>
              ${invoice.paidDate ? `<div>Paid Date: ${formatDate(new Date(invoice.paidDate))}</div>` : ''}
            </div>
          </div>
        </div>

        <div class="bill-to">
          <h3>Bill To:</h3>
          <div class="customer-name">${invoice.customer.name}</div>
          <div class="customer-details">
            ${invoice.customer.address.street}<br>
            ${invoice.customer.address.city}, ${invoice.customer.address.state} ${invoice.customer.address.postcode}<br>
            ${invoice.customer.address.country}
            ${invoice.customer.email ? `<br><br>Email: ${invoice.customer.email}` : ''}
            ${invoice.customer.phone ? `<br>Phone: ${invoice.customer.phone}` : ''}
          </div>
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
                <td class="font-medium">${item.description}</td>
                <td class="text-center">${item.quantity}</td>
                <td class="text-right">${formatCurrency(item.rate)}</td>
                <td class="text-right font-semibold">${formatCurrency(item.amount)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="totals">
          <div class="total-row">
            <div>Subtotal:</div>
            <div>${formatCurrency(invoice.subtotal)}</div>
          </div>
          <div class="total-row">
            <div>GST (15%):</div>
            <div>${formatCurrency(invoice.gst)}</div>
          </div>
          <div class="total-row final-total">
            <div>Total:</div>
            <div>${formatCurrency(invoice.total)}</div>
          </div>
        </div>

        ${invoice.notes ? `
          <div class="notes">
            <div class="notes-title">Notes:</div>
            <div class="notes-text">${invoice.notes}</div>
          </div>
        ` : ''}

        <div class="payment-terms">
          <div class="payment-terms-title">Payment Terms:</div>
          <div class="payment-terms-text">
            • Payment is due within 30 days of invoice date.<br>
            • Please include the invoice number with your payment.<br>
            • Thank you for choosing Aim Best Mowing!
          </div>
        </div>
      </div>
    </body>
    </html>
  `
  
  let browser;
  try {
    // Configure Puppeteer for different environments
    let launchOptions: any;
    
    if (isVercel || process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.VERCEL_ENV) {
      // Vercel/AWS Lambda serverless environment
      console.log('🚀 Running in serverless environment');
      
      const chromium = await import('@sparticuz/chromium');
      const puppeteer = await import('puppeteer-core');
      
      // Configure Chrome for serverless
      launchOptions = {
        args: [
          ...chromium.default.args,
          '--hide-scrollbars',
          '--disable-web-security',
          '--disable-features=VizDisplayCompositor',
        ],
        defaultViewport: chromium.default.defaultViewport,
        executablePath: await chromium.default.executablePath(),
        headless: chromium.default.headless,
        ignoreHTTPSErrors: true,
        ignoreDefaultArgs: ['--disable-extensions'],
      };
      
      console.log('✅ Chromium configured for serverless');
      browser = await puppeteer.default.launch(launchOptions);
    } else {
      // Local development environment
      console.log('🏠 Running in local development');
      const puppeteer = await import('puppeteer');
      
      launchOptions = {
        headless: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-gpu',
          '--no-first-run',
          '--disable-extensions',
          '--disable-background-timer-throttling',
          '--disable-backgrounding-occluded-windows',
          '--disable-renderer-backgrounding'
        ]
      };
      
      browser = await puppeteer.default.launch(launchOptions);
    }
    
    const page = await browser.newPage();
    
    // Set viewport for consistent rendering
    await page.setViewport({ width: 1024, height: 768 });
    
    // Set shorter timeout for Vercel
    const timeout = isVercel ? 15000 : 30000;
    
    // Set the content and wait for it to load
    await page.setContent(htmlContent, { 
      waitUntil: 'networkidle0',
      timeout 
    });
    
    // Generate PDF with optimized settings for serverless
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '0.5in',
        right: '0.5in',
        bottom: '0.5in',
        left: '0.5in'
      },
      timeout
    });
    
    return Buffer.from(pdfBuffer);
    
  } catch (error) {
    console.error('Error generating PDF:', error);
    console.error('Environment info:', {
      isDev,
      isVercel,
      nodeEnv: process.env.NODE_ENV,
      vercelEnv: process.env.VERCEL
    });
    throw new Error(`PDF generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

'use client'

import jsPDF from 'jspdf'

interface Invoice {
  _id: string
  invoiceNumber: string
  customer: {
    _id: string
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
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
  issueDate: string
  dueDate: string
  paidDate?: string
  notes?: string
}

export const generateInvoicePDFWithJsPDF = (invoice: Invoice): void => {
  try {
    const doc = new jsPDF()
    
    // Colors
    const primaryColor = '#16a34a' // Green
    const textColor = '#374151'
    const lightGray = '#f3f4f6'
    
    // Header
    doc.setFillColor(primaryColor)
    doc.rect(0, 0, 210, 40, 'F')
    
    // Company name
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(24)
    doc.setFont('helvetica', 'bold')
    doc.text('Aim Best Mowing', 20, 25)
    
    // Company tagline
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text('Professional Lawn Care Services', 20, 32)
    
    // Reset text color
    doc.setTextColor(textColor)
    
    // Invoice title
    doc.setFontSize(20)
    doc.setFont('helvetica', 'bold')
    doc.text('INVOICE', 160, 25)
    
    // Invoice details
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text(`Invoice #: ${invoice.invoiceNumber}`, 160, 32)
    doc.text(`Issue Date: ${new Date(invoice.issueDate).toLocaleDateString('en-NZ')}`, 160, 37)
    doc.text(`Due Date: ${new Date(invoice.dueDate).toLocaleDateString('en-NZ')}`, 160, 42)
    
    let yPos = 60
    
    // Bill To section
    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text('Bill To:', 20, yPos)
    
    yPos += 10
    doc.setFontSize(11)
    doc.setFont('helvetica', 'bold')
    doc.text(invoice.customer.name, 20, yPos)
    
    yPos += 6
    doc.setFont('helvetica', 'normal')
    doc.text(invoice.customer.address.street, 20, yPos)
    
    yPos += 6
    doc.text(`${invoice.customer.address.city}, ${invoice.customer.address.state}`, 20, yPos)
    
    yPos += 6
    doc.text(invoice.customer.address.postcode, 20, yPos)
    
    yPos += 6
    doc.text(invoice.customer.address.country, 20, yPos)
    
    if (invoice.customer.email) {
      yPos += 6
      doc.text(`Email: ${invoice.customer.email}`, 20, yPos)
    }
    
    if (invoice.customer.phone) {
      yPos += 6
      doc.text(`Phone: ${invoice.customer.phone}`, 20, yPos)
    }
    
    yPos += 20
    
    // Items table header
    doc.setFillColor(lightGray)
    doc.rect(20, yPos - 5, 170, 10, 'F')
    
    doc.setTextColor(textColor)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.text('Description', 25, yPos)
    doc.text('Qty', 120, yPos)
    doc.text('Rate', 140, yPos)
    doc.text('Amount', 170, yPos)
    
    yPos += 15
    
    // Items
    doc.setFont('helvetica', 'normal')
    invoice.items.forEach((item, index) => {
      if (yPos > 250) {
        doc.addPage()
        yPos = 20
      }
      
      // Alternating row colors
      if (index % 2 === 0) {
        doc.setFillColor(255, 255, 255)
      } else {
        doc.setFillColor(248, 250, 252)
      }
      doc.rect(20, yPos - 5, 170, 10, 'F')
      
      doc.setTextColor(textColor)
      doc.setFontSize(9)
      doc.text(item.description, 25, yPos)
      doc.text(item.quantity.toString(), 120, yPos)
      doc.text(`$${item.rate.toFixed(2)}`, 140, yPos)
      doc.text(`$${item.amount.toFixed(2)}`, 170, yPos)
      
      yPos += 10
    })
    
    yPos += 10
    
    // Totals
    const totalsX = 140
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text('Subtotal:', totalsX, yPos)
    doc.text(`$${invoice.subtotal.toFixed(2)}`, 170, yPos)
    
    yPos += 8
    doc.text('GST (15%):', totalsX, yPos)
    doc.text(`$${invoice.gst.toFixed(2)}`, 170, yPos)
    
    yPos += 8
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.text('Total:', totalsX, yPos)
    doc.text(`$${invoice.total.toFixed(2)}`, 170, yPos)
    
    yPos += 20
    
    // Notes
    if (invoice.notes) {
      doc.setFontSize(10)
      doc.setFont('helvetica', 'bold')
      doc.text('Notes:', 20, yPos)
      
      yPos += 8
      doc.setFont('helvetica', 'normal')
      const notesLines = doc.splitTextToSize(invoice.notes, 170)
      doc.text(notesLines, 20, yPos)
      yPos += notesLines.length * 5
    }
    
    yPos += 15
    
    // Payment terms
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.text('Payment Terms:', 20, yPos)
    yPos += 6
    doc.text('Payment is due within 30 days of invoice date.', 20, yPos)
    yPos += 5
    doc.text('Please include the invoice number with your payment.', 20, yPos)
    yPos += 5
    doc.text('Thank you for your business!', 20, yPos)
    
    // Footer
    doc.setFontSize(8)
    doc.setTextColor(128, 128, 128)
    doc.text('Aim Best Mowing - Professional Lawn Care Services', 20, 285)
    doc.text('Phone: 0800 467 856 | Email: info@aimbestmowing.co.nz', 20, 290)
    
    // Save the PDF
    doc.save(`invoice-${invoice.invoiceNumber}.pdf`)
    
  } catch (error) {
    console.error('Error generating PDF:', error)
    throw error
  }
}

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
    const primaryColor = [22, 163, 74] // Green RGB
    const textColor = [55, 65, 81] // Gray RGB
    const lightGray = [243, 244, 246] // Light gray RGB
    
    // Header with gradient effect
    doc.setFillColor(...primaryColor)
    doc.rect(0, 0, 210, 50, 'F')
    
    // White border
    doc.setDrawColor(255, 255, 255)
    doc.setLineWidth(0.5)
    doc.rect(0.5, 0.5, 209, 49, 'S')
    
    // Company logo area
    doc.setFillColor(255, 255, 255, 0.2)
    doc.circle(30, 25, 12, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('ABM', 25, 29)
    
    // Company name
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(22)
    doc.setFont('helvetica', 'bold')
    doc.text('Aim Best Mowing', 50, 25)
    
    // Company tagline
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.text('Professional Lawn Care Services', 50, 32)
    
    // Contact info
    doc.setFontSize(8)
    doc.text('Phone: 0800 467 856 | Email: info@aimbestmowing.co.nz', 50, 38)
    
    // Invoice title and details
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(28)
    doc.setFont('helvetica', 'bold')
    doc.text('INVOICE', 150, 20)
    
    // Invoice details box
    doc.setFillColor(255, 255, 255, 0.15)
    doc.rect(150, 25, 55, 20, 'F')
    
    doc.setFontSize(9)
    doc.setFont('helvetica', 'bold')
    doc.text(`# ${invoice.invoiceNumber}`, 155, 30)
    
    doc.setFont('helvetica', 'normal')
    doc.text(`Issue: ${new Date(invoice.issueDate).toLocaleDateString('en-NZ')}`, 155, 35)
    doc.text(`Due: ${new Date(invoice.dueDate).toLocaleDateString('en-NZ')}`, 155, 40)
    
    let yPos = 65
    
    // Reset text color
    doc.setTextColor(...textColor)
    
    // Bill To section with background
    doc.setFillColor(...lightGray)
    doc.rect(20, yPos - 5, 170, 35, 'F')
    
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('Bill To:', 25, yPos)
    
    yPos += 8
    doc.setFontSize(11)
    doc.setFont('helvetica', 'bold')
    doc.text(invoice.customer.name, 25, yPos)
    
    yPos += 6
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    doc.text(invoice.customer.address.street, 25, yPos)
    
    yPos += 4
    doc.text(`${invoice.customer.address.city}, ${invoice.customer.address.state}`, 25, yPos)
    
    yPos += 4
    doc.text(`${invoice.customer.address.postcode}, ${invoice.customer.address.country}`, 25, yPos)
    
    if (invoice.customer.email) {
      yPos += 4
      doc.text(`Email: ${invoice.customer.email}`, 25, yPos)
    }
    
    if (invoice.customer.phone) {
      yPos += 4
      doc.text(`Phone: ${invoice.customer.phone}`, 25, yPos)
    }
    
    yPos += 25
    
    // Items table header
    doc.setFillColor(...primaryColor)
    doc.rect(20, yPos - 5, 170, 12, 'F')
    
    doc.setTextColor(255, 255, 255)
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
      if (yPos > 220) {
        doc.addPage()
        yPos = 30
      }
      
      // Alternating row colors
      if (index % 2 === 0) {
        doc.setFillColor(255, 255, 255)
      } else {
        doc.setFillColor(249, 250, 251)
      }
      doc.rect(20, yPos - 5, 170, 10, 'F')
      
      doc.setTextColor(...textColor)
      doc.setFontSize(9)
      
      // Wrap long descriptions
      const descLines = doc.splitTextToSize(item.description, 85)
      doc.text(descLines, 25, yPos)
      
      doc.text(item.quantity.toString(), 120, yPos)
      doc.text(`$${item.rate.toFixed(2)}`, 140, yPos)
      doc.text(`$${item.amount.toFixed(2)}`, 170, yPos)
      
      yPos += Math.max(10, descLines.length * 4)
    })
    
    yPos += 15
    
    // Totals section with background
    doc.setFillColor(...lightGray)
    doc.rect(20, yPos - 5, 170, 25, 'F')
    
    const totalsX = 140
    doc.setTextColor(...textColor)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text('Subtotal:', totalsX, yPos)
    doc.text(`$${invoice.subtotal.toFixed(2)}`, 170, yPos)
    
    yPos += 8
    doc.text('GST (15%):', totalsX, yPos)
    doc.text(`$${invoice.gst.toFixed(2)}`, 170, yPos)
    
    yPos += 8
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(14)
    doc.setFillColor(...primaryColor)
    doc.setTextColor(255, 255, 255)
    doc.rect(totalsX - 5, yPos - 8, 75, 8, 'F')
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

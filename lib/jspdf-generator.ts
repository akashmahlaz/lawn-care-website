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
    
    // Ultra-professional color palette with green theme
    const primaryGreen: [number, number, number] = [22, 163, 74] // Professional green
    const darkGreen: [number, number, number] = [21, 128, 61] // Darker green
    const lightGreen: [number, number, number] = [240, 253, 244] // Very light green
    const darkGray: [number, number, number] = [17, 24, 39] // Almost black
    const mediumGray: [number, number, number] = [55, 65, 81] // Dark gray
    const lightGray: [number, number, number] = [243, 244, 246] // Very light gray
    const subtleGray: [number, number, number] = [249, 250, 251] // Subtle background
    const borderColor: [number, number, number] = [229, 231, 235] // Border gray
    
    // Page setup
    const margin = 25
    const pageWidth = 210
    const contentWidth = pageWidth - (margin * 2)
    
    // Professional header with clean modern design
    doc.setFillColor(...primaryGreen)
    doc.rect(0, 0, pageWidth, 35, 'F')
    
    // Company logo area with modern styling
    doc.setFillColor(255, 255, 255)
    doc.roundedRect(margin, 12, 12, 12, 2, 2, 'F')
    doc.setTextColor(...darkGreen)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    doc.text('ABM', margin + 3.5, 19.5)
    
    // Company name with modern typography
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(18)
    doc.setFont('helvetica', 'bold')
    doc.text('AIM BEST MOWING', margin + 18, 18)
    
    doc.setFontSize(7)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(255, 255, 255)
    doc.text('PROFESSIONAL LAWN CARE SERVICES', margin + 18, 22)
    doc.text('NEW ZEALAND | 0800 467 856 | INFO@AIMBESTMOWING.COM', margin + 18, 26)
    
    // Modern invoice section
    const invoiceX = 135
    doc.setFillColor(255, 255, 255)
    doc.roundedRect(invoiceX, 8, 55, 20, 2, 2, 'F')
    
    doc.setTextColor(...primaryGreen)
    doc.setFontSize(20)
    doc.setFont('helvetica', 'bold')
    doc.text('INVOICE', invoiceX + 4, 16)
    
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...darkGray)
    doc.text(`# ${invoice.invoiceNumber}`, invoiceX + 4, 21)
    
    doc.setFontSize(6)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(...mediumGray)
    doc.text(`ISSUED: ${new Date(invoice.issueDate).toLocaleDateString('en-NZ')}`, invoiceX + 4, 24.5)
    doc.text(`DUE: ${new Date(invoice.dueDate).toLocaleDateString('en-NZ')}`, invoiceX + 4, 26.5)
    
    let yPos = 50
    
    // Modern "Bill To" section
    doc.setFillColor(...subtleGray)
    doc.roundedRect(margin, yPos, contentWidth, 30, 2, 2, 'F')
    
    doc.setDrawColor(...borderColor)
    doc.setLineWidth(0.3)
    doc.roundedRect(margin, yPos, contentWidth, 30, 2, 2, 'S')
    
    doc.setTextColor(...primaryGreen)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'bold')
    doc.text('BILL TO', margin + 4, yPos + 6)
    
    yPos += 10
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...darkGray)
    doc.text(invoice.customer.name.toUpperCase(), margin + 4, yPos)
    
    yPos += 5
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.setTextColor(...mediumGray)
    
    doc.text(invoice.customer.address.street, margin + 4, yPos)
    yPos += 4
    doc.text(`${invoice.customer.address.city}, ${invoice.customer.address.state} ${invoice.customer.address.postcode}`, margin + 4, yPos)
    yPos += 4
    doc.text(invoice.customer.address.country.toUpperCase(), margin + 4, yPos)
    
    // Contact info in right column
    if (invoice.customer.email || invoice.customer.phone) {
      let contactY = yPos - 12
      doc.setTextColor(...primaryGreen)
      doc.setFontSize(7)
      doc.setFont('helvetica', 'bold')
      doc.text('CONTACT', margin + 100, contactY)
      
      contactY += 4
      doc.setTextColor(...mediumGray)
      doc.setFont('helvetica', 'normal')
      if (invoice.customer.email) {
        doc.text(invoice.customer.email, margin + 100, contactY)
        contactY += 3
      }
      if (invoice.customer.phone) {
        doc.text(invoice.customer.phone, margin + 100, contactY)
      }
    }
    
    yPos += 15
    
    // Ultra-professional items table
    const tableY = yPos
    const colWidths = [80, 18, 25, 27]
    const colX = [margin, margin + colWidths[0], margin + colWidths[0] + colWidths[1], margin + colWidths[0] + colWidths[1] + colWidths[2]]
    
    // Table header with modern gradient
    doc.setFillColor(...primaryGreen)
    doc.roundedRect(margin, yPos, contentWidth, 10, 1, 1, 'F')
    
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(7)
    doc.setFont('helvetica', 'bold')
    doc.text('DESCRIPTION', colX[0] + 2, yPos + 6)
    doc.text('QTY', colX[1] + colWidths[1]/2, yPos + 6, { align: 'center' })
    doc.text('RATE', colX[2] + colWidths[2] - 2, yPos + 6, { align: 'right' })
    doc.text('AMOUNT', colX[3] + colWidths[3] - 2, yPos + 6, { align: 'right' })
    
    yPos += 12
    
    // Table items with premium styling
    doc.setFont('helvetica', 'normal')
    let totalItemsHeight = 0
    
    invoice.items.forEach((item, index) => {
      if (yPos > 240) {
        doc.addPage()
        yPos = 30
      }
      
      const rowHeight = 10
      
      // Subtle alternating colors
      if (index % 2 === 0) {
        doc.setFillColor(255, 255, 255)
      } else {
        doc.setFillColor(...subtleGray)
      }
      
      doc.roundedRect(margin, yPos - 2, contentWidth, rowHeight, 0.5, 0.5, 'F')
      
      // Subtle row separator
      if (index > 0) {
        doc.setDrawColor(...borderColor)
        doc.setLineWidth(0.1)
        doc.line(margin + 2, yPos - 2, margin + contentWidth - 2, yPos - 2)
      }
      
      doc.setTextColor(...darkGray)
      doc.setFontSize(7)
      
      // Description with better formatting
      const descLines = doc.splitTextToSize(item.description, colWidths[0] - 4)
      doc.setFont('helvetica', 'normal')
      doc.text(descLines, colX[0] + 2, yPos + 2)
      
      // Centered quantity
      doc.text(item.quantity.toString(), colX[1] + colWidths[1]/2, yPos + 2, { align: 'center' })
      
      // Right-aligned amounts with better formatting
      doc.text(`$${item.rate.toFixed(2)}`, colX[2] + colWidths[2] - 2, yPos + 2, { align: 'right' })
      
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(...primaryGreen)
      doc.text(`$${item.amount.toFixed(2)}`, colX[3] + colWidths[3] - 2, yPos + 2, { align: 'right' })
      
      yPos += rowHeight
      totalItemsHeight += rowHeight
    })
    
    yPos += 8
    
    // Premium totals section
    const totalsX = margin + contentWidth - 60
    const totalsWidth = 60
    
    // Background with subtle border
    doc.setFillColor(...subtleGray)
    doc.roundedRect(totalsX - 2, yPos - 2, totalsWidth, 25, 2, 2, 'F')
    doc.setDrawColor(...borderColor)
    doc.setLineWidth(0.3)
    doc.roundedRect(totalsX - 2, yPos - 2, totalsWidth, 25, 2, 2, 'S')
    
    doc.setTextColor(...mediumGray)
    doc.setFontSize(7)
    doc.setFont('helvetica', 'normal')
    
    // Subtotal
    doc.text('SUBTOTAL', totalsX, yPos + 2)
    doc.text(`$${invoice.subtotal.toFixed(2)}`, totalsX + totalsWidth - 8, yPos + 2, { align: 'right' })
    
    yPos += 5
    doc.text('GST (15%)', totalsX, yPos + 2)
    doc.text(`$${invoice.gst.toFixed(2)}`, totalsX + totalsWidth - 8, yPos + 2, { align: 'right' })
    
    yPos += 7
    
    // Total with premium styling
    doc.setFillColor(...primaryGreen)
    doc.roundedRect(totalsX - 1, yPos, totalsWidth - 2, 8, 1, 1, 'F')
    
    doc.setTextColor(255, 255, 255)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9)
    doc.text('TOTAL', totalsX + 1, yPos + 5)
    doc.text(`$${invoice.total.toFixed(2)}`, totalsX + totalsWidth - 9, yPos + 5, { align: 'right' })
    
    yPos += 20
    
    // Professional notes section
    if (invoice.notes) {
      doc.setFillColor(...lightGray)
      const notesLines = doc.splitTextToSize(invoice.notes, contentWidth - 8)
      const notesHeight = Math.max(12, notesLines.length * 3 + 8)
      
      doc.roundedRect(margin, yPos, contentWidth, notesHeight, 2, 2, 'F')
      doc.setDrawColor(...borderColor)
      doc.setLineWidth(0.3)
      doc.roundedRect(margin, yPos, contentWidth, notesHeight, 2, 2, 'S')
      
      doc.setTextColor(...primaryGreen)
      doc.setFontSize(8)
      doc.setFont('helvetica', 'bold')
      doc.text('NOTES', margin + 3, yPos + 6)
      
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(7)
      doc.setTextColor(...mediumGray)
      doc.text(notesLines, margin + 3, yPos + 10)
      
      yPos += notesHeight + 8
    }
    
    // Professional payment terms
    if (yPos > 250) {
      doc.addPage()
      yPos = 30
    }
    
    doc.setFillColor(248, 250, 252)
    doc.roundedRect(margin, yPos, contentWidth, 18, 2, 2, 'F')
    doc.setDrawColor(...borderColor)
    doc.setLineWidth(0.3)
    doc.roundedRect(margin, yPos, contentWidth, 18, 2, 2, 'S')
    
    doc.setTextColor(...primaryGreen)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    doc.text('PAYMENT TERMS', margin + 3, yPos + 6)
    
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(6)
    doc.setTextColor(...mediumGray)
    doc.text('Payment is due within 30 days of invoice date. Please include invoice number with payment.', margin + 3, yPos + 10)
    doc.text('Thank you for choosing Aim Best Mowing for your professional lawn care needs.', margin + 3, yPos + 13)
    
    // Ultra-clean footer
    const footerY = 275
    doc.setDrawColor(...borderColor)
    doc.setLineWidth(0.2)
    doc.line(margin, footerY, margin + contentWidth, footerY)
    
    doc.setFontSize(5)
    doc.setTextColor(...mediumGray)
    doc.setFont('helvetica', 'normal')
    doc.text('AIM BEST MOWING', margin, footerY + 4)
    doc.text('PROFESSIONAL LAWN CARE SERVICES', margin, footerY + 7)
    
    doc.text('0800 467 856', margin + contentWidth - 25, footerY + 4)
    doc.text('INFO@AIMBESTMOWING.COM', margin + contentWidth - 35, footerY + 7)
    
    // Professional filename
    const cleanCustomerName = invoice.customer.name.replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '-')
    const filename = `AIM-${invoice.invoiceNumber}-${cleanCustomerName}.pdf`
    doc.save(filename)
    
  } catch (error) {
    console.error('Error generating professional PDF:', error)
    throw error
  }
}

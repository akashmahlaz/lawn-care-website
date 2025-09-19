import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { Invoice } from '@/lib/models'
import { sendEmail, generateInvoiceEmailHTML } from '@/lib/email-service'

// POST /api/invoices/[id]/email - Send invoice via email
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB()
    
    const { id } = await params
    const invoice = await Invoice.findById(id).populate('customer')
    
    if (!invoice) {
      return NextResponse.json(
        { error: 'Invoice not found' },
        { status: 404 }
      )
    }
    
    const customer = invoice.customer as any
    
    if (!customer.email) {
      return NextResponse.json(
        { error: 'Customer email not found' },
        { status: 400 }
      )
    }
    
    // Generate email content
    const emailHTML = generateInvoiceEmailHTML({
      invoiceNumber: invoice.invoiceNumber,
      customer: {
        name: customer.name,
        email: customer.email
      },
      issueDate: invoice.issueDate,
      dueDate: invoice.dueDate,
      total: invoice.total,
      items: invoice.items,
      notes: invoice.notes
    })
    
    // Send email
    const emailSent = await sendEmail({
      from: 'info@aimbestmowing.co.nz',
      to: customer.email,
      subject: `Invoice ${invoice.invoiceNumber} from Aim Best Mowing`,
      html: emailHTML
    })
    
    if (!emailSent) {
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 }
      )
    }
    
    // Update invoice status to 'sent' if it was 'draft'
    if (invoice.status === 'draft') {
      await Invoice.findByIdAndUpdate(id, { status: 'sent' })
    }
    
    return NextResponse.json({ 
      message: `Invoice ${invoice.invoiceNumber} sent successfully to ${customer.email}`,
      emailSent: true
    })
    
  } catch (error) {
    console.error('Error sending invoice email:', error)
    return NextResponse.json(
      { error: 'Failed to send invoice email' },
      { status: 500 }
    )
  }
}
import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { Invoice } from '@/lib/models'
import { sendEmail, generateInvoiceEmailHTML } from '@/lib/email-service'
import { generateInvoicePDF } from '@/lib/pdf-generator'

// POST /api/invoices/[id]/email - Send invoice via email
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  let invoiceId: string | undefined;
  
  try {
    await connectDB()
    
    const { id } = await params
    invoiceId = id;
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
    
    console.log(`🚀 Generating PDF and sending email for invoice ${invoice.invoiceNumber}...`)
    
    // Generate PDF attachment
    let pdfBuffer: Buffer | undefined;
    try {
      pdfBuffer = await generateInvoicePDF(invoice);
      console.log(`✅ PDF generated successfully (${pdfBuffer.length} bytes)`);
    } catch (pdfError) {
      console.error('⚠️  PDF generation failed, sending email without attachment:', pdfError);
      // Continue without PDF attachment
    }
    
    // Generate email content with download link
    const emailHTML = generateInvoiceEmailHTML({
      _id: invoice._id,
      invoiceNumber: invoice.invoiceNumber,
      customer: {
        name: customer.name,
        email: customer.email
      },
      issueDate: invoice.issueDate,
      dueDate: invoice.dueDate,
      total: invoice.total,
      subtotal: invoice.subtotal,
      gst: invoice.gst,
      items: invoice.items,
      notes: invoice.notes
    }, true) // true = include download link
    
    // Send email with PDF attachment
    const emailSent = await sendEmail({
      from: process.env.EMAIL_FROM || 'info@aimbestmowing.com',
      to: customer.email,
      subject: `Invoice ${invoice.invoiceNumber} from Aim Best Mowing`,
      html: emailHTML,
      pdfBuffer: pdfBuffer,
      invoiceNumber: invoice.invoiceNumber
    })
    
    if (!emailSent) {
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 }
      )
    }
    
    // Update invoice status to 'sent' if it was 'draft'
    if (invoice.status === 'draft') {
      await Invoice.findByIdAndUpdate(id, { 
        status: 'sent',
        sentDate: new Date()
      })
    }
    
    const attachmentInfo = pdfBuffer ? ' with PDF attachment' : ' (PDF attachment failed)'
    
    return NextResponse.json({ 
      message: `Invoice ${invoice.invoiceNumber} sent successfully to ${customer.email}${attachmentInfo}`,
      emailSent: true,
      pdfAttached: !!pdfBuffer
    })
    
  } catch (error) {
    console.error('Error sending invoice email:', error);
    console.error('Error details:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : 'No stack trace',
      invoiceId
    });
    return NextResponse.json(
      { 
        error: 'Failed to send invoice email', 
        details: error instanceof Error ? error.message : 'Unknown error' 
      },
      { status: 500 }
    );
  }
}
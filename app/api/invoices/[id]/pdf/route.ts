import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { Invoice } from '@/lib/models'
import { generateInvoicePDF } from '@/lib/pdf-generator'

// GET /api/invoices/[id]/pdf - Generate and download PDF
export async function GET(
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
    
    // Generate actual PDF using Puppeteer
    const pdfBuffer = await generateInvoicePDF(invoice)
    
    // Return PDF file with proper download headers
    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="invoice-${invoice.invoiceNumber}.pdf"`,
        'Cache-Control': 'no-cache'
      }
    })
    
  } catch (error) {
    console.error('Error in PDF route:', error);
    console.error('Error details:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : 'No stack trace',
      invoiceId,
      environment: {
        VERCEL: process.env.VERCEL,
        VERCEL_ENV: process.env.VERCEL_ENV,
        NODE_ENV: process.env.NODE_ENV
      }
    });
    
    // Return more detailed error for debugging
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    const isTimeoutError = errorMessage.includes('timeout') || errorMessage.includes('TimeoutError');
    const isMemoryError = errorMessage.includes('memory') || errorMessage.includes('OOM');
    
    let userFriendlyMessage = 'Failed to generate PDF';
    if (isTimeoutError) {
      userFriendlyMessage = 'PDF generation timed out. Please try again.';
    } else if (isMemoryError) {
      userFriendlyMessage = 'PDF generation failed due to memory constraints.';
    }
    
    return NextResponse.json(
      { 
        error: userFriendlyMessage, 
        details: process.env.NODE_ENV === 'development' ? errorMessage : undefined,
        type: isTimeoutError ? 'timeout' : isMemoryError ? 'memory' : 'general'
      },
      { status: 500 }
    );
  }
}
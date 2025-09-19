import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { Invoice, Customer } from '@/lib/models'
import { calculateInvoiceSubtotal, calculateGST, calculateInvoiceTotal } from '@/lib/utils'

// GET /api/invoices/[id] - Get specific invoice
export async function GET(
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
    
    return NextResponse.json({ invoice })
  } catch (error) {
    console.error('Error fetching invoice:', error)
    return NextResponse.json(
      { error: 'Failed to fetch invoice' },
      { status: 500 }
    )
  }
}

// PUT /api/invoices/[id] - Update specific invoice
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB()
    
    const { id } = await params
    const body = await request.json()
    const { customerId, items, notes, issueDate, dueDate, status } = body
    
    const existingInvoice = await Invoice.findById(id)
    if (!existingInvoice) {
      return NextResponse.json(
        { error: 'Invoice not found' },
        { status: 404 }
      )
    }
    
    // Validate required fields
    if (!customerId || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Customer and items are required' },
        { status: 400 }
      )
    }
    
    // Check if customer exists
    const customer = await Customer.findById(customerId)
    if (!customer) {
      return NextResponse.json(
        { error: 'Customer not found' },
        { status: 404 }
      )
    }
    
    // Calculate totals
    const subtotal = calculateInvoiceSubtotal(items)
    const gst = calculateGST(subtotal)
    const total = calculateInvoiceTotal(subtotal, gst)
    
    const updatedInvoice = await Invoice.findByIdAndUpdate(
      id,
      {
        customer: customerId,
        items,
        subtotal,
        gst,
        total,
        status: status || existingInvoice.status,
        issueDate: new Date(issueDate),
        dueDate: new Date(dueDate),
        notes,
        ...(status === 'paid' && !existingInvoice.paidDate ? { paidDate: new Date() } : {})
      },
      { new: true }
    ).populate('customer')
    
    return NextResponse.json({ 
      message: 'Invoice updated successfully',
      invoice: updatedInvoice 
    })
    
  } catch (error) {
    console.error('Error updating invoice:', error)
    return NextResponse.json(
      { error: 'Failed to update invoice' },
      { status: 500 }
    )
  }
}

// DELETE /api/invoices/[id] - Delete specific invoice
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB()
    
    const { id } = await params
    const existingInvoice = await Invoice.findById(id)
    if (!existingInvoice) {
      return NextResponse.json(
        { error: 'Invoice not found' },
        { status: 404 }
      )
    }
    
    await Invoice.findByIdAndDelete(id)
    
    return NextResponse.json({ 
      message: 'Invoice deleted successfully' 
    })
    
  } catch (error) {
    console.error('Error deleting invoice:', error)
    return NextResponse.json(
      { error: 'Failed to delete invoice' },
      { status: 500 }
    )
  }
}
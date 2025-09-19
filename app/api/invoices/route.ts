import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { Invoice, Customer } from '@/lib/models'
import { generateInvoiceNumber, calculateInvoiceSubtotal, calculateGST, calculateInvoiceTotal } from '@/lib/utils'

// GET /api/invoices - Get all invoices
export async function GET(request: NextRequest) {
  try {
    await connectDB()
    
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const search = searchParams.get('search')
    
    let query: any = {}
    
    // Filter by status
    if (status && status !== 'all') {
      query.status = status
    }
    
    let invoices = await Invoice.find(query)
      .populate('customer')
      .sort({ createdAt: -1 })
    
    // Filter by search term
    if (search) {
      const searchLower = search.toLowerCase()
      invoices = invoices.filter(invoice => 
        invoice.invoiceNumber.toLowerCase().includes(searchLower) ||
        (invoice.customer as any).name.toLowerCase().includes(searchLower) ||
        (invoice.customer as any).email.toLowerCase().includes(searchLower)
      )
    }
    
    return NextResponse.json({ invoices })
  } catch (error) {
    console.error('Error fetching invoices:', error)
    return NextResponse.json(
      { error: 'Failed to fetch invoices' },
      { status: 500 }
    )
  }
}

// POST /api/invoices - Create new invoice
export async function POST(request: NextRequest) {
  try {
    await connectDB()
    
    const body = await request.json()
    const { customerId, items, notes, issueDate, dueDate } = body
    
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
    
    // Process items and ensure each has an id
    const processedItems = items.map((item: any) => ({
      id: item.id || Date.now().toString() + Math.random().toString(36).substr(2, 9),
      description: item.description,
      quantity: item.quantity,
      rate: item.rate,
      amount: item.amount
    }))
    
    // Calculate totals
    const subtotal = calculateInvoiceSubtotal(processedItems)
    const gst = calculateGST(subtotal)
    const total = calculateInvoiceTotal(subtotal, gst)
    
    const invoice = new Invoice({
      invoiceNumber: generateInvoiceNumber(),
      customer: customerId,
      items: processedItems,
      subtotal,
      gst,
      total,
      status: 'draft',
      issueDate: new Date(issueDate),
      dueDate: new Date(dueDate),
      notes
    })
    
    await invoice.save()
    await invoice.populate('customer')
    
    return NextResponse.json({ 
      message: 'Invoice created successfully',
      invoice 
    }, { status: 201 })
    
  } catch (error) {
    console.error('Error creating invoice:', error)
    return NextResponse.json(
      { error: 'Failed to create invoice' },
      { status: 500 }
    )
  }
}
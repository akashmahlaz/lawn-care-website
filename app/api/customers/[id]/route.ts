import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { Customer, Invoice } from '@/lib/models'

// GET /api/customers/[id] - Get individual customer
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB()
    const { id } = await params
    const customer = await Customer.findById(id)
    
    if (!customer) {
      return NextResponse.json(
        { error: 'Customer not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({ customer })
  } catch (error) {
    console.error('Error fetching customer:', error)
    return NextResponse.json(
      { error: 'Failed to fetch customer' },
      { status: 500 }
    )
  }
}

// PUT /api/customers/[id] - Update customer
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB()
    const { id } = await params
    const body = await request.json()
    const { name, email, phone, address } = body
    
    // Validate required fields
    if (!name || !email || !address) {
      return NextResponse.json(
        { error: 'Name, email, and address are required' },
        { status: 400 }
      )
    }
    
    // Check if another customer with this email exists (excluding current customer)
    const existingCustomer = await Customer.findOne({ 
      email, 
      _id: { $ne: id } 
    })
    if (existingCustomer) {
      return NextResponse.json(
        { error: 'Another customer with this email already exists' },
        { status: 409 }
      )
    }
    
    const customer = await Customer.findByIdAndUpdate(
      id,
      { name, email, phone, address },
      { new: true, runValidators: true }
    )
    
    if (!customer) {
      return NextResponse.json(
        { error: 'Customer not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({ 
      message: 'Customer updated successfully',
      customer 
    })
    
  } catch (error) {
    console.error('Error updating customer:', error)
    return NextResponse.json(
      { error: 'Failed to update customer' },
      { status: 500 }
    )
  }
}

// DELETE /api/customers/[id] - Delete customer
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB()
    
    const { id } = await params
    // Check if customer has any invoices
    const invoiceCount = await Invoice.countDocuments({ customer: id })
    if (invoiceCount > 0) {
      return NextResponse.json(
        { error: `Cannot delete customer. They have ${invoiceCount} associated invoice(s). Please delete or reassign the invoices first.` },
        { status: 400 }
      )
    }
    
    const customer = await Customer.findByIdAndDelete(id)
    
    if (!customer) {
      return NextResponse.json(
        { error: 'Customer not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({ 
      message: 'Customer deleted successfully' 
    })
    
  } catch (error) {
    console.error('Error deleting customer:', error)
    return NextResponse.json(
      { error: 'Failed to delete customer' },
      { status: 500 }
    )
  }
}
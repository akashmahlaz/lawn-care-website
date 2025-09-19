import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { Customer } from '@/lib/models'

// GET /api/customers - Get all customers
export async function GET() {
  try {
    await connectDB()
    const customers = await Customer.find({}).sort({ createdAt: -1 })
    return NextResponse.json({ customers })
  } catch (error) {
    console.error('Error fetching customers:', error)
    return NextResponse.json(
      { error: 'Failed to fetch customers' },
      { status: 500 }
    )
  }
}

// POST /api/customers - Create new customer
export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const body = await request.json()
    const { name, email, phone, address } = body
    
    // Validate required fields
    if (!name || !email || !address) {
      return NextResponse.json(
        { error: 'Name, email, and address are required' },
        { status: 400 }
      )
    }
    
    // Check if customer with email already exists
    const existingCustomer = await Customer.findOne({ email })
    if (existingCustomer) {
      return NextResponse.json(
        { error: 'Customer with this email already exists' },
        { status: 409 }
      )
    }
    
    const customer = new Customer({
      name,
      email,
      phone,
      address
    })
    
    await customer.save()
    
    return NextResponse.json({ 
      message: 'Customer created successfully',
      customer 
    }, { status: 201 })
    
  } catch (error) {
    console.error('Error creating customer:', error)
    return NextResponse.json(
      { error: 'Failed to create customer' },
      { status: 500 }
    )
  }
}
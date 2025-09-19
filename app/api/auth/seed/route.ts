import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { User } from '@/lib/models'

export async function POST(request: NextRequest) {
  try {
    await connectDB()
    
    // Check if any admin user already exists
    const existingAdmin = await User.findOne({ role: 'admin' })
    
    if (existingAdmin) {
      return NextResponse.json(
        { error: 'Admin user already exists' },
        { status: 400 }
      )
    }

    // Create default admin user
    const adminUser = new User({
      email: 'admin@aimbestmowing.co.nz',
      password: 'admin123', // This will be hashed by the pre-save hook
      name: 'Administrator',
      role: 'admin',
      isActive: true
    })

    await adminUser.save()

    return NextResponse.json({ 
      success: true,
      message: 'Admin user created successfully',
      user: {
        email: adminUser.email,
        name: adminUser.name,
        role: adminUser.role
      }
    })
    
  } catch (error) {
    console.error('Seed error:', error)
    return NextResponse.json(
      { error: 'Failed to create admin user' },
      { status: 500 }
    )
  }
}
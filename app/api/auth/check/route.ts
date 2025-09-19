import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import connectDB from '@/lib/mongodb'
import { User } from '@/lib/models'

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production'

export async function GET(request: NextRequest) {
  try {
    await connectDB()
    
    // Check if the auth token cookie exists
    const tokenCookie = request.cookies.get('auth-token')
    
    if (!tokenCookie) {
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }

    try {
      // Verify JWT token
      const decoded = jwt.verify(tokenCookie.value, JWT_SECRET) as any
      
      // Verify user still exists and is active
      const user = await User.findById(decoded.userId)
      
      if (!user || !user.isActive) {
        return NextResponse.json({ authenticated: false }, { status: 401 })
      }
      
      return NextResponse.json({ 
        authenticated: true,
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      })
      
    } catch (jwtError) {
      // Invalid or expired token
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }
    
  } catch (error) {
    console.error('Auth check error:', error)
    return NextResponse.json({ authenticated: false }, { status: 500 })
  }
}
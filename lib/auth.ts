import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import jwt from 'jsonwebtoken'
import connectDB from '@/lib/mongodb'
import { User } from '@/lib/models'

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production'

export async function requireAuth() {
  const cookieStore = await cookies()
  const tokenCookie = cookieStore.get('auth-token')
  
  if (!tokenCookie) {
    redirect('/admin')
    return null
  }

  try {
    await connectDB()
    
    // Verify JWT token
    const decoded = jwt.verify(tokenCookie.value, JWT_SECRET) as any
    
    // Verify user still exists and is active
    const user = await User.findById(decoded.userId)
    
    if (!user || !user.isActive) {
      redirect('/admin')
      return null
    }
    
    return {
      id: user._id,
      email: user.email,
      name: user.name,
      role: user.role
    }
    
  } catch (error) {
    // Invalid or expired token
    redirect('/admin')
    return null
  }
}
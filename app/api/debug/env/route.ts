import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const envVars = {
    AUTH_GOOGLE_ID: process.env.AUTH_GOOGLE_ID ? 'Set' : 'Not set',
    AUTH_GOOGLE_SECRET: process.env.AUTH_GOOGLE_SECRET ? 'Set' : 'Not set', 
    AUTH_SECRET: process.env.AUTH_SECRET ? 'Set' : 'Not set',
    NEXTAUTH_URL: process.env.NEXTAUTH_URL ? 'Set' : 'Not set',
    NODE_ENV: process.env.NODE_ENV
  }
  
  return NextResponse.json({
    message: 'Environment variables check',
    vars: envVars,
    googleClientId: process.env.AUTH_GOOGLE_ID?.substring(0, 10) + '...' // Show partial for debugging
  })
}
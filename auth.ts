import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"
import { MongoDBAdapter } from "@auth/mongodb-adapter"
import { MongoClient } from "mongodb"
import connectDB from "./lib/mongodb"
import { User } from "./lib/models"
import bcrypt from "bcryptjs"
import "./lib/types" // Import type declarations

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/lawn-care-invoices'

const client = new MongoClient(MONGODB_URI)
const clientPromise = client.connect()

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: MongoDBAdapter(clientPromise),
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/admin",
    error: "/admin",
  },
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        try {
          await connectDB()
          const user = await User.findOne({ 
            email: String(credentials.email).toLowerCase() 
          })

          if (!user || !user.isActive) {
            return null
          }

          const isPasswordValid = await user.comparePassword(credentials.password as string)
          
          if (!isPasswordValid) {
            return null
          }

          // Update last login
          user.lastLogin = new Date()
          await user.save()

          return {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            role: user.role,
          }
        } catch (error) {
          console.error('Auth error:', error)
          return null
        }
      }
    })
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google") {
        try {
          await connectDB()
          
          // Check if user already exists
          let existingUser = await User.findOne({ email: user.email })
          
          if (!existingUser) {
            // Create new user with default role
            existingUser = new User({
              email: user.email,
              name: user.name || profile?.name || 'Unknown',
              password: await bcrypt.hash(Math.random().toString(36), 12), // Random password for OAuth users
              role: 'user', // Default role
              isActive: true,
              lastLogin: new Date()
            })
            await existingUser.save()
          } else {
            // Update last login for existing user
            existingUser.lastLogin = new Date()
            await existingUser.save()
          }
          
          // Add role to user object
          ;(user as any).role = existingUser.role
          user.id = existingUser._id.toString()
          
          return true
        } catch (error) {
          console.error('Google sign-in error:', error)
          return false
        }
      }
      
      return true
    },
    async jwt({ token, user, trigger, session }) {
      // Initial sign in
      if (user) {
        token.role = (user as any).role
        token.id = user.id
      }
      
      // Handle session updates (like role changes)
      if (trigger === "update" && session?.role) {
        token.role = session.role
      }
      
      return token
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    }
  },
  pages: {
    signIn: '/admin',
  },
  session: {
    strategy: "jwt",
  },
  trustHost: true,
  secret: process.env.AUTH_SECRET,
})
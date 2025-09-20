import mongoose, { Schema, Document } from 'mongoose'
import bcrypt from 'bcryptjs'

// User Interface
export interface IUser extends Document {
  email: string
  password: string
  name: string
  role: 'admin' | 'user'
  isActive: boolean
  lastLogin?: Date
  image?: string // For OAuth profile pictures
  emailVerified?: Date // For NextAuth compatibility
  createdAt: Date
  updatedAt: Date
  comparePassword(candidatePassword: string): Promise<boolean>
}

// Customer Interface
export interface ICustomer extends Document {
  name: string
  email: string
  phone?: string
  address: {
    street: string
    city: string
    state: string
    postcode: string
    country: string
  }
  createdAt: Date
  updatedAt: Date
}

// Customer Schema
const CustomerSchema = new Schema<ICustomer>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  address: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    postcode: { type: String, required: true },
    country: { type: String, required: true, default: 'New Zealand' }
  }
}, {
  timestamps: true
})

// Invoice Item Interface
export interface IInvoiceItem {
  id: string
  description: string
  quantity: number
  rate: number
  amount: number
}

// Invoice Interface
export interface IInvoice extends Document {
  invoiceNumber: string
  customer: mongoose.Types.ObjectId
  items: IInvoiceItem[]
  subtotal: number
  gst: number
  total: number
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
  issueDate: Date
  dueDate: Date
  paidDate?: Date
  sentDate?: Date
  notes?: string
  createdAt: Date
  updatedAt: Date
}

// Invoice Schema
const InvoiceSchema = new Schema<IInvoice>({
  invoiceNumber: { type: String, required: true, unique: true },
  customer: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
  items: [{
    id: { type: String, required: true },
    description: { type: String, required: true },
    quantity: { type: Number, required: true },
    rate: { type: Number, required: true },
    amount: { type: Number, required: true }
  }],
  subtotal: { type: Number, required: true },
  gst: { type: Number, required: true },
  total: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['draft', 'sent', 'paid', 'overdue', 'cancelled'],
    default: 'draft'
  },
  issueDate: { type: Date, required: true },
  dueDate: { type: Date, required: true },
  paidDate: { type: Date },
  sentDate: { type: Date },
  notes: { type: String }
}, {
  timestamps: true
})

// User Schema
const UserSchema = new Schema<IUser>({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: function() {
      // Password is only required for credentials-based users
      // OAuth users will have a random password set
      return true
    },
    minlength: [6, 'Password must be at least 6 characters long']
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  role: {
    type: String,
    enum: ['admin', 'user'],
    default: 'user'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date
  }
}, {
  timestamps: true
})

// Hash password before saving
UserSchema.pre('save', async function(next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('password')) return next()
  
  try {
    // Hash password with cost of 12
    const salt = await bcrypt.genSalt(12)
    this.password = await bcrypt.hash(this.password, salt)
    next()
  } catch (error) {
    next(error as Error)
  }
})

// Instance method to check password
UserSchema.methods.comparePassword = async function(candidatePassword: string) {
  return bcrypt.compare(candidatePassword, this.password)
}

// Create indexes for better performance
// UserSchema.index({ email: 1 }) // Removed - already handled by unique: true
UserSchema.index({ role: 1 })
UserSchema.index({ isActive: 1 })

// Create models
export const Customer = mongoose.models.Customer || mongoose.model<ICustomer>('Customer', CustomerSchema)
export const Invoice = mongoose.models.Invoice || mongoose.model<IInvoice>('Invoice', InvoiceSchema)
export const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema)
import mongoose, { Schema, Document } from 'mongoose'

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
  notes: { type: String }
}, {
  timestamps: true
})

// Create models
export const Customer = mongoose.models.Customer || mongoose.model<ICustomer>('Customer', CustomerSchema)
export const Invoice = mongoose.models.Invoice || mongoose.model<IInvoice>('Invoice', InvoiceSchema)
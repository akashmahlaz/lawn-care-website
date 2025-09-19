export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'

export type InvoiceItem = {
  id: string
  description: string
  quantity: number
  rate: number
  amount: number
}

export type Customer = {
  id: string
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
}

export type Invoice = {
  id: string
  invoiceNumber: string
  customer: Customer
  items: InvoiceItem[]
  subtotal: number
  gst: number
  total: number
  status: InvoiceStatus
  issueDate: Date
  dueDate: Date
  paidDate?: Date
  notes?: string
  createdAt: Date
  updatedAt: Date
}

// Mock data for development
export const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john@example.com',
    phone: '021 123 4567',
    address: {
      street: '123 Main Street',
      city: 'Auckland',
      state: 'Auckland',
      postcode: '1010',
      country: 'New Zealand'
    }
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    phone: '021 987 6543',
    address: {
      street: '456 Oak Avenue',
      city: 'Wellington',
      state: 'Wellington',
      postcode: '6011',
      country: 'New Zealand'
    }
  },
  {
    id: '3',
    name: 'Mike Wilson',
    email: 'mike@example.com',
    phone: '021 555 0123',
    address: {
      street: '789 Pine Road',
      city: 'Christchurch',
      state: 'Canterbury',
      postcode: '8011',
      country: 'New Zealand'
    }
  }
]

export const mockInvoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-001',
    customer: mockCustomers[0],
    items: [
      {
        id: '1',
        description: 'Lawn Mowing - Weekly Service',
        quantity: 4,
        rate: 45.00,
        amount: 180.00
      },
      {
        id: '2',
        description: 'Garden Maintenance',
        quantity: 1,
        rate: 120.00,
        amount: 120.00
      }
    ],
    subtotal: 300.00,
    gst: 45.00,
    total: 345.00,
    status: 'sent',
    issueDate: new Date('2025-01-15'),
    dueDate: new Date('2025-02-14'),
    notes: 'Monthly lawn care services for January',
    createdAt: new Date('2025-01-15'),
    updatedAt: new Date('2025-01-15')
  },
  {
    id: '2',
    invoiceNumber: 'INV-002',
    customer: mockCustomers[1],
    items: [
      {
        id: '3',
        description: 'Hedge Trimming',
        quantity: 1,
        rate: 85.00,
        amount: 85.00
      },
      {
        id: '4',
        description: 'Gutter Cleaning',
        quantity: 1,
        rate: 150.00,
        amount: 150.00
      }
    ],
    subtotal: 235.00,
    gst: 35.25,
    total: 270.25,
    status: 'paid',
    issueDate: new Date('2025-01-10'),
    dueDate: new Date('2025-02-09'),
    paidDate: new Date('2025-01-20'),
    notes: 'Quarterly hedge and gutter maintenance',
    createdAt: new Date('2025-01-10'),
    updatedAt: new Date('2025-01-20')
  },
  {
    id: '3',
    invoiceNumber: 'INV-003',
    customer: mockCustomers[2],
    items: [
      {
        id: '5',
        description: 'Lawn Mowing',
        quantity: 2,
        rate: 40.00,
        amount: 80.00
      }
    ],
    subtotal: 80.00,
    gst: 12.00,
    total: 92.00,
    status: 'overdue',
    issueDate: new Date('2024-12-15'),
    dueDate: new Date('2025-01-14'),
    notes: 'Bi-weekly lawn service',
    createdAt: new Date('2024-12-15'),
    updatedAt: new Date('2024-12-15')
  }
]

// Utility functions
export function calculateInvoiceSubtotal(items: InvoiceItem[]): number {
  return items.reduce((sum, item) => sum + item.amount, 0)
}

export function calculateGST(subtotal: number, rate: number = 0.15): number {
  return subtotal * rate
}

export function calculateInvoiceTotal(subtotal: number, gst: number): number {
  return subtotal + gst
}

export function generateInvoiceNumber(): string {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  return `INV-${timestamp.toString().slice(-6)}${random}`
}

export function getInvoiceStatusColor(status: InvoiceStatus): string {
  switch (status) {
    case 'draft':
      return 'bg-gray-100 text-gray-800'
    case 'sent':
      return 'bg-blue-100 text-blue-800'
    case 'paid':
      return 'bg-green-100 text-green-800'
    case 'overdue':
      return 'bg-red-100 text-red-800'
    case 'cancelled':
      return 'bg-orange-100 text-orange-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-NZ', {
    style: 'currency',
    currency: 'NZD'
  }).format(amount)
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-NZ', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(date)
}

// Functions to work with mock data (in a real app, these would be API calls)
export function getAllInvoices(): Invoice[] {
  return mockInvoices
}

export function getInvoiceById(id: string): Invoice | undefined {
  return mockInvoices.find(invoice => invoice.id === id)
}

export function getAllCustomers(): Customer[] {
  return mockCustomers
}

export function getCustomerById(id: string): Customer | undefined {
  return mockCustomers.find(customer => customer.id === id)
}
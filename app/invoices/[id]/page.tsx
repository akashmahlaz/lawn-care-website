"use client"

import { useState, useEffect, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Edit, FileText, Mail, Printer, Trash2, Download } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from '@/components/ui/table'
import { InvoiceStatusBadge } from '@/components/invoice-status-badge'
import { generateInvoicePDFWithJsPDF } from '@/lib/jspdf-generator'

interface InvoiceItem {
  id: string
  description: string
  quantity: number
  rate: number
  amount: number
}

interface Customer {
  _id: string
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

interface Invoice {
  _id: string
  invoiceNumber: string
  customer: Customer
  items: InvoiceItem[]
  subtotal: number
  gst: number
  total: number
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
  issueDate: string
  dueDate: string
  paidDate?: string
  notes?: string
  createdAt: string
}

export default function InvoiceViewPage() {
  const params = useParams()
  const router = useRouter()
  const invoiceId = params.id as string
  const [invoice, setInvoice] = useState<Invoice | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInvoice()
  }, [invoiceId])

  const fetchInvoice = async () => {
    try {
      const response = await fetch(`/api/invoices/${invoiceId}`)
      if (response.ok) {
        try {
          const data = await response.json()
          setInvoice(data.invoice)
        } catch (parseError) {
          console.error('❌ Failed to parse invoice response as JSON:', parseError)
          alert('Failed to load invoice data')
          router.push('/invoices')
        }
      } else {
        alert('Invoice not found')
        router.push('/invoices')
      }
    } catch (error) {
      console.error('Error fetching invoice:', error)
      alert('Failed to load invoice')
      router.push('/invoices')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this invoice? This action cannot be undone.')) {
      return
    }

    try {
      const response = await fetch(`/api/invoices/${invoiceId}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        router.push('/invoices')
      } else {
        let errorMessage = 'Failed to delete invoice'
        try {
          const data = await response.json()
          errorMessage = data.error || errorMessage
        } catch (parseError) {
          console.error('❌ Failed to parse delete response as JSON:', parseError)
          errorMessage = `Delete failed (${response.status})`
        }
        alert(errorMessage)
      }
    } catch (error) {
      console.error('Error deleting invoice:', error)
      alert('Failed to delete invoice')
    }
  }

  const handleDownloadPDF = async () => {
    if (!invoice) return
    
    try {
      generateInvoicePDFWithJsPDF(invoice)
      console.log('✅ PDF generated successfully using jsPDF')
    } catch (error) {
      console.error('❌ PDF generation failed:', error)
      alert('Failed to generate PDF. Please try again.')
    }
  }
  

  const handleSendEmail = async () => {
    if (!invoice) return
    
    try {
      const response = await fetch(`/api/invoices/${invoiceId}/email`, {
        method: 'POST'
      })
      
      let data: any = null
      try {
        data = await response.json()
      } catch (parseError) {
        console.error('❌ Failed to parse email response as JSON:', parseError)
        throw new Error('Server returned invalid response')
      }
      
      if (response.ok) {
        alert(data.message || 'Invoice sent successfully!')
        // Refresh invoice data to update status
        fetchInvoice()
      } else {
        alert(data.error || 'Failed to send invoice')
      }
    } catch (error) {
      console.error('Error sending email:', error)
      alert('Failed to send invoice via email')
    }
  }

  const handlePrint = () => {
    if (!invoice) return
    
    // Import and use the print function
    import('@/lib/print-invoice').then(({ printInvoice }) => {
      printInvoice({
        _id: invoice._id,
        invoiceNumber: invoice.invoiceNumber,
        customer: invoice.customer,
        items: invoice.items,
        subtotal: invoice.subtotal,
        gst: invoice.gst,
        total: invoice.total,
        status: invoice.status,
        issueDate: invoice.issueDate,
        dueDate: invoice.dueDate,
        paidDate: invoice.paidDate,
        notes: invoice.notes
      })
    })
  }

  if (loading) {
    return (
      <div className="container mx-auto py-10 px-4">
        <div className="text-center">Loading invoice...</div>
      </div>
    )
  }

  if (!invoice) {
    return (
      <div className="container mx-auto py-10 px-4">
        <div className="text-center">Invoice not found</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-10 px-4 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 print:hidden">
        <div className="flex items-center space-x-4">
          <Link href="/invoices">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Invoices
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Invoice {invoice.invoiceNumber}</h1>
            <div className="flex items-center space-x-4 mt-2">
              <InvoiceStatusBadge status={invoice.status} />
              <span className="text-gray-600">
                Created on {formatDate(new Date(invoice.createdAt))}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          
          <Button 
            variant="default" 
            size="sm" 
            onClick={handleDownloadPDF}
            className="bg-green-600 hover:bg-green-700"
          >
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
          
          <Button variant="outline" size="sm" onClick={handleSendEmail}>
            <Mail className="w-4 h-4 mr-2" />
            Email
          </Button>
          
          <Link href={`/invoices/${invoice._id}/edit`}>
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </Link>
          
          <Button variant="outline" size="sm" onClick={handleDelete} className="text-red-600 hover:text-red-700">
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      {/* Invoice Content */}
      <div className="space-y-6">
        {/* Header Section */}
        <Card className="overflow-hidden">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Company Info */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-12 w-12 rounded-lg bg-green-600 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">ABM</span>
                  </div>
                  <div>
                    <div className="font-bold text-2xl text-gray-900">Aim Best Mowing</div>
                    <div className="text-gray-600 text-sm">Professional Lawn Care Services</div>
                  </div>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>New Zealand</p>
                  <p>Phone: 0800 467 856</p>
                  <p>Email: info@aimbestmowing.com</p>
                </div>
              </div>

              {/* Invoice Details */}
              <div className="text-right">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">INVOICE</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-end items-center space-x-2">
                    <span className="font-medium text-gray-600">Invoice #:</span> 
                    <Badge variant="secondary" className="font-mono">{invoice.invoiceNumber}</Badge>
                  </div>
                  <div><span className="font-medium text-gray-600">Issue Date:</span> {formatDate(new Date(invoice.issueDate))}</div>
                  <div><span className="font-medium text-gray-600">Due Date:</span> {formatDate(new Date(invoice.dueDate))}</div>
                  {invoice.paidDate && (
                    <div><span className="font-medium text-gray-600">Paid Date:</span> {formatDate(new Date(invoice.paidDate))}</div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bill To */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Bill To</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="font-semibold text-lg text-gray-900">{invoice.customer.name}</p>
              <div className="text-sm text-gray-600 space-y-1">
                <p>{invoice.customer.address.street}</p>
                <p>{invoice.customer.address.city}, {invoice.customer.address.state}</p>
                <p>{invoice.customer.address.postcode}</p>
                <p>{invoice.customer.address.country}</p>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-200 text-sm space-y-1">
                <p><span className="font-medium">Email:</span> {invoice.customer.email}</p>
                {invoice.customer.phone && <p><span className="font-medium">Phone:</span> {invoice.customer.phone}</p>}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Items */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Invoice Items</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="font-semibold">Description</TableHead>
                  <TableHead className="text-center font-semibold">Quantity</TableHead>
                  <TableHead className="text-right font-semibold">Rate</TableHead>
                  <TableHead className="text-right font-semibold">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoice.items.map((item, index) => (
                  <TableRow key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                    <TableCell className="font-medium py-4">{item.description}</TableCell>
                    <TableCell className="text-center py-4">{item.quantity}</TableCell>
                    <TableCell className="text-right py-4">{formatCurrency(item.rate)}</TableCell>
                    <TableCell className="text-right font-semibold py-4">{formatCurrency(item.amount)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter className="bg-gray-100">
                <TableRow>
                  <TableCell colSpan={3} className="text-right font-medium py-3">Subtotal:</TableCell>
                  <TableCell className="text-right font-semibold py-3">{formatCurrency(invoice.subtotal)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell colSpan={3} className="text-right font-medium py-3">GST (15%):</TableCell>
                  <TableCell className="text-right font-semibold py-3">{formatCurrency(invoice.gst)}</TableCell>
                </TableRow>
                <TableRow className="border-t-2">
                  <TableCell colSpan={3} className="text-right font-bold text-lg py-4">Total:</TableCell>
                  <TableCell className="text-right font-bold text-lg text-green-600 py-4">{formatCurrency(invoice.total)}</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </CardContent>
        </Card>

        {/* Notes */}
        {invoice.notes && (
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 whitespace-pre-wrap">{invoice.notes}</p>
            </CardContent>
          </Card>
        )}

        {/* Payment Terms */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Terms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-gray-600">
              <p>Payment is due within 30 days of invoice date.</p>
              <p>Please include the invoice number with your payment.</p>
              <p>Thank you for your business!</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
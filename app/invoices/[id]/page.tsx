"use client"

import { useState, useEffect, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Edit, Mail, Printer, Trash2, Download, Calendar, User, DollarSign } from 'lucide-react'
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
import { Skeleton } from '@/components/ui/skeleton'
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
    
    // Create a new window for printing
    const printWindow = window.open('', '_blank', 'width=800,height=600')
    
    if (!printWindow) {
      alert('Please allow popups for printing to work')
      return
    }
    
    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice ${invoice.invoiceNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: white; }
            .header { background: linear-gradient(135deg, #16a34a, #15803d); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
            .company-info { display: flex; justify-content: space-between; align-items: center; }
            .logo { background: rgba(255,255,255,0.2); border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; font-weight: bold; }
            .invoice-details { text-align: right; }
            .invoice-number { background: rgba(255,255,255,0.2); padding: 5px 10px; border-radius: 4px; font-family: monospace; }
            .bill-to { background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0; }
            .items-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            .items-table th { background: #16a34a; color: white; padding: 12px; text-align: left; }
            .items-table td { padding: 10px; border-bottom: 1px solid #e5e7eb; }
            .items-table tr:nth-child(even) { background: #f9fafb; }
            .totals { background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0; }
            .total-row { display: flex; justify-content: space-between; padding: 5px 0; }
            .final-total { background: #16a34a; color: white; padding: 10px; border-radius: 6px; font-weight: bold; font-size: 18px; }
            .notes { background: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0; }
            .footer { margin-top: 30px; text-align: center; color: #6b7280; font-size: 12px; }
            @media print { body { margin: 0; } .no-print { display: none; } }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="company-info">
              <div style="display: flex; align-items: center; gap: 15px;">
                <div class="logo">ABM</div>
                <div>
                  <h1 style="margin: 0; font-size: 24px;">Aim Best Mowing</h1>
                  <p style="margin: 0; opacity: 0.9;">Professional Lawn Care Services</p>
                </div>
              </div>
              <div class="invoice-details">
                <h2 style="margin: 0; font-size: 28px;">INVOICE</h2>
                <div class="invoice-number">${invoice.invoiceNumber}</div>
                <p style="margin: 5px 0 0 0; font-size: 12px;">
                  Issue: ${new Date(invoice.issueDate).toLocaleDateString('en-NZ')}<br>
                  Due: ${new Date(invoice.dueDate).toLocaleDateString('en-NZ')}
                </p>
              </div>
            </div>
          </div>
          
          <div class="bill-to">
            <h3 style="margin: 0 0 10px 0;">Bill To:</h3>
            <strong>${invoice.customer.name}</strong><br>
            ${invoice.customer.address.street}<br>
            ${invoice.customer.address.city}, ${invoice.customer.address.state}<br>
            ${invoice.customer.address.postcode}, ${invoice.customer.address.country}<br>
            Email: ${invoice.customer.email}<br>
            ${invoice.customer.phone ? `Phone: ${invoice.customer.phone}` : ''}
          </div>
          
          <table class="items-table">
            <thead>
              <tr>
                <th>Description</th>
                <th style="text-align: center;">Qty</th>
                <th style="text-align: right;">Rate</th>
                <th style="text-align: right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${invoice.items.map(item => `
                <tr>
                  <td>${item.description}</td>
                  <td style="text-align: center;">${item.quantity}</td>
                  <td style="text-align: right;">$${item.rate.toFixed(2)}</td>
                  <td style="text-align: right;">$${item.amount.toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          
          <div class="totals">
            <div class="total-row">
              <span>Subtotal:</span>
              <span>$${invoice.subtotal.toFixed(2)}</span>
            </div>
            <div class="total-row">
              <span>GST (15%):</span>
              <span>$${invoice.gst.toFixed(2)}</span>
            </div>
            <div class="total-row final-total">
              <span>Total:</span>
              <span>$${invoice.total.toFixed(2)}</span>
            </div>
          </div>
          
          ${invoice.notes ? `
            <div class="notes">
              <h4 style="margin: 0 0 10px 0;">Notes:</h4>
              <p style="margin: 0; white-space: pre-wrap;">${invoice.notes}</p>
            </div>
          ` : ''}
          
          <div class="footer">
            <p><strong>Aim Best Mowing</strong> - Professional Lawn Care Services</p>
            <p>Phone: 0800 467 856 | Email: info@aimbestmowing.com</p>
            <p>Thank you for your business!</p>
          </div>
          
          <script>
            window.onload = function() {
              window.print();
              window.onafterprint = function() {
                window.close();
              };
            };
          </script>
        </body>
      </html>
    `
    
    printWindow.document.write(printContent)
    printWindow.document.close()
  }

  if (loading) {
    return (
      <div className="container mx-auto py-10 px-4 max-w-4xl">
        {/* Header Skeleton */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Skeleton className="h-9 w-32" />
            <div>
              <Skeleton className="h-8 w-48 mb-2" />
              <div className="flex items-center space-x-4">
                <Skeleton className="h-6 w-16" />
                <Skeleton className="h-4 w-32" />
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Skeleton className="h-9 w-20" />
            <Skeleton className="h-9 w-32" />
            <Skeleton className="h-9 w-20" />
            <Skeleton className="h-9 w-16" />
            <Skeleton className="h-9 w-20" />
          </div>
        </div>

        {/* Content Skeleton */}
        <div className="space-y-6">
          {/* Header Section Skeleton */}
          <Card className="overflow-hidden border-2">
            <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-12 w-12 rounded-lg bg-white/20" />
                  <div>
                    <Skeleton className="h-6 w-40 mb-2 bg-white/20" />
                    <Skeleton className="h-4 w-48 bg-white/20" />
                  </div>
                </div>
                <div className="text-right">
                  <Skeleton className="h-8 w-32 mb-2 bg-white/20" />
                  <Skeleton className="h-6 w-24 bg-white/20" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="h-4 w-40" />
                </div>
                <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-6 w-24" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bill To Skeleton */}
          <Card>
            <CardHeader className="pb-4">
              <Skeleton className="h-6 w-20" />
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <Skeleton className="h-5 w-48" />
                <Skeleton className="h-4 w-56" />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-28" />
                <div className="pt-3 border-t border-gray-200 space-y-1">
                  <Skeleton className="h-4 w-60" />
                  <Skeleton className="h-4 w-44" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Items and Summary Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Items Table Skeleton */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <Skeleton className="h-6 w-32" />
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead><Skeleton className="h-4 w-20" /></TableHead>
                        <TableHead className="text-center"><Skeleton className="h-4 w-8" /></TableHead>
                        <TableHead className="text-right"><Skeleton className="h-4 w-12" /></TableHead>
                        <TableHead className="text-right"><Skeleton className="h-4 w-16" /></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[1, 2, 3].map((i) => (
                        <TableRow key={i}>
                          <TableCell><Skeleton className="h-4 w-full" /></TableCell>
                          <TableCell className="text-center"><Skeleton className="h-4 w-8" /></TableCell>
                          <TableCell className="text-right"><Skeleton className="h-4 w-16" /></TableCell>
                          <TableCell className="text-right"><Skeleton className="h-4 w-20" /></TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            {/* Summary Skeleton */}
            <Card className="h-fit">
              <CardHeader>
                <Skeleton className="h-6 w-32" />
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b">
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-16" />
                  </div>
                  <div className="py-3 bg-green-50 rounded-lg px-3">
                    <div className="flex justify-between items-center">
                      <Skeleton className="h-5 w-12" />
                      <Skeleton className="h-5 w-24" />
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 border-t space-y-2">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Notes Skeleton */}
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-16" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-16 w-full" />
            </CardContent>
          </Card>

          {/* Payment Terms Skeleton */}
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </CardContent>
          </Card>
        </div>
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
              <div className="flex items-center text-gray-600 text-sm">
                <Calendar className="w-4 h-4 mr-1" />
                Created on {formatDate(new Date(invoice.createdAt))}
              </div>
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
        <Card className="overflow-hidden border-2">
          <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-white/20 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">ABM</span>
                </div>
                <div>
                  <CardTitle className="text-2xl text-white">Aim Best Mowing</CardTitle>
                  <p className="text-green-100 text-sm">Professional Lawn Care Services</p>
                </div>
              </div>
              <div className="text-right">
                <h2 className="text-3xl font-bold text-white mb-2">INVOICE</h2>
                <Badge variant="secondary" className="font-mono bg-white/20 text-white border-white/30">
                  {invoice.invoiceNumber}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Company Info */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">From:</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p className="font-medium">Aim Best Mowing</p>
                  <p>New Zealand</p>
                  <p>Phone: 0800 467 856</p>
                  <p>Email: info@aimbestmowing.com</p>
                </div>
              </div>

              {/* Invoice Details */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-600">Issue Date:</span>
                  <span className="font-mono">{formatDate(new Date(invoice.issueDate))}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-600">Due Date:</span>
                  <span className="font-mono">{formatDate(new Date(invoice.dueDate))}</span>
                </div>
                {invoice.paidDate && (
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-600">Paid Date:</span>
                    <span className="font-mono">{formatDate(new Date(invoice.paidDate))}</span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-2 border-t">
                  <span className="font-medium text-gray-600">Total Amount:</span>
                  <span className="font-bold text-lg text-green-600">{formatCurrency(invoice.total)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bill To */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <User className="w-5 h-5" />
              Bill To
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-semibold text-lg text-gray-900 mb-3">{invoice.customer.name}</p>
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

        {/* Items and Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Items Table */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Invoice Items
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="font-semibold">Description</TableHead>
                      <TableHead className="text-center font-semibold">Qty</TableHead>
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
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Invoice Summary */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="text-lg">Invoice Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-medium">{formatCurrency(invoice.subtotal)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-gray-600">GST (15%):</span>
                  <span className="font-medium">{formatCurrency(invoice.gst)}</span>
                </div>
                <div className="flex justify-between items-center py-3 bg-green-50 rounded-lg px-3">
                  <span className="font-bold text-lg">Total:</span>
                  <span className="font-bold text-lg text-green-600">{formatCurrency(invoice.total)}</span>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <div className="flex items-center gap-2 mb-2">
                  <InvoiceStatusBadge status={invoice.status} />
                </div>
                <p className="text-sm text-gray-600">
                  {invoice.status === 'paid' ? 'Payment completed' : 
                   invoice.status === 'sent' ? 'Invoice sent to customer' :
                   invoice.status === 'overdue' ? 'Payment overdue' :
                   invoice.status === 'cancelled' ? 'Invoice cancelled' :
                   'Draft invoice'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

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
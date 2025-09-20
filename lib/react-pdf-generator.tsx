import { usePDF } from 'react-to-pdf'
import { formatCurrency, formatDate } from './utils'
import React from 'react'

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

// React component for PDF generation
export const InvoicePDFContent: React.FC<{ invoice: Invoice }> = ({ invoice }) => {
  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      padding: '40px', 
      color: '#111827',
      lineHeight: '1.6',
      backgroundColor: 'white',
      minHeight: '100vh'
    }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start',
        marginBottom: '40px',
        paddingBottom: '20px',
        borderBottom: '3px solid #16a34a'
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            marginBottom: '16px' 
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: '#16a34a',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              ABM
            </div>
            <div>
              <h1 style={{
                fontSize: '28px',
                fontWeight: 'bold',
                color: '#16a34a',
                margin: '0'
              }}>
                Aim Best Mowing
              </h1>
              <p style={{
                color: '#6b7280',
                fontSize: '14px',
                margin: '4px 0 0 0'
              }}>
                Professional Lawn Care Services
              </p>
            </div>
          </div>
          <div style={{
            fontSize: '14px',
            color: '#6b7280',
            lineHeight: '1.4'
          }}>
            New Zealand<br />
            Phone: 0800 467 856<br />
            Email: info@aimbestmowing.co.nz
          </div>
        </div>
        
        <div style={{ textAlign: 'right', flex: 1 }}>
          <h1 style={{
            fontSize: '36px',
            margin: '0 0 16px 0',
            color: '#111827',
            fontWeight: '700'
          }}>
            INVOICE
          </h1>
          <div style={{
            fontSize: '14px',
            color: '#4b5563',
            lineHeight: '1.6'
          }}>
            <div>Invoice #: <span style={{
              background: '#f3f4f6',
              padding: '4px 8px',
              borderRadius: '4px',
              fontFamily: 'monospace',
              fontWeight: 'bold'
            }}>{invoice.invoiceNumber}</span></div>
            <div>Issue Date: {formatDate(new Date(invoice.issueDate))}</div>
            <div>Due Date: {formatDate(new Date(invoice.dueDate))}</div>
            {invoice.paidDate && <div>Paid Date: {formatDate(new Date(invoice.paidDate))}</div>}
          </div>
        </div>
      </div>

      {/* Bill To */}
      <div style={{
        margin: '40px 0',
        background: '#f9fafb',
        padding: '24px',
        borderRadius: '8px',
        borderLeft: '4px solid #16a34a'
      }}>
        <h3 style={{
          fontSize: '18px',
          margin: '0 0 16px 0',
          color: '#111827',
          fontWeight: '600'
        }}>
          Bill To:
        </h3>
        <div style={{
          fontSize: '18px',
          fontWeight: '600',
          color: '#111827',
          marginBottom: '8px'
        }}>
          {invoice.customer.name}
        </div>
        <div style={{
          fontSize: '14px',
          color: '#4b5563',
          lineHeight: '1.5'
        }}>
          {invoice.customer.address.street}<br />
          {invoice.customer.address.city}, {invoice.customer.address.state} {invoice.customer.address.postcode}<br />
          {invoice.customer.address.country}
          {invoice.customer.email && <><br /><br />Email: {invoice.customer.email}</>}
          {invoice.customer.phone && <><br />Phone: {invoice.customer.phone}</>}
        </div>
      </div>

      {/* Items Table */}
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        margin: '40px 0',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        borderRadius: '8px',
        overflow: 'hidden'
      }}>
        <thead>
          <tr>
            <th style={{
              background: '#16a34a',
              color: 'white',
              padding: '16px 12px',
              textAlign: 'left',
              fontSize: '14px',
              fontWeight: '600'
            }}>
              Description
            </th>
            <th style={{
              background: '#16a34a',
              color: 'white',
              padding: '16px 12px',
              textAlign: 'center',
              fontSize: '14px',
              fontWeight: '600'
            }}>
              Qty
            </th>
            <th style={{
              background: '#16a34a',
              color: 'white',
              padding: '16px 12px',
              textAlign: 'right',
              fontSize: '14px',
              fontWeight: '600'
            }}>
              Rate
            </th>
            <th style={{
              background: '#16a34a',
              color: 'white',
              padding: '16px 12px',
              textAlign: 'right',
              fontSize: '14px',
              fontWeight: '600'
            }}>
              Amount
            </th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item: InvoiceItem, index: number) => (
            <tr key={item.id} style={{
              background: index % 2 === 1 ? '#f9fafb' : 'white'
            }}>
              <td style={{
                padding: '16px 12px',
                borderBottom: '1px solid #e5e7eb',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                {item.description}
              </td>
              <td style={{
                padding: '16px 12px',
                borderBottom: '1px solid #e5e7eb',
                fontSize: '14px',
                textAlign: 'center'
              }}>
                {item.quantity}
              </td>
              <td style={{
                padding: '16px 12px',
                borderBottom: '1px solid #e5e7eb',
                fontSize: '14px',
                textAlign: 'right'
              }}>
                {formatCurrency(item.rate)}
              </td>
              <td style={{
                padding: '16px 12px',
                borderBottom: '1px solid #e5e7eb',
                fontSize: '14px',
                textAlign: 'right',
                fontWeight: '600'
              }}>
                {formatCurrency(item.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div style={{ textAlign: 'right', marginTop: '32px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: '8px',
          fontSize: '14px'
        }}>
          <div style={{
            minWidth: '120px',
            textAlign: 'right',
            marginRight: '32px',
            color: '#4b5563'
          }}>
            Subtotal:
          </div>
          <div style={{
            minWidth: '100px',
            textAlign: 'right',
            fontWeight: '600',
            color: '#111827'
          }}>
            {formatCurrency(invoice.subtotal)}
          </div>
        </div>
        
        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: '8px',
          fontSize: '14px'
        }}>
          <div style={{
            minWidth: '120px',
            textAlign: 'right',
            marginRight: '32px',
            color: '#4b5563'
          }}>
            GST (15%):
          </div>
          <div style={{
            minWidth: '100px',
            textAlign: 'right',
            fontWeight: '600',
            color: '#111827'
          }}>
            {formatCurrency(invoice.gst)}
          </div>
        </div>
        
        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          borderTop: '2px solid #e5e7eb',
          paddingTop: '16px',
          marginTop: '16px',
          fontSize: '18px',
          fontWeight: '700'
        }}>
          <div style={{
            minWidth: '120px',
            textAlign: 'right',
            marginRight: '32px',
            color: '#4b5563'
          }}>
            Total:
          </div>
          <div style={{
            minWidth: '100px',
            textAlign: 'right',
            color: '#16a34a',
            fontSize: '20px'
          }}>
            {formatCurrency(invoice.total)}
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoice.notes && (
        <div style={{
          marginTop: '40px',
          background: '#fffbeb',
          border: '1px solid #fbbf24',
          borderRadius: '8px',
          padding: '20px'
        }}>
          <div style={{
            fontSize: '16px',
            fontWeight: '600',
            color: '#92400e',
            marginBottom: '12px'
          }}>
            Notes:
          </div>
          <div style={{
            color: '#92400e',
            fontSize: '14px',
            lineHeight: '1.5'
          }}>
            {invoice.notes}
          </div>
        </div>
      )}

      {/* Payment Terms */}
      <div style={{
        marginTop: '32px',
        background: '#dbeafe',
        border: '1px solid #3b82f6',
        borderRadius: '8px',
        padding: '20px'
      }}>
        <div style={{
          fontSize: '16px',
          fontWeight: '600',
          color: '#1e40af',
          marginBottom: '12px'
        }}>
          Payment Terms:
        </div>
        <div style={{
          color: '#1e40af',
          fontSize: '14px',
          lineHeight: '1.6'
        }}>
          • Payment is due within 30 days of invoice date.<br />
          • Please include the invoice number with your payment.<br />
          • Thank you for choosing Aim Best Mowing!
        </div>
      </div>
    </div>
  )
}

// Hook for generating PDF
export const useInvoicePDF = () => {
  const { toPDF, targetRef } = usePDF({
    method: 'save',
    filename: 'invoice.pdf',
    page: {
      margin: 20,
      format: 'a4',
      orientation: 'portrait'
    },
    canvas: {
      mimeType: 'image/jpeg',
      qualityRatio: 0.92
    },
    resolution: 2
  })

  const generatePDF = async (invoice: Invoice) => {
    try {
      console.log('🎯 Starting client-side PDF generation...')
      console.log('📄 Target element:', targetRef.current)
      
      if (!targetRef.current) {
        throw new Error('PDF target element not found. Please ensure the component is mounted.')
      }
      
      // Wait a bit to ensure the component is fully rendered
      await new Promise(resolve => setTimeout(resolve, 100))
      
      // Generate PDF with custom filename
      await toPDF({
        filename: `invoice-${invoice.invoiceNumber}.pdf`
      })
      
      console.log('✅ Client-side PDF generated successfully')
    } catch (error) {
      console.error('❌ Client-side PDF generation failed:', error)
      throw error
    }
  }

  return { targetRef, generatePDF }
}
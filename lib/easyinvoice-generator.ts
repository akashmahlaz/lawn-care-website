'use client'

import easyinvoice from 'easyinvoice'

interface Invoice {
  _id: string
  invoiceNumber: string
  customer: {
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
  items: Array<{
    id: string
    description: string
    quantity: number
    rate: number
    amount: number
  }>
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

export const generateInvoicePDFWithEasyInvoice = async (invoice: Invoice): Promise<void> => {
  try {
    console.log('🚀 Generating PDF with EasyInvoice...')
    
    // Configure invoice data for EasyInvoice
    const invoiceData = {
      // Customize with your own data
      apiVersion: "v2", // Use 'v2' for the new version
      mode: "production", // 'production' or 'development'
      
      // Company/Sender information
      sender: {
        company: "Aim Best Mowing",
        address: "New Zealand",
        phone: "0800 467 856",
        email: "info@aimbestmowing.co.nz",
        website: "www.aimbestmowing.co.nz",
        // Custom styling
        custom1: "Professional Lawn Care Services",
        custom2: "",
        custom3: ""
      },
      
      // Client/Customer information
      client: {
        company: invoice.customer.name,
        address: invoice.customer.address.street,
        city: `${invoice.customer.address.city}, ${invoice.customer.address.state}`,
        zip: invoice.customer.address.postcode,
        country: invoice.customer.address.country,
        phone: invoice.customer.phone || "",
        email: invoice.customer.email
      },
      
      // Invoice information
      information: {
        number: invoice.invoiceNumber,
        date: new Date(invoice.issueDate).toLocaleDateString('en-NZ'),
        dueDate: new Date(invoice.dueDate).toLocaleDateString('en-NZ')
      },
      
      // Invoice items/products
      products: invoice.items.map(item => ({
        quantity: item.quantity.toString(),
        description: item.description,
        taxRate: 15, // 15% GST
        price: item.rate * 100 // EasyInvoice expects cents
      })),
      
      // Additional information
      bottomNotice: invoice.notes || "Thank you for choosing Aim Best Mowing!",
      
      // Settings
      settings: {
        currency: "NZD",
        taxNotation: "gst", // Custom tax notation
        locale: "en-NZ", // New Zealand locale
        marginTop: 25,
        marginRight: 25,
        marginLeft: 25,
        marginBottom: 25,
        
        // Custom styling
        template: {
          primaryColor: "#16a34a", // Green theme
          secondaryColor: "#f3f4f6"
        }
      },
      
      // Translate/customize labels
      translate: {
        invoice: "INVOICE",
        number: "Invoice #:",
        date: "Issue Date:",
        dueDate: "Due Date:",
        subtotal: "Subtotal:",
        products: "Services Provided:",
        quantity: "Qty",
        price: "Rate",
        total: "Total:",
        taxNotation: "GST (15%)",
        
        // Custom labels
        invoice_to: "Bill To:",
        invoice_from: "From:",
        description: "Description"
      }
    }
    
    // Generate the PDF
    const result = await easyinvoice.createInvoice(invoiceData)
    
    // Download the PDF
    const link = document.createElement('a')
    link.href = `data:application/pdf;base64,${result.pdf}`
    link.download = `invoice-${invoice.invoiceNumber}.pdf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    console.log('✅ EasyInvoice generation completed successfully')
    
  } catch (error) {
    console.error('❌ EasyInvoice generation failed:', error)
    throw error
  }
}
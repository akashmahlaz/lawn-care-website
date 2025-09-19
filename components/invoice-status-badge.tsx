import { InvoiceStatus, getInvoiceStatusColor } from '@/lib/invoices'
import { Badge } from '@/components/ui/badge'

interface InvoiceStatusBadgeProps {
  status: InvoiceStatus
}

export function InvoiceStatusBadge({ status }: InvoiceStatusBadgeProps) {
  const colorClass = getInvoiceStatusColor(status)
  
  return (
    <Badge className={`${colorClass} capitalize`}>
      {status}
    </Badge>
  )
}
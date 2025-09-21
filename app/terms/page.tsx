import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, FileText, Mail, Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Terms and Conditions | Lawn Care Services',
  description: 'Terms and conditions for using our lawn care services.',
}

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <FileText className="h-8 w-8 text-green-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Terms and Conditions</h1>
              <p className="text-gray-600 mt-1">Last updated: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
            
            {/* Introduction */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Agreement to Terms</h2>
              <p className="text-gray-700 leading-relaxed">
                These Terms and Conditions ("Terms") govern your use of our lawn care services and website. 
                By using our services or website, you agree to be bound by these Terms. If you do not agree 
                with any part of these terms, you may not use our services.
              </p>
            </section>

            {/* Services */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Services</h2>
              <div className="space-y-4">
                <p className="text-gray-700">
                  We provide professional lawn care and landscaping services including but not limited to:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Lawn mowing and maintenance</li>
                  <li>Fertilization and weed control</li>
                  <li>Landscaping and garden design</li>
                  <li>Seasonal cleanup services</li>
                  <li>Irrigation system installation and maintenance</li>
                  <li>Tree and shrub care</li>
                </ul>
              </div>
            </section>

            {/* Scheduling and Appointments */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Scheduling and Appointments</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Service Scheduling</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Services are scheduled based on availability and weather conditions</li>
                    <li>We reserve the right to reschedule services due to inclement weather</li>
                    <li>Regular maintenance schedules may be adjusted seasonally</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Cancellation Policy</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>24-hour notice required for service cancellations</li>
                    <li>Same-day cancellations may incur a service fee</li>
                    <li>Recurring services can be paused or cancelled with 7 days notice</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Payment Terms */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Payment Terms</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Pricing and Billing</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Service prices are determined by property size and service type</li>
                    <li>Invoices are generated upon service completion</li>
                    <li>Payment is due within 30 days of invoice date</li>
                    <li>Late payments may incur additional fees</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Accepted Payment Methods</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Credit and debit cards</li>
                    <li>Bank transfers and checks</li>
                    <li>Online payment systems</li>
                    <li>Automatic recurring payments (for regular services)</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Property Access */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Property Access and Responsibilities</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Client Responsibilities</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Provide safe and clear access to service areas</li>
                    <li>Remove obstacles and personal items from work areas</li>
                    <li>Secure pets during service visits</li>
                    <li>Notify us of any hazards or special requirements</li>
                    <li>Ensure sprinkler systems are clearly marked</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Our Responsibilities</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Provide professional and courteous service</li>
                    <li>Use appropriate equipment and techniques</li>
                    <li>Clean up debris and materials after service</li>
                    <li>Respect your property and privacy</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Liability and Insurance */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Liability and Insurance</h2>
              <div className="space-y-4">
                <p className="text-gray-700">
                  We maintain comprehensive general liability and workers' compensation insurance. 
                  However, our liability is limited as follows:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>We are not liable for damage to unmarked irrigation systems or underground utilities</li>
                  <li>Weather-related service delays are beyond our control</li>
                  <li>Pre-existing plant or lawn conditions may affect service outcomes</li>
                  <li>Our total liability is limited to the cost of services provided</li>
                </ul>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4">
                  <p className="text-amber-800 text-sm">
                    <strong>Important:</strong> Clients should report any concerns or damage within 48 hours of service completion.
                  </p>
                </div>
              </div>
            </section>

            {/* Service Quality */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Service Quality and Guarantees</h2>
              <div className="space-y-4">
                <p className="text-gray-700 mb-4">We are committed to providing high-quality services:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Satisfaction guarantee on all completed services</li>
                  <li>Free re-service if quality standards are not met</li>
                  <li>Seasonal guarantees on fertilization and weed control programs</li>
                  <li>Professional equipment and eco-friendly practices</li>
                </ul>
              </div>
            </section>

            {/* Termination */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Termination of Services</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">By Client</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Services may be terminated with 7 days written notice</li>
                    <li>Outstanding invoices must be paid before termination</li>
                    <li>Prepaid services will be refunded on a prorated basis</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">By Service Provider</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>We may terminate services for non-payment</li>
                    <li>Unsafe working conditions may result in service suspension</li>
                    <li>Violation of terms may result in immediate termination</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Intellectual Property */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Intellectual Property</h2>
              <p className="text-gray-700">
                All website content, designs, logos, and materials are the property of Lawn Care Services. 
                Clients may not reproduce, distribute, or use our materials without written permission. 
                We respect third-party intellectual property rights and expect the same from our clients.
              </p>
            </section>

            {/* Privacy */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Privacy and Data Protection</h2>
              <p className="text-gray-700">
                Your privacy is important to us. Please review our{' '}
                <Link href="/privacy" className="text-green-600 hover:text-green-700 underline">
                  Privacy Policy
                </Link>
                {' '}to understand how we collect, use, and protect your personal information.
              </p>
            </section>

            {/* Dispute Resolution */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Dispute Resolution</h2>
              <div className="space-y-4">
                <p className="text-gray-700">
                  In the event of any disputes, we encourage direct communication to resolve issues amicably. 
                  If needed, disputes will be resolved through:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Good faith negotiation between parties</li>
                  <li>Mediation through a neutral third party</li>
                  <li>Binding arbitration if mediation fails</li>
                  <li>Local jurisdiction for legal proceedings</li>
                </ul>
              </div>
            </section>

            {/* Changes to Terms */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Changes to Terms</h2>
              <p className="text-gray-700">
                We reserve the right to modify these Terms at any time. Changes will be posted on our website 
                and take effect immediately. Continued use of our services after changes constitutes acceptance 
                of the new Terms.
              </p>
            </section>

            {/* Contact Information */}
            <section className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Information</h2>
              <p className="text-gray-700 mb-4">
                For questions about these Terms or our services, please contact us:
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">info@aimbestmowing.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">0800 467 856</span>
                </div>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  )
}
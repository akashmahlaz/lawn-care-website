'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertTriangle, Home, RotateCcw, Mail, Phone } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Application error:', error)
  }, [error])

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <div className="flex justify-center mb-6">
            <div className="bg-red-100 p-6 rounded-full">
              <AlertTriangle className="h-16 w-16 text-red-600" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">
            Oops! Something went wrong
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            We encountered an unexpected error. Don't worry, our team has been notified and we're working to fix it.
          </p>
        </div>

        {/* Error Details (Development Mode) */}
        {process.env.NODE_ENV === 'development' && (
          <div className="mb-8 p-4 bg-gray-100 rounded-lg text-left">
            <h3 className="font-semibold text-gray-800 mb-2">Error Details:</h3>
            <pre className="text-sm text-gray-600 overflow-auto">
              {error.message}
            </pre>
            {error.digest && (
              <p className="text-xs text-gray-500 mt-2">Error ID: {error.digest}</p>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            <Home className="h-4 w-4" />
            Go Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            <Mail className="h-4 w-4" />
            Developer Team Contact Support
          </Link>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            What you can do:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-left">
              <h3 className="font-semibold text-gray-800 mb-3">Quick Actions</h3>
              <ul className="space-y-2">
                <li>
                  <Link 
                    href="/" 
                    className="text-green-600 hover:text-green-700 hover:underline"
                  >
                    Return to Homepage
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/services" 
                    className="text-green-600 hover:text-green-700 hover:underline"
                  >
                    Browse Our Services
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/about" 
                    className="text-green-600 hover:text-green-700 hover:underline"
                  >
                    Learn About Us
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/contact" 
                    className="text-green-600 hover:text-green-700 hover:underline"
                  >
                    Get in Touch
                  </Link>
                </li>
              </ul>
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-gray-800 mb-3">Need Help?</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-600">Email us</p>
                    <a 
                      href="mailto:support@lawncare.com" 
                      className="text-green-600 hover:text-green-700 text-sm"
                    >
                      info@aimbestmowing.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-600">Call us</p>
                    <a 
                      href="tel:0800467856" 
                      className="text-green-600 hover:text-green-700 text-sm"
                    >
                     +64 0800 467 856
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            If this problem persists, please contact our support team with the error details above.
          </p>
        </div>
      </div>
    </div>
  )
}
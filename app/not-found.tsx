"use client"

import Link from 'next/link'
import { Home, ArrowLeft, Search, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Large 404 Text */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-green-600 mb-4">404</h1>
          <div className="w-24 h-1 bg-green-600 mx-auto mb-6"></div>
        </div>

        {/* Error Message */}
        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl text-gray-900 mb-2">
              Oops! Page Not Found
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-gray-600 mb-6">
              The page you're looking for seems to have been moved, deleted, or doesn't exist. 
              Don't worry though, we can help you find what you need!
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button className="bg-green-600 hover:bg-green-700 w-full sm:w-auto">
                  <Home className="w-4 h-4 mr-2" />
                  Go Home
                </Button>
              </Link>
              
              <Button 
                variant="outline" 
                onClick={() => window.history.back()}
                className="w-full sm:w-auto"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go Back
              </Button>
              
              <Link href="/services">
                <Button variant="outline" className="w-full sm:w-auto">
                  <Search className="w-4 h-4 mr-2" />
                  Browse Services
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Our Services</h3>
              <p className="text-sm text-gray-600 mb-3">
                Explore our professional lawn care services
              </p>
              <Link href="/services">
                <Button variant="ghost" size="sm" className="text-green-600">
                  View Services →
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <h3 className="font-semibold text-gray-900 mb-2">About Us</h3>
              <p className="text-sm text-gray-600 mb-3">
                Learn more about Aim Best Mowing
              </p>
              <Link href="/about">
                <Button variant="ghost" size="sm" className="text-green-600">
                  Learn More →
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Contact</h3>
              <p className="text-sm text-gray-600 mb-3">
                Get in touch for a free quote
              </p>
              <Link href="/contact">
                <Button variant="ghost" size="sm" className="text-green-600">
                  Contact Us →
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Need Immediate Help?
          </h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center text-gray-600">
              <Phone className="w-4 h-4 mr-2 text-green-600" />
              <span>Call us at:</span>
              <a href="tel:0800467856" className="font-semibold text-green-600 ml-1">
                0800 467 856
              </a>
            </div>
            <div className="text-gray-400">|</div>
            <div className="text-gray-600">
              <span>Email:</span>
              <a href="mailto:info@aimbestmowing.com" className="font-semibold text-green-600 ml-1">
                info@aimbestmowing.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
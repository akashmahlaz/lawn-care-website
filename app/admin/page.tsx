"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, FileText, Settings, BarChart3, Calendar, DollarSign, LogOut, BriefcaseBusiness, BookAIcon, GitGraph, UserCircle2, BookUser, BookPlus, Pen, PersonStanding, CircleDollarSign } from "lucide-react"
import { LoginForm } from "@/components/login-form"
import SignOut from "@/components/auth/sign-out"


function AdminDashboard() {
  const { data: session, status } = useSession()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status !== 'loading') {
      setLoading(false)
    }
  }, [status])

  const handleLoginSuccess = () => {
    // This will trigger a session refresh
    window.location.reload()
  }

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!session?.user) {
    return <LoginForm onSuccess={handleLoginSuccess} />
  }

  // Check if user has admin role
  if (session.user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <LogOut className="w-6 h-6 text-red-600" />
            </div>
            <CardTitle className="text-2xl text-red-600">Access Denied</CardTitle>
            <CardDescription>
              You don't have admin privileges to access this portal.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-sm text-gray-600">
              Contact an administrator to get admin access.
            </p>
            <div className="space-y-2">
              <SignOut />
              <Link href="/">
                <Button variant="outline" className="w-full">
                  Back to Website
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center">
                  <span className="text-white font-bold">ABM</span>
                </div>
                <div>
                  <span className="font-bold text-white text-xl">Aim Best Mowing</span>
                  <div className="text-green-100 text-sm">Admin Portal</div>
                </div>
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="outline" size="sm" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                  Back to Website
                </Button>
              </Link>
              <SignOut />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h1 className="text-3xl font-bold text-gray-900">Business Management Portal</h1>
            <p className="mt-2 text-gray-600">Manage your lawn care business operations efficiently</p>
            <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Welcome back, {session?.user?.name}</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Customers</p>
                  <p className="text-2xl font-bold text-gray-900">-</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Invoices</p>
                  <p className="text-2xl font-bold text-gray-900">-</p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <FileText className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">-</p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-full">
                  <DollarSign className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">This Month Jobs</p>
                  <p className="text-2xl font-bold text-gray-900">-</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-full">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Management Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Customer Management */}
          <Card className="border-2 hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-full">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Customer Management</CardTitle>
                  <CardDescription>Manage customer information and contacts</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                <Link href="/customers">
                  <Button className="w-full bg-green-600 hover:bg-green-700" variant="default">
                    View All Customers
                  </Button>
                </Link>
                <Link href="/customers/new">
                  <Button className="w-full" variant="outline">
                    Add New Customer
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Invoice Management */}
          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <FileText className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Invoice Management</CardTitle>
                  <CardDescription>Create and manage invoices and billing</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Link href="/invoices">
                  <Button className="w-full bg-green-600 hover:bg-green-700" variant="default">
                    View All Invoices
                  </Button>
                </Link>
                <Link href="/invoices/new">
                  <Button className="w-full" variant="outline">
                    Create New Invoice
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card> 
          

          {/* Business Analytics */}
          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <CircleDollarSign className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Business Analytics</CardTitle>
                  <CardDescription>Track performance and revenue insights</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button className="w-full" variant="outline" disabled>
                  Revenue Reports
                </Button>
                <Button className="w-full" variant="outline" disabled>
                  Customer Analytics
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">Coming soon</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <UserCircle2 className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">User Management</CardTitle>
                  <CardDescription>Manage all your users and user-roles</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {session?.user?.role === 'admin' ? (
                  <>
                    <Link href="/admin/users">
                      <Button className="w-full bg-amber-600 hover:bg-amber-700" variant="default">
                        Manage Users
                      </Button>
                    </Link>
                    <Button className="w-full" variant="outline" disabled>
                      User Analytics 
                    </Button>
                  </>
                ) : (
                  <>
                    <Button className="w-full" variant="outline" disabled>
                      Admin Access Required
                    </Button>
                    <p className="text-xs text-gray-500">Contact admin for access</p>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Pen className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Advnaced Blogs</CardTitle>
                  <CardDescription>Create highly Engaging blogs to help people for lawn and reach more customers</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button className="w-full" variant="outline" disabled>
                  Manage Blogs
                </Button>
                <Button className="w-full" variant="outline" disabled>
                  Blog Analytics
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">Coming soon</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <PersonStanding className="h-6 w-6 text-fuchsia-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Employees</CardTitle>
                  <CardDescription>Manage your all employees and thier salaries, pf and other fund</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button className="w-full" variant="outline" disabled>
                  View All employees
                </Button>
                <Button className="w-full" variant="outline" disabled>
                  Salaries and fund
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">Coming soon</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <BriefcaseBusiness className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Company </CardTitle>
                  <CardDescription>Track performance and revenue insights</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button className="w-full" variant="outline" disabled>
                  Revenue Reports
                </Button>
                <Button className="w-full" variant="outline" disabled>
                  Customer Analytics
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">Coming soon</p>
            </CardContent>
          </Card>

          

          {/* Service Scheduling */}
          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Calendar className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Service Scheduling</CardTitle>
                  <CardDescription>Manage appointments and job scheduling</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button className="w-full" variant="outline" disabled>
                  View Schedule
                </Button>
                <Button className="w-full" variant="outline" disabled>
                  Book New Job
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">Coming soon</p>
            </CardContent>
          </Card>

          {/* Settings */}
          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Settings className="h-6 w-6 text-gray-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Business Settings</CardTitle>
                  <CardDescription>Configure business preferences and settings</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button className="w-full" variant="outline" disabled>
                  Company Details
                </Button>
                <Button className="w-full" variant="outline" disabled>
                  Email Templates
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">Coming soon</p>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
              <CardDescription>Fast access to common tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Link href="/invoices/new">
                  <Button className="w-full" variant="default">
                    Create Invoice
                  </Button>
                </Link>
                <Link href="/customers/new">
                  <Button className="w-full" variant="outline">
                    Add Customer
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

export default function AdminPage() {
  return <AdminDashboard />
}
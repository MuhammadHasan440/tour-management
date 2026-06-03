'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
import { 
  Calendar, 
  User, 
  DollarSign, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search, 
  Filter, 
  ChevronLeft, 
  ChevronRight,
  Eye,
  Edit,
  Trash2,
  Download,
  RefreshCw,
  MoreVertical,
  TrendingUp,
  Users,
  Package,
  AlertCircle,
  Printer,
  Mail,
  MessageCircle,
  Receipt,
  CreditCard,
  Truck,
  Star,
  Flag,
  FileText,
  Settings
} from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Booking {
  id: string
  customer: string
  customerEmail: string
  customerPhone: string
  tour: string
  tourId: number
  amount: number
  date: string
  bookingDate: string
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled'
  guests: number
  paymentMethod: string
  paymentStatus: 'paid' | 'pending' | 'failed'
  specialRequests?: string
}

export default function AdminBookingsPage() {
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedPaymentStatus, setSelectedPaymentStatus] = useState('all')
  const [dateRange, setDateRange] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const itemsPerPage = 10

  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 'BK001',
      customer: 'Sarah Johnson',
      customerEmail: 'sarah.j@email.com',
      customerPhone: '+1 (555) 123-4567',
      tour: 'Bali Paradise Adventure',
      tourId: 1,
      amount: 3500,
      date: 'July 15, 2024',
      bookingDate: 'May 15, 2024',
      status: 'confirmed',
      guests: 3,
      paymentMethod: 'Credit Card',
      paymentStatus: 'paid',
      specialRequests: 'Vegetarian meal required'
    },
    {
      id: 'BK002',
      customer: 'Michael Chen',
      customerEmail: 'michael.chen@email.com',
      customerPhone: '+1 (555) 234-5678',
      tour: 'Tokyo Explorer',
      tourId: 2,
      amount: 2800,
      date: 'August 10, 2024',
      bookingDate: 'May 14, 2024',
      status: 'pending',
      guests: 2,
      paymentMethod: 'PayPal',
      paymentStatus: 'pending',
      specialRequests: 'Window seat preferred'
    },
    {
      id: 'BK003',
      customer: 'Emma Wilson',
      customerEmail: 'emma.w@email.com',
      customerPhone: '+1 (555) 345-6789',
      tour: 'Paris Luxury Tour',
      tourId: 3,
      amount: 4200,
      date: 'June 5, 2024',
      bookingDate: 'May 13, 2024',
      status: 'completed',
      guests: 2,
      paymentMethod: 'Credit Card',
      paymentStatus: 'paid',
      specialRequests: ''
    },
    {
      id: 'BK004',
      customer: 'James Brown',
      customerEmail: 'james.b@email.com',
      customerPhone: '+1 (555) 456-7890',
      tour: 'NYC Weekend Getaway',
      tourId: 4,
      amount: 1800,
      date: 'September 20, 2024',
      bookingDate: 'May 12, 2024',
      status: 'confirmed',
      guests: 1,
      paymentMethod: 'Bank Transfer',
      paymentStatus: 'paid',
      specialRequests: ''
    },
    {
      id: 'BK005',
      customer: 'Lisa Anderson',
      customerEmail: 'lisa.a@email.com',
      customerPhone: '+1 (555) 567-8901',
      tour: 'Tokyo Explorer',
      tourId: 2,
      amount: 2800,
      date: 'August 15, 2024',
      bookingDate: 'May 11, 2024',
      status: 'cancelled',
      guests: 2,
      paymentMethod: 'Credit Card',
      paymentStatus: 'pending',
      specialRequests: ''
    },
    {
      id: 'BK006',
      customer: 'David Kim',
      customerEmail: 'david.k@email.com',
      customerPhone: '+1 (555) 678-9012',
      tour: 'Swiss Alps Adventure',
      tourId: 5,
      amount: 3900,
      date: 'October 1, 2024',
      bookingDate: 'May 10, 2024',
      status: 'confirmed',
      guests: 4,
      paymentMethod: 'Credit Card',
      paymentStatus: 'paid',
      specialRequests: 'Extra luggage allowance needed'
    },
    {
      id: 'BK007',
      customer: 'Maria Garcia',
      customerEmail: 'maria.g@email.com',
      customerPhone: '+1 (555) 789-0123',
      tour: 'Bali Paradise Adventure',
      tourId: 1,
      amount: 3500,
      date: 'July 20, 2024',
      bookingDate: 'May 9, 2024',
      status: 'pending',
      guests: 2,
      paymentMethod: 'PayPal',
      paymentStatus: 'pending',
      specialRequests: ''
    },
  ])

  useEffect(() => {
    setMounted(true)
  }, [])

  // Stats calculation
  const stats = {
    total: bookings.length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    pending: bookings.filter(b => b.status === 'pending').length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
    totalRevenue: bookings.reduce((sum, b) => sum + (b.paymentStatus === 'paid' ? b.amount : 0), 0),
  }

  // Filter bookings
  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.tour.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || booking.status === selectedStatus
    const matchesPaymentStatus = selectedPaymentStatus === 'all' || booking.paymentStatus === selectedPaymentStatus
    
    let matchesDateRange = true
    if (dateRange === 'today') {
      matchesDateRange = booking.bookingDate === new Date().toLocaleDateString()
    } else if (dateRange === 'week') {
      // Simplified - would need actual date comparison
      matchesDateRange = true
    }
    
    return matchesSearch && matchesStatus && matchesPaymentStatus && matchesDateRange
  })

  // Pagination
  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage)
  const paginatedBookings = filteredBookings.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const getStatusStyle = (status: string) => {
    const styles = {
      confirmed: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', border: 'border-green-200 dark:border-green-800', icon: <CheckCircle className="w-3 h-3" /> },
      pending: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', border: 'border-yellow-200 dark:border-yellow-800', icon: <Clock className="w-3 h-3" /> },
      completed: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-800', icon: <CheckCircle className="w-3 h-3" /> },
      cancelled: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', border: 'border-red-200 dark:border-red-800', icon: <XCircle className="w-3 h-3" /> },
    }
    return styles[status as keyof typeof styles] || styles.pending
  }

  const getPaymentStatusStyle = (status: string) => {
    const styles = {
      paid: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', label: 'Paid' },
      pending: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', label: 'Pending' },
      failed: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', label: 'Failed' },
      refunded: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400', label: 'Refunded' },
    }
    return styles[status as keyof typeof styles] || styles.pending
  }

  const handleStatusChange = (id: string, newStatus: string) => {
    setBookings(bookings.map(booking =>
      booking.id === id ? { ...booking, status: newStatus as any } : booking
    ))
  }

  const handleDeleteBooking = () => {
    if (selectedBooking) {
      setBookings(bookings.filter(b => b.id !== selectedBooking.id))
      setShowDeleteModal(false)
      setSelectedBooking(null)
    }
  }

  const handleExport = () => {
    console.log('Exporting bookings...')
  }

  if (!mounted) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-slate-950">
        <div className="w-64 bg-slate-950 animate-pulse"></div>
        <div className="flex-1 p-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-1/4"></div>
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="h-32 bg-gray-200 dark:bg-slate-700 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-950 dark:to-slate-900">
      <AdminSidebar />

      <div className="flex-1 overflow-y-auto">
        <div className="p-6 md:p-8">
          <div className="space-y-6 md:space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                  <Package className="w-8 h-8 text-blue-600" />
                  Bookings Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Track and manage all customer tour bookings
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-all"
                >
                  <Download className="w-4 h-4" />
                  Export
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all">
                  <RefreshCw className="w-4 h-4" />
                  Refresh
                </button>
              </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Total</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
                <p className="text-xs text-gray-400">Bookings</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Confirmed</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.confirmed}</p>
                <p className="text-xs text-gray-400">Bookings</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Pending</p>
                <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.pending}</p>
                <p className="text-xs text-gray-400">Bookings</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Completed</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.completed}</p>
                <p className="text-xs text-gray-400">Bookings</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Cancelled</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.cancelled}</p>
                <p className="text-xs text-gray-400">Bookings</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Revenue</p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">${(stats.totalRevenue / 1000).toFixed(0)}k</p>
                <p className="text-xs text-gray-400">Total</p>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by ID, customer or tour..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Status</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <select
                  value={selectedPaymentStatus}
                  onChange={(e) => setSelectedPaymentStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Payments</option>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                  <option value="refunded">Refunded</option>
                </select>
              </div>
            </div>

            {/* Bookings Table */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-slate-900/50">
                    <tr className="border-b border-gray-200 dark:border-slate-700">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Booking ID</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Customer</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Tour</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Date</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Guests</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Amount</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Payment</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                    {paginatedBookings.map((booking) => {
                      const statusStyle = getStatusStyle(booking.status)
                      const paymentStyle = getPaymentStatusStyle(booking.paymentStatus)
                      return (
                        <tr key={booking.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                          <td className="px-6 py-4 font-mono text-sm font-semibold text-gray-900 dark:text-white">
                            {booking.id}
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">{booking.customer}</p>
                              <p className="text-xs text-gray-500">{booking.customerEmail}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{booking.tour}</td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="text-gray-900 dark:text-white text-sm">{booking.date}</p>
                              <p className="text-xs text-gray-500">Booked: {booking.bookingDate}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{booking.guests}</td>
                          <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                            ${booking.amount.toLocaleString()}
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <span className={`inline-flex px-2 py-1 rounded-lg text-xs font-medium ${paymentStyle.bg} ${paymentStyle.text}`}>
                                {paymentStyle.label}
                              </span>
                              <p className="text-xs text-gray-500 mt-1">{booking.paymentMethod}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <select
                              value={booking.status}
                              onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                              className={`px-3 py-1 rounded-full text-xs font-medium border-0 focus:ring-2 focus:ring-blue-600 ${statusStyle.bg} ${statusStyle.text}`}
                            >
                              <option value="confirmed">Confirmed</option>
                              <option value="pending">Pending</option>
                              <option value="completed">Completed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => {
                                  setSelectedBooking(booking)
                                  setShowDetailsModal(true)
                                }}
                                className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                title="View Details"
                              >
                                <Eye className="w-4 h-4 text-blue-500" />
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedBooking(booking)
                                  setShowDeleteModal(true)
                                }}
                                className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Empty State */}
              {filteredBookings.length === 0 && (
                <div className="text-center py-12">
                  <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No bookings found</h3>
                  <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filters</p>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 p-4 border-t border-gray-200 dark:border-slate-700">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-gray-300 dark:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="flex gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-10 h-10 rounded-lg font-medium transition-all ${
                          currentPage === page
                            ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white'
                            : 'border border-gray-300 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg border border-gray-300 dark:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Details Modal */}
      {showDetailsModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Booking Details</h2>
                <button onClick={() => setShowDetailsModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Booking ID</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{selectedBooking.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusStyle(selectedBooking.status).bg} ${getStatusStyle(selectedBooking.status).text}`}>
                    {getStatusStyle(selectedBooking.status).icon}
                    {selectedBooking.status.charAt(0).toUpperCase() + selectedBooking.status.slice(1)}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Customer</p>
                <p className="font-semibold text-gray-900 dark:text-white">{selectedBooking.customer}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{selectedBooking.customerEmail}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{selectedBooking.customerPhone}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Tour</p>
                <p className="font-semibold text-gray-900 dark:text-white">{selectedBooking.tour}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Travel Date</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{selectedBooking.date}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Booking Date</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{selectedBooking.bookingDate}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Guests</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{selectedBooking.guests}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Total Amount</p>
                  <p className="font-semibold text-gray-900 dark:text-white">${selectedBooking.amount.toLocaleString()}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Payment Method</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{selectedBooking.paymentMethod}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Payment Status</p>
                  <span className={`inline-flex px-2 py-1 rounded-lg text-xs font-medium ${getPaymentStatusStyle(selectedBooking.paymentStatus).bg} ${getPaymentStatusStyle(selectedBooking.paymentStatus).text}`}>
                    {getPaymentStatusStyle(selectedBooking.paymentStatus).label}
                  </span>
                </div>
              </div>
              {selectedBooking.specialRequests && (
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Special Requests</p>
                  <p className="text-gray-900 dark:text-white">{selectedBooking.specialRequests}</p>
                </div>
              )}
            </div>
            <div className="p-6 border-t border-gray-200 dark:border-slate-700 flex gap-3">
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
                Edit Booking
              </button>
              <button className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all">
                Send Invoice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Delete Booking</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Are you sure you want to delete booking <strong className="text-gray-900 dark:text-white">{selectedBooking.id}</strong>?
            </p>
            <p className="text-sm text-red-600 dark:text-red-400 mb-4">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteBooking}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
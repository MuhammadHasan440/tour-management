'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { tours } from '@/lib/data/tours'
import { Calendar, MapPin, Users, Download, MoreVertical, CheckCircle, Clock, AlertCircle, Eye, Trash2, Printer, Mail, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'

export default function BookingsPage() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedBooking, setSelectedBooking] = useState<number | null>(null)
  const itemsPerPage = 5

  const bookings = [
    {
      id: 1,
      tour: tours[0],
      bookingDate: 'May 15, 2024',
      departDate: 'July 1, 2024',
      status: 'confirmed',
      guests: 3,
      totalPrice: 4500,
      bookingRef: 'EXP-2024-001',
      paymentStatus: 'paid'
    },
    {
      id: 2,
      tour: tours[1],
      bookingDate: 'April 20, 2024',
      departDate: 'August 10, 2024',
      status: 'upcoming',
      guests: 2,
      totalPrice: 3200,
      bookingRef: 'EXP-2024-002',
      paymentStatus: 'paid'
    },
    {
      id: 3,
      tour: tours[2],
      bookingDate: 'March 10, 2024',
      departDate: 'June 5, 2024',
      status: 'completed',
      guests: 4,
      totalPrice: 5800,
      bookingRef: 'EXP-2024-003',
      paymentStatus: 'paid'
    },
    {
      id: 4,
      tour: tours[3],
      bookingDate: 'February 5, 2024',
      departDate: 'September 15, 2024',
      status: 'upcoming',
      guests: 2,
      totalPrice: 3998,
      bookingRef: 'EXP-2024-004',
      paymentStatus: 'pending'
    },
  ]

  useEffect(() => {
    setMounted(true)
  }, [])

  const getStatusBadge = (status: string) => {
    const styles = {
      confirmed: {
        bg: 'bg-green-50 dark:bg-green-950/20',
        border: 'border-green-200 dark:border-green-800',
        text: 'text-green-700 dark:text-green-400',
        icon: <CheckCircle className="w-4 h-4" />
      },
      upcoming: {
        bg: 'bg-blue-50 dark:bg-blue-950/20',
        border: 'border-blue-200 dark:border-blue-800',
        text: 'text-blue-700 dark:text-blue-400',
        icon: <Clock className="w-4 h-4" />
      },
      completed: {
        bg: 'bg-gray-50 dark:bg-gray-900/30',
        border: 'border-gray-200 dark:border-gray-700',
        text: 'text-gray-700 dark:text-gray-400',
        icon: <CheckCircle className="w-4 h-4" />
      },
      cancelled: {
        bg: 'bg-red-50 dark:bg-red-950/20',
        border: 'border-red-200 dark:border-red-800',
        text: 'text-red-700 dark:text-red-400',
        icon: <AlertCircle className="w-4 h-4" />
      }
    }
    return styles[status as keyof typeof styles] || styles.upcoming
  }

  const getPaymentStatusBadge = (status: string) => {
    if (status === 'paid') {
      return { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', label: 'Paid' }
    }
    return { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', label: 'Pending' }
  }

  const filteredBookings = bookings.filter(booking => {
    if (activeFilter === 'All') return true
    return booking.status === activeFilter.toLowerCase()
  })

  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage)
  const paginatedBookings = filteredBookings.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  if (!mounted) return null

  return (
    <DashboardLayout>
      <div className="space-y-6 md:space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            My Bookings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
            Manage and track all your tour reservations
          </p>
        </div>

        {/* Filters - Responsive */}
        <div className="flex flex-wrap gap-2 md:gap-3">
          {['All', 'Upcoming', 'Confirmed', 'Completed', 'Cancelled'].map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilter(filter)
                setCurrentPage(1)
              }}
              className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg font-medium text-sm md:text-base transition-all ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-3 md:p-4 border border-gray-200 dark:border-slate-700">
            <p className="text-gray-500 dark:text-gray-500 text-xs md:text-sm">Total Bookings</p>
            <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{bookings.length}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-3 md:p-4 border border-gray-200 dark:border-slate-700">
            <p className="text-gray-500 dark:text-gray-500 text-xs md:text-sm">Upcoming Trips</p>
            <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
              {bookings.filter(b => b.status === 'upcoming').length}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-3 md:p-4 border border-gray-200 dark:border-slate-700">
            <p className="text-gray-500 dark:text-gray-500 text-xs md:text-sm">Total Spent</p>
            <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
              ${bookings.reduce((sum, b) => sum + b.totalPrice, 0).toLocaleString()}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-3 md:p-4 border border-gray-200 dark:border-slate-700">
            <p className="text-gray-500 dark:text-gray-500 text-xs md:text-sm">Countries Visited</p>
            <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
              {new Set(bookings.map(b => b.tour.destination)).size}
            </p>
          </div>
        </div>

        {/* Bookings Grid/Table - Responsive */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-slate-900/50">
                <tr className="border-b border-gray-200 dark:border-slate-700">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Tour</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Departure</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Guests</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Payment</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Total</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                {paginatedBookings.map((booking) => {
                  const statusStyle = getStatusBadge(booking.status)
                  const paymentStyle = getPaymentStatusBadge(booking.paymentStatus)
                  return (
                    <tr key={booking.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0 overflow-hidden">
                            <img 
                              src={booking.tour.image} 
                              alt={booking.tour.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white truncate max-w-[200px]">
                              {booking.tour.title}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {booking.tour.destination}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-sm">{booking.departDate}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="text-sm">{booking.guests} guests</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium ${statusStyle.bg} ${statusStyle.border} ${statusStyle.text}`}>
                          {statusStyle.icon}
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-lg text-xs font-medium ${paymentStyle.bg} ${paymentStyle.text}`}>
                          {paymentStyle.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        ${booking.totalPrice.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => setSelectedBooking(selectedBooking === booking.id ? null : booking.id)}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                            <Download className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                            <Mail className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden divide-y divide-gray-200 dark:divide-slate-700">
            {paginatedBookings.map((booking) => {
              const statusStyle = getStatusBadge(booking.status)
              const paymentStyle = getPaymentStatusBadge(booking.paymentStatus)
              return (
                <div key={booking.id} className="p-4 space-y-3">
                  {/* Tour Info */}
                  <div className="flex items-start gap-3">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0 overflow-hidden">
                      <img 
                        src={booking.tour.image} 
                        alt={booking.tour.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {booking.tour.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {booking.tour.destination}
                      </p>
                    </div>
                  </div>

                  {/* Booking Details */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-gray-500 dark:text-gray-500 text-xs">Departure Date</p>
                      <p className="text-gray-900 dark:text-white font-medium">{booking.departDate}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-500 text-xs">Booking Reference</p>
                      <p className="text-gray-900 dark:text-white font-medium text-xs">{booking.bookingRef}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-500 text-xs">Guests</p>
                      <p className="text-gray-900 dark:text-white font-medium">{booking.guests} guests</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-500 text-xs">Total Price</p>
                      <p className="text-gray-900 dark:text-white font-bold">${booking.totalPrice.toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Status Badges */}
                  <div className="flex flex-wrap gap-2">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${statusStyle.bg} ${statusStyle.border} ${statusStyle.text}`}>
                      {statusStyle.icon}
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                    <span className={`inline-flex items-center px-2 py-1 rounded-lg text-xs font-medium ${paymentStyle.bg} ${paymentStyle.text}`}>
                      {paymentStyle.label}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <button className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                      View Details
                    </button>
                    <button className="px-3 py-2 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium transition-colors">
                      Download
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Empty State */}
          {filteredBookings.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No bookings found</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">You haven't made any {activeFilter.toLowerCase()} bookings yet.</p>
              <Link 
                href="/tours" 
                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all"
              >
                Browse Tours
              </Link>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 p-4 border-t border-gray-200 dark:border-slate-700">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div className="flex gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                      currentPage === page
                        ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white'
                        : 'bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
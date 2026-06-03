'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
import { 
  BarChart3, 
  Users, 
  TrendingUp, 
  AlertCircle, 
  DollarSign, 
  Package,
  Calendar,
  Eye,
  ChevronRight,
  Star,
  Clock,
  CheckCircle,
  XCircle,
  MoreVertical,
  Download,
  Filter,
  RefreshCw,
  Activity,
  ShoppingBag,
  CreditCard,
  UserCheck,
  Globe,
  Zap,
  Award,
  Settings,
  Trophy 
} from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AdminDashboardPage() {
  const [mounted, setMounted] = useState(false)
  const [timeRange, setTimeRange] = useState('month')
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Stats data with proper calculations
  const stats = [
    {
      label: 'Total Revenue',
      value: '$156,450',
      icon: <DollarSign className="w-6 h-6" />,
      trend: '+12.5% from last month',
      trendUp: true,
      color: 'from-emerald-600 to-teal-600',
      bgGradient: 'from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20',
    },
    {
      label: 'Total Bookings',
      value: '1,234',
      icon: <Package className="w-6 h-6" />,
      trend: '+8.2% this month',
      trendUp: true,
      color: 'from-blue-600 to-cyan-600',
      bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20',
    },
    {
      label: 'Active Users',
      value: '5,432',
      icon: <Users className="w-6 h-6" />,
      trend: '+245 new users',
      trendUp: true,
      color: 'from-purple-600 to-pink-600',
      bgGradient: 'from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20',
    },
    {
      label: 'Conversion Rate',
      value: '3.24%',
      icon: <TrendingUp className="w-6 h-6" />,
      trend: '+0.5% improvement',
      trendUp: true,
      color: 'from-orange-600 to-red-600',
      bgGradient: 'from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20',
    },
  ]

  const recentBookings = [
    { id: 1, customer: 'Sarah Johnson', tour: 'Bali Paradise Adventure', amount: 3500, date: '2 hours ago', status: 'confirmed', paymentMethod: 'Credit Card' },
    { id: 2, customer: 'Michael Chen', tour: 'Tokyo Explorer', amount: 2800, date: '5 hours ago', status: 'pending', paymentMethod: 'PayPal' },
    { id: 3, customer: 'Emma Wilson', tour: 'Paris Luxury Tour', amount: 4200, date: '1 day ago', status: 'confirmed', paymentMethod: 'Credit Card' },
    { id: 4, customer: 'James Brown', tour: 'NYC Weekend Getaway', amount: 1800, date: '2 days ago', status: 'completed', paymentMethod: 'Bank Transfer' },
    { id: 5, customer: 'Lisa Garcia', tour: 'Swiss Alps Adventure', amount: 3900, date: '3 days ago', status: 'confirmed', paymentMethod: 'Credit Card' },
  ]

  const topTours = [
    { name: 'Bali Paradise Adventure', sales: 245, revenue: 857500, rating: 4.9 },
    { name: 'Tokyo Explorer', sales: 189, revenue: 529200, rating: 4.8 },
    { name: 'Paris Luxury Tour', sales: 156, revenue: 655200, rating: 4.9 },
    { name: 'NYC Weekend Getaway', sales: 134, revenue: 241200, rating: 4.7 },
    { name: 'Swiss Alps Adventure', sales: 112, revenue: 436800, rating: 4.8 },
  ]

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1500)
  }

  // Don't render anything on the server to prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-slate-950">
        <div className="w-64 bg-slate-950 animate-pulse"></div>
        <div className="flex-1 p-8">
          <div className="animate-pulse space-y-4">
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
      {/* Admin Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 md:p-8">
          <div className="space-y-6 md:space-y-8">
            {/* Header with Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  Admin Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Manage tours, bookings, and monitor platform performance
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleRefresh}
                  className="p-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
                  aria-label="Refresh data"
                >
                  <RefreshCw className={`w-5 h-5 text-gray-600 dark:text-gray-400 ${isRefreshing ? 'animate-spin' : ''}`} />
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all">
                  <Download className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Export</span>
                </button>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="group">
                  <div className={`relative overflow-hidden rounded-xl p-5 bg-gradient-to-br ${stat.bgGradient} border border-gray-200 dark:border-slate-700 transition-all duration-300 hover:shadow-lg`}>
                    <div className="relative flex items-start justify-between">
                      <div>
                        <p className="text-gray-600 dark:text-gray-400 text-xs md:text-sm font-medium">{stat.label}</p>
                        <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-2">
                          {stat.value}
                        </p>
                        <p className="text-xs text-green-600 dark:text-green-400 mt-2 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          {stat.trend}
                        </p>
                      </div>
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-md`}>
                        {stat.icon}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts and Top Tours Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Revenue Chart */}
              <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-200 dark:border-slate-700">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <Activity className="w-5 h-5 text-blue-600" />
                      Revenue Overview
                    </h2>
                    <div className="flex gap-2">
                      {['week', 'month', 'year'].map((range) => (
                        <button
                          key={range}
                          onClick={() => setTimeRange(range)}
                          className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                            timeRange === range
                              ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white'
                              : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                          }`}
                        >
                          {range.charAt(0).toUpperCase() + range.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-4 md:p-6">
                  <div className="h-64 md:h-80 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 rounded-xl flex items-center justify-center border border-gray-200 dark:border-slate-700">
                    <div className="text-center">
                      <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-500 dark:text-gray-400">Interactive chart visualization will appear here</p>
                      <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Showing revenue trends for {timeRange}ly period</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Top Tours */}
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-200 dark:border-slate-700">
                  <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-yellow-600" />
                    Top Performing Tours
                  </h2>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-slate-700">
                  {topTours.map((tour, idx) => (
                    <div key={idx} className="p-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          #{idx + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 dark:text-white truncate">{tour.name}</p>
                          <div className="flex items-center gap-3 mt-1">
                            <p className="text-xs text-gray-500">{tour.sales} sales</p>
                            <div className="flex items-center gap-0.5">
                              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs text-gray-600 dark:text-gray-400">{tour.rating}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">${(tour.revenue / 1000).toFixed(0)}k</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
              <div className="p-4 md:p-6 border-b border-gray-200 dark:border-slate-700">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5 text-blue-600" />
                      Recent Bookings
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Latest customer bookings and their status</p>
                  </div>
                  <Link href="/admin/bookings" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm inline-flex items-center gap-1">
                    View All
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-slate-900/50">
                    <tr className="border-b border-gray-200 dark:border-slate-700">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Customer</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Tour</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Amount</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Payment</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Date</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                    {recentBookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{booking.customer}</td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{booking.tour}</td>
                        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">${booking.amount.toLocaleString()}</td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{booking.paymentMethod}</td>
                        <td className="px-6 py-4 text-gray-500 dark:text-gray-500 text-sm">{booking.date}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                            booking.status === 'confirmed'
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                              : booking.status === 'pending'
                              ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
                          }`}>
                            {booking.status === 'confirmed' && <CheckCircle className="w-3 h-3" />}
                            {booking.status === 'pending' && <Clock className="w-3 h-3" />}
                            {booking.status === 'completed' && <CheckCircle className="w-3 h-3" />}
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                            <Eye className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden divide-y divide-gray-200 dark:divide-slate-700">
                {recentBookings.map((booking) => (
                  <div key={booking.id} className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{booking.customer}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{booking.tour}</p>
                      </div>
                      <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
                        <MoreVertical className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <p className="text-gray-500 dark:text-gray-500 text-xs">Amount</p>
                        <p className="font-semibold text-gray-900 dark:text-white">${booking.amount.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-500 text-xs">Payment</p>
                        <p className="text-gray-700 dark:text-gray-300">{booking.paymentMethod}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-500 text-xs">Date</p>
                        <p className="text-gray-700 dark:text-gray-300">{booking.date}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-500 text-xs">Status</p>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                          booking.status === 'confirmed'
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                            : booking.status === 'pending'
                            ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
                        }`}>
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link href="/admin/tours/new" className="group">
                <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-5 text-white hover:shadow-xl transition-all transform hover:scale-105">
                  <Package className="w-8 h-8 mb-3 opacity-90" />
                  <h3 className="font-bold text-lg mb-1">Add New Tour</h3>
                  <p className="text-white/80 text-sm">Create a new tour package</p>
                </div>
              </Link>
              <Link href="/admin/users" className="group">
                <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl p-5 text-white hover:shadow-xl transition-all transform hover:scale-105">
                  <Users className="w-8 h-8 mb-3 opacity-90" />
                  <h3 className="font-bold text-lg mb-1">Manage Users</h3>
                  <p className="text-white/80 text-sm">View and manage user accounts</p>
                </div>
              </Link>
              <Link href="/admin/reports" className="group">
                <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl p-5 text-white hover:shadow-xl transition-all transform hover:scale-105">
                  <BarChart3 className="w-8 h-8 mb-3 opacity-90" />
                  <h3 className="font-bold text-lg mb-1">Generate Reports</h3>
                  <p className="text-white/80 text-sm">Download analytics reports</p>
                </div>
              </Link>
              <Link href="/admin/settings" className="group">
                <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-xl p-5 text-white hover:shadow-xl transition-all transform hover:scale-105">
                  <Settings className="w-8 h-8 mb-3 opacity-90" />
                  <h3 className="font-bold text-lg mb-1">System Settings</h3>
                  <p className="text-white/80 text-sm">Configure platform settings</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
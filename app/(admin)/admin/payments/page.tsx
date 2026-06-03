'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
import {
  CreditCard,
  DollarSign,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Eye,
  Download,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Calendar,
  Users,
  Package,
  Receipt,
  Printer,
  Mail,
  FileText,
  Ban,
  RefreshCcw,
  Shield,
  Building,
  Smartphone,
  Wallet,
  Landmark,
  Apple,
  Send
} from 'lucide-react'
import { useState, useEffect } from 'react'

interface Payment {
  id: string
  bookingId: string
  customer: string
  customerEmail: string
  tour: string
  amount: number
  paymentDate: string
  paymentMethod: 'credit_card' | 'paypal' | 'bank_transfer' | 'stripe' | 'cash'
  status: 'completed' | 'pending' | 'failed' | 'refunded'
  transactionId: string
  fee: number
  netAmount: number
  refundAmount?: number
  refundDate?: string
}

export default function AdminPaymentsPage() {
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedMethod, setSelectedMethod] = useState('all')
  const [dateRange, setDateRange] = useState('month')
  const [currentPage, setCurrentPage] = useState(1)
  const [showRefundModal, setShowRefundModal] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null)
  const [refundAmount, setRefundAmount] = useState('')
  const [refundReason, setRefundReason] = useState('')
  const itemsPerPage = 10

  const [payments, setPayments] = useState<Payment[]>([
    {
      id: 'PAY-001',
      bookingId: 'BK001',
      customer: 'Sarah Johnson',
      customerEmail: 'sarah.j@email.com',
      tour: 'Bali Paradise Adventure',
      amount: 3500,
      paymentDate: '2024-05-15',
      paymentMethod: 'credit_card',
      status: 'completed',
      transactionId: 'txn_001a2b3c',
      fee: 105,
      netAmount: 3395,
    },
    {
      id: 'PAY-002',
      bookingId: 'BK002',
      customer: 'Michael Chen',
      customerEmail: 'michael.c@email.com',
      tour: 'Tokyo Explorer',
      amount: 2800,
      paymentDate: '2024-05-14',
      paymentMethod: 'paypal',
      status: 'completed',
      transactionId: 'txn_004d5e6f',
      fee: 84,
      netAmount: 2716,
    },
    {
      id: 'PAY-003',
      bookingId: 'BK003',
      customer: 'Emma Wilson',
      customerEmail: 'emma.w@email.com',
      tour: 'Paris Luxury Tour',
      amount: 4200,
      paymentDate: '2024-05-13',
      paymentMethod: 'credit_card',
      status: 'completed',
      transactionId: 'txn_007g8h9i',
      fee: 126,
      netAmount: 4074,
    },
    {
      id: 'PAY-004',
      bookingId: 'BK004',
      customer: 'James Brown',
      customerEmail: 'james.b@email.com',
      tour: 'NYC Weekend Getaway',
      amount: 1800,
      paymentDate: '2024-05-12',
      paymentMethod: 'bank_transfer',
      status: 'pending',
      transactionId: 'txn_010j1k2l',
      fee: 0,
      netAmount: 1800,
    },
    {
      id: 'PAY-005',
      bookingId: 'BK005',
      customer: 'Lisa Anderson',
      customerEmail: 'lisa.a@email.com',
      tour: 'Tokyo Explorer',
      amount: 2800,
      paymentDate: '2024-05-11',
      paymentMethod: 'credit_card',
      status: 'refunded',
      transactionId: 'txn_013m4n5o',
      fee: 84,
      netAmount: 0,
      refundAmount: 2800,
      refundDate: '2024-05-20',
    },
    {
      id: 'PAY-006',
      bookingId: 'BK006',
      customer: 'David Kim',
      customerEmail: 'david.k@email.com',
      tour: 'Swiss Alps Adventure',
      amount: 3900,
      paymentDate: '2024-05-10',
      paymentMethod: 'stripe',
      status: 'completed',
      transactionId: 'txn_016p7q8r',
      fee: 117,
      netAmount: 3783,
    },
    {
      id: 'PAY-007',
      bookingId: 'BK007',
      customer: 'Maria Garcia',
      customerEmail: 'maria.g@email.com',
      tour: 'Bali Paradise Adventure',
      amount: 3500,
      paymentDate: '2024-05-09',
      paymentMethod: 'credit_card',
      status: 'failed',
      transactionId: 'txn_019s9t0u',
      fee: 0,
      netAmount: 0,
    },
  ])

  useEffect(() => {
    setMounted(true)
  }, [])

  // Calculate summary stats
  const stats = {
    totalRevenue: payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0),
    totalRefunds: payments.filter(p => p.status === 'refunded').reduce((sum, p) => sum + (p.refundAmount || 0), 0),
    totalFees: payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.fee, 0),
    netRevenue: payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.netAmount, 0),
    pendingCount: payments.filter(p => p.status === 'pending').length,
    failedCount: payments.filter(p => p.status === 'failed').length,
    successRate: ((payments.filter(p => p.status === 'completed').length / payments.length) * 100).toFixed(1),
  }

  // Filter payments
  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.bookingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.customer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || payment.status === selectedStatus
    const matchesMethod = selectedMethod === 'all' || payment.paymentMethod === selectedMethod
    return matchesSearch && matchesStatus && matchesMethod
  })

  // Pagination
  const totalPages = Math.ceil(filteredPayments.length / itemsPerPage)
  const paginatedPayments = filteredPayments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const getStatusStyle = (status: string) => {
    const styles = {
      completed: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', icon: <CheckCircle className="w-3 h-3" /> },
      pending: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', icon: <Clock className="w-3 h-3" /> },
      failed: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', icon: <XCircle className="w-3 h-3" /> },
      refunded: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400', icon: <RefreshCcw className="w-3 h-3" /> },
    }
    return styles[status as keyof typeof styles] || styles.pending
  }

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'credit_card': return <CreditCard className="w-4 h-4" />
      case 'paypal': return <Send className="w-4 h-4" />
      case 'bank_transfer': return <Landmark className="w-4 h-4" />
      case 'stripe': return <Building className="w-4 h-4" />
      case 'cash': return <Wallet className="w-4 h-4" />
      default: return <CreditCard className="w-4 h-4" />
    }
  }

  const getMethodName = (method: string) => {
    const names = {
      credit_card: 'Credit Card',
      paypal: 'PayPal',
      bank_transfer: 'Bank Transfer',
      stripe: 'Stripe',
      cash: 'Cash',
    }
    return names[method as keyof typeof names] || method
  }

  const handleProcessRefund = () => {
    if (selectedPayment && refundAmount) {
      const updatedPayments = payments.map(p =>
        p.id === selectedPayment.id
          ? {
              ...p,
              status: 'refunded' as const,
              refundAmount: parseFloat(refundAmount),
              refundDate: new Date().toISOString().split('T')[0],
              netAmount: 0,
            }
          : p
      )
      setPayments(updatedPayments)
      setShowRefundModal(false)
      setSelectedPayment(null)
      setRefundAmount('')
      setRefundReason('')
    }
  }

  const handleExport = () => {
    console.log('Exporting payment data...')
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
                  <CreditCard className="w-8 h-8 text-blue-600" />
                  Payment Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Track and manage all payment transactions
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
                  Sync
                </button>
              </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Total Revenue</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">${(stats.totalRevenue / 1000).toFixed(1)}k</p>
                    <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                      <TrendingUp className="w-3 h-3" />
                      +12.5%
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Net Revenue</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">${(stats.netRevenue / 1000).toFixed(1)}k</p>
                    <p className="text-xs text-gray-500 mt-1">After fees</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Processing Fees</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">${(stats.totalFees / 1000).toFixed(1)}k</p>
                    <p className="text-xs text-orange-600 mt-1">~3% average</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                    <Receipt className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Success Rate</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.successRate}%</p>
                    <p className="text-xs text-green-600 mt-1">+5.2%</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Total Refunds</p>
                <p className="text-lg font-bold text-red-600">${(stats.totalRefunds / 1000).toFixed(1)}k</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Pending</p>
                <p className="text-lg font-bold text-yellow-600">{stats.pendingCount}</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Failed</p>
                <p className="text-lg font-bold text-red-600">{stats.failedCount}</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Avg. Transaction</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">${(stats.totalRevenue / payments.length).toFixed(0)}</p>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by payment ID, booking ID, or customer..."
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
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                  <option value="refunded">Refunded</option>
                </select>
                <select
                  value={selectedMethod}
                  onChange={(e) => setSelectedMethod(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Methods</option>
                  <option value="credit_card">Credit Card</option>
                  <option value="paypal">PayPal</option>
                  <option value="stripe">Stripe</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="cash">Cash</option>
                </select>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="week">Last 7 days</option>
                  <option value="month">Last 30 days</option>
                  <option value="quarter">Last 90 days</option>
                  <option value="year">Last 12 months</option>
                </select>
              </div>
            </div>

            {/* Payments Table */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-slate-900/50">
                    <tr className="border-b border-gray-200 dark:border-slate-700">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Payment ID</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Customer</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Tour</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Amount</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Method</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Date</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                    {paginatedPayments.map((payment) => {
                      const statusStyle = getStatusStyle(payment.status)
                      return (
                        <tr key={payment.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                          <td className="px-6 py-4 font-mono text-sm font-semibold text-gray-900 dark:text-white">
                            {payment.id}
                            <p className="text-xs text-gray-500">Booking: {payment.bookingId}</p>
                           </td>
                          <td className="px-6 py-4">
                            <p className="font-medium text-gray-900 dark:text-white">{payment.customer}</p>
                            <p className="text-xs text-gray-500">{payment.customerEmail}</p>
                          </td>
                          <td className="px-6 py-4 text-gray-600 dark:text-gray-400 max-w-[200px] truncate">
                            {payment.tour}
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-semibold text-gray-900 dark:text-white">${payment.amount.toLocaleString()}</p>
                              <p className="text-xs text-gray-500">Fee: ${payment.fee}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              {getMethodIcon(payment.paymentMethod)}
                              <span className="text-sm text-gray-700 dark:text-gray-300">{getMethodName(payment.paymentMethod)}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                            {new Date(payment.paymentDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}>
                              {statusStyle.icon}
                              {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => {
                                  setSelectedPayment(payment)
                                  setShowRefundModal(true)
                                }}
                                disabled={payment.status !== 'completed'}
                                className={`p-1.5 rounded-lg transition-colors ${
                                  payment.status === 'completed'
                                    ? 'hover:bg-gray-100 dark:hover:bg-slate-700 text-orange-500'
                                    : 'opacity-50 cursor-not-allowed'
                                }`}
                                title="Refund"
                              >
                                <RefreshCcw className="w-4 h-4" />
                              </button>
                              <button
                                className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                title="Receipt"
                              >
                                <Receipt className="w-4 h-4 text-blue-500" />
                              </button>
                              <button
                                className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                title="Email Receipt"
                              >
                                <Mail className="w-4 h-4 text-green-500" />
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
              {filteredPayments.length === 0 && (
                <div className="text-center py-12">
                  <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No payments found</h3>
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

      {/* Refund Modal */}
      {showRefundModal && selectedPayment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Process Refund</h2>
                <button onClick={() => setShowRefundModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Payment ID</p>
                <p className="font-semibold text-gray-900 dark:text-white">{selectedPayment.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Customer</p>
                <p className="font-semibold text-gray-900 dark:text-white">{selectedPayment.customer}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Original Amount</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">${selectedPayment.amount.toLocaleString()}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Refund Amount
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="number"
                    value={refundAmount}
                    onChange={(e) => setRefundAmount(e.target.value)}
                    max={selectedPayment.amount}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="Enter refund amount"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Refund Reason
                </label>
                <textarea
                  value={refundReason}
                  onChange={(e) => setRefundReason(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Reason for refund..."
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 dark:border-slate-700 flex gap-3">
              <button
                onClick={() => setShowRefundModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleProcessRefund}
                disabled={!refundAmount || parseFloat(refundAmount) > selectedPayment.amount}
                className="flex-1 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Process Refund
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
import {
  Gift,
  Plus,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Eye,
  Edit,
  Trash2,
  Download,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Calendar,
  Tag,
  Percent,
  DollarSign,
  Ticket,
  Users,
  Globe,
  Smartphone,
  Mail,
  Send,
  Copy,
  Link as LinkIcon,
  MoreVertical,
  TrendingUp,
  Award,
  Shield,
  Ban,
  Zap,
  Star,
  Heart,
  ShoppingBag,
  CreditCard,
  Wallet,
  Code
} from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface Promotion {
  id: number
  code: string
  name: string
  description: string
  type: 'percentage' | 'fixed' | 'bogo' | 'free_shipping'
  discountValue: number
  minPurchase?: number
  maxDiscount?: number
  usageLimit: number
  usedCount: number
  perUserLimit: number
  startDate: string
  endDate: string
  status: 'active' | 'scheduled' | 'expired' | 'paused'
  applicableTo: 'all' | 'specific_tours' | 'specific_categories'
  applicableItems: number[]
  userGroups: ('new' | 'existing' | 'all')[]
  visibility: 'public' | 'private' | 'affiliate'
  createdAt: string
  lastModified: string
}

export default function AdminPromotionsPage() {
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const [currentPage, setCurrentPage] = useState(1)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showCouponModal, setShowCouponModal] = useState(false)
  const [selectedPromo, setSelectedPromo] = useState<Promotion | null>(null)
  const [copySuccess, setCopySuccess] = useState(false)
  const itemsPerPage = 10

  const [promotions, setPromotions] = useState<Promotion[]>([
    {
      id: 1,
      code: 'WELCOME20',
      name: 'Welcome Discount',
      description: '20% off on first booking for new customers',
      type: 'percentage',
      discountValue: 20,
      minPurchase: 100,
      maxDiscount: 500,
      usageLimit: 500,
      usedCount: 245,
      perUserLimit: 1,
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      status: 'active',
      applicableTo: 'all',
      applicableItems: [],
      userGroups: ['new'],
      visibility: 'public',
      createdAt: '2024-01-01',
      lastModified: '2024-05-01'
    },
    {
      id: 2,
      code: 'SUMMER30',
      name: 'Summer Sale',
      description: '30% off on all summer packages',
      type: 'percentage',
      discountValue: 30,
      minPurchase: 200,
      maxDiscount: 1000,
      usageLimit: 1000,
      usedCount: 567,
      perUserLimit: 2,
      startDate: '2024-06-01',
      endDate: '2024-08-31',
      status: 'scheduled',
      applicableTo: 'specific_categories',
      applicableItems: [1, 2],
      userGroups: ['all'],
      visibility: 'public',
      createdAt: '2024-05-01',
      lastModified: '2024-05-15'
    },
    {
      id: 3,
      code: 'FLASH50',
      name: 'Flash Sale',
      description: '50% off on Bali Adventure (Limited time)',
      type: 'percentage',
      discountValue: 50,
      minPurchase: 0,
      maxDiscount: 250,
      usageLimit: 100,
      usedCount: 89,
      perUserLimit: 1,
      startDate: '2024-05-10',
      endDate: '2024-05-20',
      status: 'active',
      applicableTo: 'specific_tours',
      applicableItems: [1],
      userGroups: ['all'],
      visibility: 'public',
      createdAt: '2024-05-05',
      lastModified: '2024-05-05'
    },
    {
      id: 4,
      code: 'REFER50',
      name: 'Referral Bonus',
      description: '$50 off for both referrer and friend',
      type: 'fixed',
      discountValue: 50,
      minPurchase: 150,
      maxDiscount: 50,
      usageLimit: 200,
      usedCount: 45,
      perUserLimit: 3,
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      status: 'active',
      applicableTo: 'all',
      applicableItems: [],
      userGroups: ['existing'],
      visibility: 'private',
      createdAt: '2024-01-01',
      lastModified: '2024-01-01'
    },
    {
      id: 5,
      code: 'BOGO50',
      name: 'Buy One Get One 50% Off',
      description: 'Book one tour, get 50% off second tour',
      type: 'bogo',
      discountValue: 50,
      minPurchase: 300,
      usageLimit: 150,
      usedCount: 78,
      perUserLimit: 1,
      startDate: '2024-04-01',
      endDate: '2024-06-30',
      status: 'active',
      applicableTo: 'all',
      applicableItems: [],
      userGroups: ['all'],
      visibility: 'public',
      createdAt: '2024-03-15',
      lastModified: '2024-03-15'
    },
    {
      id: 6,
      code: 'FREESHIP',
      name: 'Free Shipping',
      description: 'Free shipping on all bookings over $500',
      type: 'free_shipping',
      discountValue: 0,
      minPurchase: 500,
      usageLimit: 500,
      usedCount: 124,
      perUserLimit: 5,
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      status: 'expired',
      applicableTo: 'all',
      applicableItems: [],
      userGroups: ['all'],
      visibility: 'public',
      createdAt: '2024-01-01',
      lastModified: '2024-01-01'
    },
  ])

  useEffect(() => {
    setMounted(true)
  }, [])

  const stats = {
    total: promotions.length,
    active: promotions.filter(p => p.status === 'active').length,
    scheduled: promotions.filter(p => p.status === 'scheduled').length,
    expired: promotions.filter(p => p.status === 'expired').length,
    totalUsage: promotions.reduce((sum, p) => sum + p.usedCount, 0),
    totalRedemptions: promotions.reduce((sum, p) => sum + p.usedCount, 0),
    averageDiscount: (promotions.reduce((sum, p) => sum + p.discountValue, 0) / promotions.length).toFixed(0),
  }

  const filteredPromotions = promotions.filter(promo => {
    const matchesSearch = promo.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         promo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         promo.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === 'all' || promo.type === selectedType
    const matchesStatus = selectedStatus === 'all' || promo.status === selectedStatus
    return matchesSearch && matchesType && matchesStatus
  })

  const sortedPromotions = [...filteredPromotions].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      case 'usage':
        return b.usedCount - a.usedCount
      case 'discount':
        return b.discountValue - a.discountValue
      case 'code':
        return a.code.localeCompare(b.code)
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    }
  })

  const totalPages = Math.ceil(sortedPromotions.length / itemsPerPage)
  const paginatedPromotions = sortedPromotions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleDeletePromotion = () => {
    if (selectedPromo) {
      setPromotions(promotions.filter(p => p.id !== selectedPromo.id))
      setShowDeleteModal(false)
      setSelectedPromo(null)
    }
  }

  const handleStatusChange = (id: number, newStatus: string) => {
    setPromotions(promotions.map(promo =>
      promo.id === id ? { ...promo, status: newStatus as any, lastModified: new Date().toISOString().split('T')[0] } : promo
    ))
  }

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    setCopySuccess(true)
    setTimeout(() => setCopySuccess(false), 2000)
  }

  const getTypeBadge = (type: string) => {
    const types = {
      percentage: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', icon: <Percent className="w-3 h-3" />, label: 'Percentage' },
      fixed: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', icon: <DollarSign className="w-3 h-3" />, label: 'Fixed Amount' },
      bogo: { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-400', icon: <Gift className="w-3 h-3" />, label: 'BOGO' },
      free_shipping: { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400', icon: <Truck className="w-3 h-3" />, label: 'Free Shipping' },
    }
    return types[type as keyof typeof types] || types.percentage
  }

  const getStatusBadge = (status: string) => {
    const statuses = {
      active: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', icon: <CheckCircle className="w-3 h-3" /> },
      scheduled: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', icon: <Clock className="w-3 h-3" /> },
      expired: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400', icon: <XCircle className="w-3 h-3" /> },
      paused: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', icon: <Ban className="w-3 h-3" /> },
    }
    return statuses[status as keyof typeof statuses] || statuses.active
  }

  const getDiscountDisplay = (promo: Promotion) => {
    switch (promo.type) {
      case 'percentage':
        return `${promo.discountValue}% OFF`
      case 'fixed':
        return `$${promo.discountValue} OFF`
      case 'bogo':
        return `${promo.discountValue}% OFF 2nd`
      case 'free_shipping':
        return 'Free Shipping'
      default:
        return `${promo.discountValue}% OFF`
    }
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
                  <Gift className="w-8 h-8 text-pink-500" />
                  Promotions & Discounts
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Create and manage promotional codes and special offers
                </p>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-all">
                  <Download className="w-4 h-4" />
                  Export
                </button>
                <button
                  onClick={() => setShowCouponModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-600 to-orange-600 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Create Promo
                </button>
              </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Total</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
                <p className="text-xs text-gray-400">Promotions</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Active</p>
                <p className="text-xl font-bold text-green-600">{stats.active}</p>
                <p className="text-xs text-gray-400">Live</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Scheduled</p>
                <p className="text-xl font-bold text-yellow-600">{stats.scheduled}</p>
                <p className="text-xs text-gray-400">Upcoming</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Expired</p>
                <p className="text-xl font-bold text-gray-600">{stats.expired}</p>
                <p className="text-xs text-gray-400">Past</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Redemptions</p>
                <p className="text-xl font-bold text-purple-600">{stats.totalRedemptions.toLocaleString()}</p>
                <p className="text-xs text-gray-400">Total Uses</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Avg Discount</p>
                <p className="text-xl font-bold text-blue-600">{stats.averageDiscount}%</p>
                <p className="text-xs text-gray-400">Off</p>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by code, name, or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Types</option>
                  <option value="percentage">Percentage</option>
                  <option value="fixed">Fixed Amount</option>
                  <option value="bogo">BOGO</option>
                  <option value="free_shipping">Free Shipping</option>
                </select>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="expired">Expired</option>
                  <option value="paused">Paused</option>
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="date">Newest First</option>
                  <option value="usage">Most Used</option>
                  <option value="discount">Highest Discount</option>
                  <option value="code">Code A-Z</option>
                </select>
              </div>
            </div>

            {/* Promotions Table */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-slate-900/50">
                    <tr className="border-b border-gray-200 dark:border-slate-700">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Code</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Discount</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Type</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Usage</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Valid Period</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                    {paginatedPromotions.map((promo) => {
                      const typeBadge = getTypeBadge(promo.type)
                      const statusBadge = getStatusBadge(promo.status)
                      const usagePercent = (promo.usedCount / promo.usageLimit) * 100
                      const isExpiringSoon = new Date(promo.endDate) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
                      
                      return (
                        <tr key={promo.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <code className="px-2 py-1 bg-gray-100 dark:bg-slate-700 rounded text-sm font-mono font-semibold text-gray-900 dark:text-white">
                                {promo.code}
                              </code>
                              <button
                                onClick={() => handleCopyCode(promo.code)}
                                className="p-1 hover:bg-gray-200 dark:hover:bg-slate-600 rounded transition-colors"
                                title="Copy code"
                              >
                                <Copy className="w-3.5 h-3.5 text-gray-500" />
                              </button>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{promo.name}</p>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-col">
                              <span className="text-lg font-bold text-pink-600 dark:text-pink-400">
                                {getDiscountDisplay(promo)}
                              </span>
                             {Number(promo.minPurchase) > 0 && (
  <span className="text-xs text-gray-500">
    Min. ${Number(promo.minPurchase)}
  </span>
)}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${typeBadge.bg} ${typeBadge.text}`}>
                              {typeBadge.icon}
                              {typeBadge.label}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-600 dark:text-gray-400">{promo.usedCount} / {promo.usageLimit}</span>
                                <span className="text-gray-500">{usagePercent.toFixed(0)}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-pink-500 to-orange-500 rounded-full transition-all"
                                  style={{ width: `${usagePercent}%` }}
                                />
                              </div>
                              <p className="text-xs text-gray-500">Per user: {promo.perUserLimit}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="text-sm text-gray-700 dark:text-gray-300">
                                {new Date(promo.startDate).toLocaleDateString()} - {new Date(promo.endDate).toLocaleDateString()}
                              </p>
                              {isExpiringSoon && promo.status === 'active' && (
                                <p className="text-xs text-orange-600 mt-1">Expiring soon!</p>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <select
                              value={promo.status}
                              onChange={(e) => handleStatusChange(promo.id, e.target.value)}
                              className={`px-2 py-1 rounded-full text-xs font-medium border-0 focus:ring-2 focus:ring-blue-600 ${statusBadge.bg} ${statusBadge.text}`}
                            >
                              <option value="active">Active</option>
                              <option value="scheduled">Scheduled</option>
                              <option value="paused">Paused</option>
                              <option value="expired">Expired</option>
                            </select>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => {
                                  setSelectedPromo(promo)
                                  setShowCouponModal(true)
                                }}
                                className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                              >
                                <Edit className="w-4 h-4 text-blue-500" />
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedPromo(promo)
                                  setShowDeleteModal(true)
                                }}
                                className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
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
              {filteredPromotions.length === 0 && (
                <div className="text-center py-12">
                  <Gift className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No promotions found</h3>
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
                            ? 'bg-gradient-to-r from-pink-600 to-orange-600 text-white'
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

            {/* Copy Success Toast */}
            {copySuccess && (
              <div className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg animate-fade-in">
                Code copied to clipboard!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedPromo && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Delete Promotion</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Are you sure you want to delete promotion "<strong className="text-gray-900 dark:text-white">{selectedPromo.code}</strong>"?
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
                onClick={handleDeletePromotion}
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

// Missing import
import { Truck } from 'lucide-react'
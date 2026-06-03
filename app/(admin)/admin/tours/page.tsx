'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
import { 
  Package, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Copy,
  Star,
  MapPin,
  Clock,
  Users,
  DollarSign,
  Calendar,
  CheckCircle,
  XCircle,
  AlertCircle,
  RefreshCw,
  Download,
  Upload,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Image as ImageIcon,
  Tag,
  Globe,
  Award,
  Shield
} from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

// Mock tours data
const initialTours = [
  {
    id: 1,
    title: 'Bali Paradise Adventure',
    destination: 'Bali, Indonesia',
    price: 1299,
    duration: 7,
    rating: 4.9,
    reviews: 245,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1537225228614-b19960db-be5e-49c5-a14e-5c7fefaaab75?w=100&h=100&fit=crop',
    category: 'Beach',
    bookings: 189,
    revenue: 245511,
    createdAt: '2024-01-15',
  },
  {
    id: 2,
    title: 'Tokyo Explorer',
    destination: 'Tokyo, Japan',
    price: 1599,
    duration: 7,
    rating: 4.8,
    reviews: 312,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=100&h=100&fit=crop',
    category: 'City',
    bookings: 156,
    revenue: 249444,
    createdAt: '2024-01-10',
  },
  {
    id: 3,
    title: 'European Grand Tour',
    destination: 'France, Italy, Spain',
    price: 3499,
    duration: 14,
    rating: 4.7,
    reviews: 189,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=100&h=100&fit=crop',
    category: 'Cultural',
    bookings: 98,
    revenue: 342902,
    createdAt: '2024-01-08',
  },
  {
    id: 4,
    title: 'Swiss Alps Adventure',
    destination: 'Switzerland',
    price: 1899,
    duration: 6,
    rating: 4.9,
    reviews: 156,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&h=100&fit=crop',
    category: 'Adventure',
    bookings: 112,
    revenue: 212688,
    createdAt: '2024-01-05',
  },
  {
    id: 5,
    title: 'Machu Picchu Explorer',
    destination: 'Peru',
    price: 1799,
    duration: 9,
    rating: 4.6,
    reviews: 389,
    status: 'draft',
    image: 'https://images.unsplash.com/photo-1493882957181-dff150f63fe8?w=100&h=100&fit=crop',
    category: 'Adventure',
    bookings: 45,
    revenue: 80955,
    createdAt: '2024-01-03',
  },
]

export default function AdminToursPage() {
  const [mounted, setMounted] = useState(false)
  const [tours, setTours] = useState(initialTours)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedTour, setSelectedTour] = useState<number | null>(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [tourToDelete, setTourToDelete] = useState<number | null>(null)
  const itemsPerPage = 10

  useEffect(() => {
    setMounted(true)
  }, [])

  // Categories for filter
  const categories = ['all', 'Beach', 'City', 'Cultural', 'Adventure', 'Mountain', 'Safari']
  const statuses = ['all', 'active', 'draft', 'archived']

  // Filter tours
  const filteredTours = tours.filter(tour => {
    const matchesSearch = tour.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tour.destination.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || tour.status === selectedStatus
    const matchesCategory = selectedCategory === 'all' || tour.category === selectedCategory
    return matchesSearch && matchesStatus && matchesCategory
  })

  // Pagination
  const totalPages = Math.ceil(filteredTours.length / itemsPerPage)
  const paginatedTours = filteredTours.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleDeleteTour = () => {
    if (tourToDelete) {
      setTours(tours.filter(tour => tour.id !== tourToDelete))
      setShowDeleteModal(false)
      setTourToDelete(null)
    }
  }

  const handleStatusChange = (id: number, newStatus: string) => {
    setTours(tours.map(tour => 
      tour.id === id ? { ...tour, status: newStatus as 'active' | 'draft' | 'archived' } : tour
    ))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', dot: 'bg-green-500' }
      case 'draft':
        return { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', dot: 'bg-yellow-500' }
      case 'archived':
        return { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400', dot: 'bg-gray-500' }
      default:
        return { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400', dot: 'bg-gray-500' }
    }
  }

  const totalStats = {
    total: tours.length,
    active: tours.filter(t => t.status === 'active').length,
    totalRevenue: tours.reduce((sum, t) => sum + t.revenue, 0),
    totalBookings: tours.reduce((sum, t) => sum + t.bookings, 0),
  }

  if (!mounted) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-slate-950">
        <div className="w-64 bg-slate-950 animate-pulse"></div>
        <div className="flex-1 p-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-1/4"></div>
            <div className="h-64 bg-gray-200 dark:bg-slate-700 rounded"></div>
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
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  Tour Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Manage your tour packages, pricing, and availability
                </p>
              </div>
              <Link href="/admin/tours/new" className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all">
                <Plus className="w-4 h-4" />
                Add New Tour
              </Link>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Total Tours</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalStats.total}</p>
                  </div>
                  <Package className="w-8 h-8 text-blue-500 opacity-75" />
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Active Tours</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalStats.active}</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-500 opacity-75" />
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Total Revenue</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">${(totalStats.totalRevenue / 1000).toFixed(0)}k</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-emerald-500 opacity-75" />
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Total Bookings</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalStats.totalBookings}</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-purple-500 opacity-75" />
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search tours by title or destination..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                {/* Status Filter */}
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {statuses.map(status => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>

                {/* Category Filter */}
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === 'all' ? 'All Categories' : cat}
                    </option>
                  ))}
                </select>

                {/* Export Button */}
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>

            {/* Tours Table */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-slate-900/50">
                    <tr className="border-b border-gray-200 dark:border-slate-700">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Tour</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Destination</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Price</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Duration</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Rating</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Bookings</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                    {paginatedTours.map((tour) => {
                      const statusStyle = getStatusColor(tour.status)
                      return (
                        <tr key={tour.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center overflow-hidden flex-shrink-0">
                                {tour.image ? (
                                  <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" />
                                ) : (
                                  <Package className="w-5 h-5 text-white" />
                                )}
                              </div>
                              <span className="font-medium text-gray-900 dark:text-white">{tour.title}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{tour.destination}</td>
                          <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">${tour.price}</td>
                          <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{tour.duration} days</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-gray-900 dark:text-white">{tour.rating}</span>
                              <span className="text-gray-500 text-xs">({tour.reviews})</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{tour.bookings}</td>
                          <td className="px-6 py-4">
                            <select
                              value={tour.status}
                              onChange={(e) => handleStatusChange(tour.id, e.target.value)}
                              className={`px-3 py-1 rounded-full text-xs font-medium border-0 focus:ring-2 focus:ring-blue-600 ${statusStyle.bg} ${statusStyle.text}`}
                            >
                              <option value="active">Active</option>
                              <option value="draft">Draft</option>
                              <option value="archived">Archived</option>
                            </select>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <Link href={`/admin/tours/${tour.id}`} className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                                <Eye className="w-4 h-4 text-gray-500" />
                              </Link>
                              <Link href={`/admin/tours/${tour.id}/edit`} className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                                <Edit className="w-4 h-4 text-blue-500" />
                              </Link>
                              <button
                                onClick={() => {
                                  setTourToDelete(tour.id)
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
              {filteredTours.length === 0 && (
                <div className="text-center py-12">
                  <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No tours found</h3>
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

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Delete Tour</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Are you sure you want to delete this tour? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteTour}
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
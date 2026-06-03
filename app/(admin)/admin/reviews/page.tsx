'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
import {
  Star,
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
  User,
  Calendar,
  ThumbsUp,
  ThumbsDown,
  Flag,
  MessageCircle,
  MoreVertical,
  Reply,
  Mail,
  Check,
  TrendingUp,
  TrendingDown,
  Award,
  Shield,
  Ban,
  Flag as FlagIcon
} from 'lucide-react'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface Review {
  id: number
  tourId: number
  tourName: string
  tourImage: string
  userId: number
  userName: string
  userAvatar: string
  rating: number
  title: string
  comment: string
  date: string
  verified: boolean
  helpful: number
  status: 'approved' | 'pending' | 'reported' | 'spam'
  response?: {
    text: string
    date: string
    adminName: string
  }
  images?: string[]
}

export default function AdminReviewsPage() {
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedRating, setSelectedRating] = useState('all')
  const [selectedTour, setSelectedTour] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const [currentPage, setCurrentPage] = useState(1)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showReportModal, setShowReportModal] = useState(false)
  const [showReplyModal, setShowReplyModal] = useState(false)
  const [selectedReview, setSelectedReview] = useState<Review | null>(null)
  const [replyText, setReplyText] = useState('')
  const [reportReason, setReportReason] = useState('')
  const itemsPerPage = 10

  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 1,
      tourId: 1,
      tourName: 'Bali Paradise Adventure',
      tourImage: 'https://images.unsplash.com/photo-1537225228614-b19960db-be5e-49c5-a14e-5c7fefaaab75?w=100&h=100&fit=crop',
      userId: 1,
      userName: 'Sarah Johnson',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      rating: 5,
      title: 'Absolutely amazing experience!',
      comment: 'This was the best vacation of my life. The tour guides were knowledgeable, the accommodations were luxurious, and every detail was perfectly planned. Highly recommend this tour to anyone looking for a tropical paradise experience.',
      date: '2024-05-15',
      verified: true,
      helpful: 45,
      status: 'approved',
      images: ['https://images.unsplash.com/photo-1537225228614-b19960db-be5e-49c5-a14e-5c7fefaaab75?w=200&h=200&fit=crop'],
      response: {
        text: 'Thank you so much for your wonderful review, Sarah! We are thrilled you enjoyed your Bali adventure. We look forward to planning your next trip!',
        date: '2024-05-16',
        adminName: 'Admin Team'
      }
    },
    {
      id: 2,
      tourId: 2,
      tourName: 'Tokyo Explorer',
      tourImage: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=100&h=100&fit=crop',
      userId: 2,
      userName: 'Michael Chen',
      userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      rating: 4,
      title: 'Great tour of Tokyo!',
      comment: 'The Tokyo Explorer tour was fantastic. We saw all the major attractions and the guide was very knowledgeable. Would have liked more time in Akihabara, but overall a great experience.',
      date: '2024-05-14',
      verified: true,
      helpful: 32,
      status: 'approved',
      response: {
        text: 'Thank you for your feedback, Michael! We appreciate your suggestion and will consider extending the Akihabara visit.',
        date: '2024-05-15',
        adminName: 'Admin Team'
      }
    },
    {
      id: 3,
      tourId: 3,
      tourName: 'Paris Luxury Tour',
      tourImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=100&h=100&fit=crop',
      userId: 3,
      userName: 'Emma Wilson',
      userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      rating: 5,
      title: 'A dream come true!',
      comment: 'Paris exceeded all expectations. The Eiffel Tower at sunset was breathtaking, and the food was incredible. The hotel was perfectly located and the tour guide went above and beyond.',
      date: '2024-05-13',
      verified: true,
      helpful: 67,
      status: 'approved',
      images: ['https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=200&h=200&fit=crop']
    },
    {
      id: 4,
      tourId: 2,
      tourName: 'Tokyo Explorer',
      tourImage: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=100&h=100&fit=crop',
      userId: 4,
      userName: 'James Brown',
      userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 3,
      title: 'Good but could be better',
      comment: 'The tour was well organized but some activities felt rushed. The hotel was nice but a bit far from the city center. Still a good experience overall.',
      date: '2024-05-12',
      verified: true,
      helpful: 12,
      status: 'pending'
    },
    {
      id: 5,
      tourId: 1,
      tourName: 'Bali Paradise Adventure',
      tourImage: 'https://images.unsplash.com/photo-1537225228614-b19960db-be5e-49c5-a14e-5c7fefaaab75?w=100&h=100&fit=crop',
      userId: 5,
      userName: 'Lisa Anderson',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      rating: 5,
      title: 'Paradise found!',
      comment: 'Bali is truly paradise. The tour was perfectly paced and we got to experience the best of the island. The spa treatments were heavenly.',
      date: '2024-05-11',
      verified: false,
      helpful: 28,
      status: 'approved'
    },
    {
      id: 6,
      tourId: 3,
      tourName: 'Paris Luxury Tour',
      tourImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=100&h=100&fit=crop',
      userId: 6,
      userName: 'David Kim',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 2,
      title: 'Disappointing experience',
      comment: 'Had high hopes but the tour didnt meet expectations. The guide was unprofessional and some promised activities were not included.',
      date: '2024-05-10',
      verified: true,
      helpful: 8,
      status: 'reported'
    },
  ])

  useEffect(() => {
    setMounted(true)
  }, [])

  // Calculate statistics
  const stats = {
    total: reviews.length,
    approved: reviews.filter(r => r.status === 'approved').length,
    pending: reviews.filter(r => r.status === 'pending').length,
    reported: reviews.filter(r => r.status === 'reported').length,
    spam: reviews.filter(r => r.status === 'spam').length,
    averageRating: (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1),
    verified: reviews.filter(r => r.verified).length,
    totalHelpful: reviews.reduce((sum, r) => sum + r.helpful, 0),
    responded: reviews.filter(r => r.response).length,
  }

  // Get unique tours for filter
  const tours = [...new Map(reviews.map(r => [r.tourId, { id: r.tourId, name: r.tourName }])).values()]

  // Filter reviews
  const filteredReviews = reviews.filter(review => {
    const matchesSearch = review.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.tourName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.comment.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || review.status === selectedStatus
    const matchesRating = selectedRating === 'all' || review.rating === parseInt(selectedRating)
    const matchesTour = selectedTour === 'all' || review.tourId === parseInt(selectedTour)
    return matchesSearch && matchesStatus && matchesRating && matchesTour
  })

  // Sort reviews
  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      case 'rating':
        return b.rating - a.rating
      case 'helpful':
        return b.helpful - a.helpful
      case 'tour':
        return a.tourName.localeCompare(b.tourName)
      default:
        return new Date(b.date).getTime() - new Date(a.date).getTime()
    }
  })

  // Pagination
  const totalPages = Math.ceil(sortedReviews.length / itemsPerPage)
  const paginatedReviews = sortedReviews.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleStatusChange = (id: number, newStatus: string) => {
    setReviews(reviews.map(review =>
      review.id === id ? { ...review, status: newStatus as any } : review
    ))
  }

  const handleVerificationToggle = (id: number) => {
    setReviews(reviews.map(review =>
      review.id === id ? { ...review, verified: !review.verified } : review
    ))
  }

  const handleDeleteReview = () => {
    if (selectedReview) {
      setReviews(reviews.filter(r => r.id !== selectedReview.id))
      setShowDeleteModal(false)
      setSelectedReview(null)
    }
  }

  const handleSubmitReply = () => {
    if (selectedReview && replyText) {
      setReviews(reviews.map(review =>
        review.id === selectedReview.id
          ? {
              ...review,
              response: {
                text: replyText,
                date: new Date().toISOString().split('T')[0],
                adminName: 'Admin'
              }
            }
          : review
      ))
      setShowReplyModal(false)
      setSelectedReview(null)
      setReplyText('')
    }
  }

  const handleReportReview = () => {
    if (selectedReview && reportReason) {
      setReviews(reviews.map(review =>
        review.id === selectedReview.id
          ? { ...review, status: 'reported' as const }
          : review
      ))
      setShowReportModal(false)
      setSelectedReview(null)
      setReportReason('')
    }
  }

  const handleExport = () => {
    console.log('Exporting review data...')
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
          />
        ))}
      </div>
    )
  }

  const getStatusBadge = (status: string) => {
    const statuses = {
      approved: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', icon: <CheckCircle className="w-3 h-3" /> },
      pending: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', icon: <Clock className="w-3 h-3" /> },
      reported: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', icon: <FlagIcon className="w-3 h-3" /> },
      spam: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400', icon: <Ban className="w-3 h-3" /> },
    }
    return statuses[status as keyof typeof statuses] || statuses.pending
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
                  <Star className="w-8 h-8 text-yellow-500" />
                  Reviews Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Manage customer reviews and feedback across all tours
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
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Total</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
                <p className="text-xs text-gray-400">Reviews</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Avg Rating</p>
                <p className="text-xl font-bold text-yellow-600">{stats.averageRating}</p>
                <div className="flex items-center gap-0.5 mt-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <Star className="w-3 h-3 fill-gray-300 text-gray-300" />
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Approved</p>
                <p className="text-xl font-bold text-green-600">{stats.approved}</p>
                <p className="text-xs text-gray-400">{((stats.approved / stats.total) * 100).toFixed(0)}%</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Pending</p>
                <p className="text-xl font-bold text-yellow-600">{stats.pending}</p>
                <p className="text-xs text-gray-400">Needs review</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Reported</p>
                <p className="text-xl font-bold text-red-600">{stats.reported}</p>
                <p className="text-xs text-gray-400">Flagged</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Verified</p>
                <p className="text-xl font-bold text-blue-600">{stats.verified}</p>
                <p className="text-xs text-gray-400">Booked tours</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Helpful</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.totalHelpful}</p>
                <p className="text-xs text-gray-400">Votes received</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Responded</p>
                <p className="text-xl font-bold text-purple-600">{stats.responded}</p>
                <p className="text-xs text-gray-400">{((stats.responded / stats.total) * 100).toFixed(0)}%</p>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by user, tour, or review content..."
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
                  <option value="approved">Approved</option>
                  <option value="pending">Pending</option>
                  <option value="reported">Reported</option>
                  <option value="spam">Spam</option>
                </select>
                <select
                  value={selectedRating}
                  onChange={(e) => setSelectedRating(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Ratings</option>
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
                <select
                  value={selectedTour}
                  onChange={(e) => setSelectedTour(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Tours</option>
                  {tours.map(tour => (
                    <option key={tour.id} value={tour.id}>{tour.name}</option>
                  ))}
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="date">Newest First</option>
                  <option value="rating">Highest Rated</option>
                  <option value="helpful">Most Helpful</option>
                  <option value="tour">By Tour</option>
                </select>
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
              {paginatedReviews.map((review) => {
                const statusBadge = getStatusBadge(review.status)
                return (
                  <div key={review.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                    <div className="p-6">
                      {/* Review Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-blue-600 to-teal-600">
                            <img src={review.userAvatar} alt={review.userName} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-semibold text-gray-900 dark:text-white">{review.userName}</p>
                              {review.verified && (
                                <CheckCircle className="w-4 h-4 text-blue-500"  />
                              )}
                            </div>
                            <div className="flex items-center gap-3 mt-1">
                              <div className="flex items-center gap-1">
                                {renderStars(review.rating)}
                              </div>
                              <span className="text-xs text-gray-500">{review.date}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusBadge.bg} ${statusBadge.text}`}>
                            {statusBadge.icon}
                            {review.status.charAt(0).toUpperCase() + review.status.slice(1)}
                          </span>
                          <button
                            onClick={() => {
                              setSelectedReview(review)
                              setShowDeleteModal(true)
                            }}
                            className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </div>

                      {/* Tour Info */}
                      <Link href={`/admin/tours/${review.tourId}`} className="flex items-center gap-2 mb-3 group">
                        <div className="w-8 h-8 rounded-lg overflow-hidden">
                          <img src={review.tourImage} alt={review.tourName} className="w-full h-full object-cover" />
                        </div>
                        <p className="text-sm text-blue-600 dark:text-blue-400 group-hover:underline">
                          {review.tourName}
                        </p>
                      </Link>

                      {/* Review Content */}
                      <div className="mb-4">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-2">{review.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{review.comment}</p>
                      </div>

                      {/* Review Images */}
                      {review.images && review.images.length > 0 && (
                        <div className="flex gap-2 mb-4">
                          {review.images.map((img, idx) => (
                            <div key={idx} className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 dark:border-slate-700">
                              <img src={img} alt={`Review ${idx + 1}`} className="w-full h-full object-cover" />
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Helpful Count */}
                      <div className="flex items-center gap-4 mb-4 text-sm">
                        <div className="flex items-center gap-1 text-gray-500">
                          <ThumbsUp className="w-4 h-4" />
                          <span>{review.helpful} found this helpful</span>
                        </div>
                      </div>

                      {/* Admin Response */}
                      {review.response && (
                        <div className="mt-4 p-4 bg-gray-50 dark:bg-slate-900/50 rounded-lg">
                          <div className="flex items-start gap-2">
                            <Shield className="w-4 h-4 text-blue-500 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">Admin Response</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{review.response.text}</p>
                              <p className="text-xs text-gray-500 mt-1">Responded on {review.response.date}</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
                        {review.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleStatusChange(review.id, 'approved')}
                              className="flex items-center gap-1 px-3 py-1.5 text-sm bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg hover:bg-green-200 transition-colors"
                            >
                              <Check className="w-4 h-4" />
                              Approve
                            </button>
                            <button
                              onClick={() => handleStatusChange(review.id, 'spam')}
                              className="flex items-center gap-1 px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                              <Ban className="w-4 h-4" />
                              Mark as Spam
                            </button>
                          </>
                        )}
                        {review.status === 'reported' && (
                          <button
                            onClick={() => handleStatusChange(review.id, 'approved')}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg hover:bg-green-200 transition-colors"
                          >
                            <Check className="w-4 h-4" />
                            Dismiss Report
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setSelectedReview(review)
                            setShowReplyModal(true)
                          }}
                          className="flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 transition-colors"
                        >
                          <Reply className="w-4 h-4" />
                          {review.response ? 'Edit Reply' : 'Reply'}
                        </button>
                        <button
                          onClick={() => handleVerificationToggle(review.id)}
                          className="flex items-center gap-1 px-3 py-1.5 text-sm bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-lg hover:bg-purple-200 transition-colors"
                        >
                          <Shield className="w-4 h-4" />
                          {review.verified ? 'Unverify' : 'Verify'} Booking
                        </button>
                        <button
                          onClick={() => {
                            setSelectedReview(review)
                            setShowReportModal(true)
                          }}
                          className="flex items-center gap-1 px-3 py-1.5 text-sm bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-lg hover:bg-red-200 transition-colors"
                        >
                          <Flag className="w-4 h-4" />
                          Report
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Empty State */}
            {filteredReviews.length === 0 && (
              <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-xl">
                <Star className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No reviews found</h3>
                <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filters</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2">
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

      {/* Reply Modal */}
      {showReplyModal && selectedReview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-lg w-full">
            <div className="p-6 border-b border-gray-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {selectedReview.response ? 'Edit Reply' : 'Reply to Review'}
                </h2>
                <button onClick={() => setShowReplyModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Review from</p>
                <p className="font-semibold text-gray-900 dark:text-white">{selectedReview.userName}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">"{selectedReview.comment.substring(0, 100)}..."</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Your Response
                </label>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Write your response to this review..."
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 dark:border-slate-700 flex gap-3">
              <button
                onClick={() => setShowReplyModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitReply}
                disabled={!replyText.trim()}
                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {selectedReview.response ? 'Update Reply' : 'Post Reply'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {showReportModal && selectedReview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Report Review</h2>
                <button onClick={() => setShowReportModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Reviewer</p>
                <p className="font-semibold text-gray-900 dark:text-white">{selectedReview.userName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Reason for Report
                </label>
                <textarea
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Explain why this review should be reported..."
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 dark:border-slate-700 flex gap-3">
              <button
                onClick={() => setShowReportModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleReportReview}
                disabled={!reportReason.trim()}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Report Review
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedReview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Delete Review</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Are you sure you want to delete this review?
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
                onClick={handleDeleteReview}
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
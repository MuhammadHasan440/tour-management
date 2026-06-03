'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
import {
  FileText,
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
  User,
  Tag,
  Globe,
  Image as ImageIcon,
  Video,
  Link as LinkIcon,
  Bold,
  Italic,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Save,
  Send,
  Archive,
  Copy,
  Star,
  TrendingUp,
  Eye as EyeIcon,
  Heart,
  MessageCircle,
  Share2,
  MoreVertical,
  BookOpen,
  FolderOpen,
  Settings,
  Upload,
  Trash,
  PlusCircle
} from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  featuredImage: string
  gallery: string[]
  author: string
  authorAvatar: string
  category: string
  tags: string[]
  status: 'published' | 'draft' | 'scheduled' | 'archived'
  publishedAt: string
  updatedAt: string
  scheduledFor?: string
  views: number
  likes: number
  comments: number
  shares: number
  seoTitle?: string
  seoDescription?: string
  seoKeywords?: string
}

export default function AdminBlogPage() {
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const [currentPage, setCurrentPage] = useState(1)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)
  const itemsPerPage = 9

  const [posts, setPosts] = useState<BlogPost[]>([
    {
      id: 1,
      title: '10 Hidden Gems in Bali You Must Visit',
      slug: 'hidden-gems-bali',
      excerpt: 'Discover the lesser-known treasures of Bali beyond the tourist crowds. From secret waterfalls to authentic local experiences.',
      content: 'Full content here...',
      featuredImage: 'https://images.unsplash.com/photo-1537225228614-b19960db-be5e-49c5-a14e-5c7fefaaab75?w=400&h=250&fit=crop',
      gallery: [],
      author: 'Sarah Johnson',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop',
      category: 'Destinations',
      tags: ['Bali', 'Hidden Gems', 'Travel Tips'],
      status: 'published',
      publishedAt: '2024-05-15',
      updatedAt: '2024-05-15',
      views: 3420,
      likes: 245,
      comments: 18,
      shares: 56,
      seoTitle: 'Hidden Gems in Bali - Explore Secret Spots',
      seoDescription: 'Discover off-the-beaten-path locations in Bali'
    },
    {
      id: 2,
      title: 'Ultimate Guide to Tokyo: What to See and Do',
      slug: 'tokyo-travel-guide',
      excerpt: 'Your complete guide to experiencing the best of Tokyo, from ancient temples to futuristic attractions.',
      content: 'Full content here...',
      featuredImage: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=400&h=250&fit=crop',
      gallery: [],
      author: 'Michael Chen',
      authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop',
      category: 'City Guides',
      tags: ['Tokyo', 'Japan', 'City Guide'],
      status: 'published',
      publishedAt: '2024-05-10',
      updatedAt: '2024-05-10',
      views: 2850,
      likes: 189,
      comments: 12,
      shares: 43,
    },
    {
      id: 3,
      title: 'Sustainable Travel: How to Reduce Your Carbon Footprint',
      slug: 'sustainable-travel-tips',
      excerpt: 'Learn practical tips for eco-friendly travel without compromising on experiences.',
      content: 'Full content here...',
      featuredImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop',
      gallery: [],
      author: 'Emma Wilson',
      authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop',
      category: 'Travel Tips',
      tags: ['Sustainable', 'Eco Travel', 'Tips'],
      status: 'draft',
      publishedAt: '',
      updatedAt: '2024-05-12',
      views: 0,
      likes: 0,
      comments: 0,
      shares: 0,
    },
    {
      id: 4,
      title: 'Best Time to Visit Europe: Month by Month Guide',
      slug: 'best-time-visit-europe',
      excerpt: 'Planning a European trip? Here\'s when to visit each country for the best weather and experiences.',
      content: 'Full content here...',
      featuredImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=250&fit=crop',
      gallery: [],
      author: 'James Brown',
      authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop',
      category: 'Travel Planning',
      tags: ['Europe', 'Best Time', 'Planning'],
      status: 'published',
      publishedAt: '2024-05-05',
      updatedAt: '2024-05-05',
      views: 2150,
      likes: 156,
      comments: 9,
      shares: 34,
    },
    {
      id: 5,
      title: 'Street Food Adventures in Southeast Asia',
      slug: 'street-food-southeast-asia',
      excerpt: 'A culinary journey through the best street food destinations across Thailand, Vietnam, and Malaysia.',
      content: 'Full content here...',
      featuredImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop',
      gallery: [],
      author: 'Lisa Anderson',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop',
      category: 'Food & Drink',
      tags: ['Street Food', 'Southeast Asia', 'Food'],
      status: 'scheduled',
      publishedAt: '',
      updatedAt: '2024-05-14',
      scheduledFor: '2024-05-20',
      views: 0,
      likes: 0,
      comments: 0,
      shares: 0,
    },
    {
      id: 6,
      title: 'Packing Essentials for Adventure Travel',
      slug: 'packing-essentials-adventure',
      excerpt: 'Don\'t leave home without these must-have items for your next adventure trip.',
      content: 'Full content here...',
      featuredImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop',
      gallery: [],
      author: 'David Kim',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop',
      category: 'Travel Tips',
      tags: ['Packing', 'Adventure', 'Essentials'],
      status: 'archived',
      publishedAt: '2024-04-20',
      updatedAt: '2024-05-01',
      views: 980,
      likes: 67,
      comments: 5,
      shares: 12,
    },
  ])

  const categories = ['all', 'Destinations', 'City Guides', 'Travel Tips', 'Travel Planning', 'Food & Drink', 'Lifestyle']

  useEffect(() => {
    setMounted(true)
  }, [])

  const stats = {
    total: posts.length,
    published: posts.filter(p => p.status === 'published').length,
    draft: posts.filter(p => p.status === 'draft').length,
    scheduled: posts.filter(p => p.status === 'scheduled').length,
    totalViews: posts.reduce((sum, p) => sum + p.views, 0),
    totalLikes: posts.reduce((sum, p) => sum + p.likes, 0),
    avgEngagement: ((posts.reduce((sum, p) => sum + p.views + p.likes + p.comments + p.shares, 0) / posts.length) || 0).toFixed(0),
    categories: [...new Set(posts.map(p => p.category))].length,
  }

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    const matchesStatus = selectedStatus === 'all' || post.status === selectedStatus
    return matchesSearch && matchesCategory && matchesStatus
  })

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      case 'views':
        return b.views - a.views
      case 'likes':
        return b.likes - a.likes
      case 'title':
        return a.title.localeCompare(b.title)
      default:
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    }
  })

  const totalPages = Math.ceil(sortedPosts.length / itemsPerPage)
  const paginatedPosts = sortedPosts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleDeletePost = () => {
    if (selectedPost) {
      setPosts(posts.filter(p => p.id !== selectedPost.id))
      setShowDeleteModal(false)
      setSelectedPost(null)
    }
  }

  const handleStatusChange = (id: number, newStatus: string) => {
    setPosts(posts.map(post =>
      post.id === id
        ? { ...post, status: newStatus as any, publishedAt: newStatus === 'published' ? new Date().toISOString().split('T')[0] : post.publishedAt }
        : post
    ))
  }

  const getStatusBadge = (status: string) => {
    const statuses = {
      published: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', icon: <CheckCircle className="w-3 h-3" /> },
      draft: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', icon: <Clock className="w-3 h-3" /> },
      scheduled: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', icon: <Calendar className="w-3 h-3" /> },
      archived: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400', icon: <Archive className="w-3 h-3" /> },
    }
    return statuses[status as keyof typeof statuses] || statuses.draft
  }

  if (!mounted) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-slate-950">
        <div className="w-64 bg-slate-950 animate-pulse"></div>
        <div className="flex-1 p-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-1/4"></div>
            <div className="grid grid-cols-3 gap-6">
              {[1,2,3].map(i => (
                <div key={i} className="h-80 bg-gray-200 dark:bg-slate-700 rounded"></div>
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
                  <BookOpen className="w-8 h-8 text-blue-600" />
                  Blog Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Create, manage, and publish blog content
                </p>
              </div>
              <div className="flex gap-3">
                <div className="flex items-center gap-1 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                </div>
                <Link
                  href="/admin/blog/new"
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  <Plus className="w-4 h-4" />
                  New Post
                </Link>
              </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Total</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
                <p className="text-xs text-gray-400">Posts</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Published</p>
                <p className="text-xl font-bold text-green-600">{stats.published}</p>
                <p className="text-xs text-gray-400">Live</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Drafts</p>
                <p className="text-xl font-bold text-yellow-600">{stats.draft}</p>
                <p className="text-xs text-gray-400">In Progress</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Scheduled</p>
                <p className="text-xl font-bold text-blue-600">{stats.scheduled}</p>
                <p className="text-xs text-gray-400">Queue</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Views</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.totalViews.toLocaleString()}</p>
                <p className="text-xs text-gray-400">Total</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Engagement</p>
                <p className="text-xl font-bold text-purple-600">{stats.avgEngagement}</p>
                <p className="text-xs text-gray-400">Per Post Avg</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Categories</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.categories}</p>
                <p className="text-xs text-gray-400">Topics</p>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search posts by title, excerpt, or author..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
                  ))}
                </select>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Status</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="archived">Archived</option>
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="date">Latest First</option>
                  <option value="views">Most Views</option>
                  <option value="likes">Most Liked</option>
                  <option value="title">Title A-Z</option>
                </select>
              </div>
            </div>

            {/* Posts Grid/List */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedPosts.map((post) => {
                  const statusBadge = getStatusBadge(post.status)
                  return (
                    <div
                      key={post.id}
                      className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-all group"
                    >
                      {/* Featured Image */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={post.featuredImage}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                        <div className="absolute top-4 right-4">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusBadge.bg} ${statusBadge.text}`}>
                            {statusBadge.icon}
                            {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                          </span>
                        </div>
                        {post.status === 'scheduled' && post.scheduledFor && (
                          <div className="absolute bottom-4 left-4">
                            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              Scheduled: {post.scheduledFor}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">{post.category}</span>
                          <span className="text-xs text-gray-400">•</span>
                          <span className="text-xs text-gray-500">{post.updatedAt}</span>
                        </div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <img src={post.authorAvatar} alt={post.author} className="w-6 h-6 rounded-full" />
                            <span className="text-xs text-gray-600 dark:text-gray-400">{post.author}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <span className="flex items-center gap-1"><EyeIcon className="w-3 h-3" /> {post.views}</span>
                            <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {post.likes}</span>
                            <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" /> {post.comments}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 pt-3 border-t border-gray-200 dark:border-slate-700">
                          <Link
                            href={`/admin/blog/${post.id}/edit`}
                            className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                          >
                            <Edit className="w-3 h-3" />
                            Edit
                          </Link>
                          <button
                            onClick={() => {
                              setSelectedPost(post)
                              setShowDeleteModal(true)
                            }}
                            className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-slate-900/50">
                      <tr className="border-b border-gray-200 dark:border-slate-700">
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Title</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Author</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Category</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Views</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Date</th>
                        <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                      {paginatedPosts.map((post) => {
                        const statusBadge = getStatusBadge(post.status)
                        return (
                          <tr key={post.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                                  <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                  <p className="font-medium text-gray-900 dark:text-white max-w-md truncate">{post.title}</p>
                                  <p className="text-xs text-gray-500 max-w-md truncate">{post.excerpt}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <img src={post.authorAvatar} alt={post.author} className="w-6 h-6 rounded-full" />
                                <span className="text-sm text-gray-700 dark:text-gray-300">{post.author}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="text-sm text-gray-600 dark:text-gray-400">{post.category}</span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{post.views.toLocaleString()}</td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusBadge.bg} ${statusBadge.text}`}>
                                {statusBadge.icon}
                                {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">{post.updatedAt}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center justify-center gap-2">
                                <Link href={`/admin/blog/${post.id}/edit`} className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                                  <Edit className="w-4 h-4 text-blue-500" />
                                </Link>
                                <button
                                  onClick={() => {
                                    setSelectedPost(post)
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
              </div>
            )}

            {/* Empty State */}
            {filteredPosts.length === 0 && (
              <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-xl">
                <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No posts found</h3>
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

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedPost && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Delete Post</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Are you sure you want to delete "<strong className="text-gray-900 dark:text-white">{selectedPost.title}</strong>"?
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
                onClick={handleDeletePost}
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
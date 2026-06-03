'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
import {
  MessageCircle,
  Mail,
  Phone,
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
  Reply,
  Send,
  Star,
  Flag,
  MoreVertical,
  Archive,
  Inbox,
  MessageSquare,
  HelpCircle,
  ShoppingBag,
  CreditCard,
  Shield,
  Ban,
  Users,
  Globe,
  Clock as ClockIcon,
  Tag,
  Folder
} from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface Inquiry {
  id: number
  name: string
  email: string
  phone: string
  subject: string
  category: 'general' | 'booking' | 'support' | 'feedback' | 'partnership' | 'complaint'
  message: string
  date: string
  status: 'new' | 'read' | 'replied' | 'resolved' | 'spam'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  assignedTo?: string
  response?: {
    text: string
    date: string
    adminName: string
  }
  attachments?: string[]
  userId?: number
  bookingId?: string
  readAt?: string
}

export default function AdminInquiriesPage() {
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const [currentPage, setCurrentPage] = useState(1)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showReplyModal, setShowReplyModal] = useState(false)
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null)
  const [replyText, setReplyText] = useState('')
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list')
  const itemsPerPage = 10

  const [inquiries, setInquiries] = useState<Inquiry[]>([
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      phone: '+1 (555) 123-4567',
      subject: 'Booking Confirmation Issue',
      category: 'booking',
      message: 'I booked the Bali Paradise Adventure tour but haven\'t received my confirmation email. Could you please check? The booking reference is BK001.',
      date: '2024-05-20T09:30:00',
      status: 'new',
      priority: 'high',
      bookingId: 'BK001',
      userId: 1
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      phone: '+1 (555) 234-5678',
      subject: 'Tour Availability Inquiry',
      category: 'general',
      message: 'Do you have availability for the Tokyo Explorer tour in August? Looking for dates between August 10-20.',
      date: '2024-05-19T14:20:00',
      status: 'read',
      priority: 'medium',
      readAt: '2024-05-19T15:00:00'
    },
    {
      id: 3,
      name: 'Emma Wilson',
      email: 'emma.wilson@email.com',
      phone: '+1 (555) 345-6789',
      subject: 'Special Dietary Requirements',
      category: 'support',
      message: 'I have a severe nut allergy. Can you confirm if the meals provided on the Paris Luxury Tour are nut-free?',
      date: '2024-05-18T11:45:00',
      status: 'replied',
      priority: 'high',
      response: {
        text: 'Thank you for letting us know about your dietary requirements. We have noted this in your booking and will ensure all meals are nut-free. Our guide will also be informed.',
        date: '2024-05-18T16:30:00',
        adminName: 'Support Team'
      },
      bookingId: 'BK003',
      userId: 3
    },
    {
      id: 4,
      name: 'James Brown',
      email: 'james.brown@email.com',
      phone: '+1 (555) 456-7890',
      subject: 'Group Discount Request',
      category: 'general',
      message: 'We are a group of 12 people interested in the NYC Weekend Getaway. Is there a group discount available?',
      date: '2024-05-17T09:15:00',
      status: 'resolved',
      priority: 'medium',
      response: {
        text: 'Yes, we offer a 15% discount for groups of 10 or more. Please contact our sales team for custom group arrangements.',
        date: '2024-05-17T14:20:00',
        adminName: 'Sales Team'
      }
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      email: 'lisa.anderson@email.com',
      phone: '+1 (555) 567-8901',
      subject: 'Cancellation Policy',
      category: 'booking',
      message: 'I need to cancel my booking for the Swiss Alps Adventure due to an emergency. What is the cancellation process?',
      date: '2024-05-16T13:30:00',
      status: 'new',
      priority: 'urgent',
      bookingId: 'BK006',
      userId: 5
    },
    {
      id: 6,
      name: 'David Kim',
      email: 'david.kim@email.com',
      phone: '+1 (555) 678-9012',
      subject: 'Partnership Opportunity',
      category: 'partnership',
      message: 'We are a travel agency interested in becoming a partner. Could you share your partnership program details?',
      date: '2024-05-15T10:00:00',
      status: 'read',
      priority: 'medium',
      readAt: '2024-05-15T11:30:00'
    },
    {
      id: 7,
      name: 'Maria Garcia',
      email: 'maria.garcia@email.com',
      phone: '+1 (555) 789-0123',
      subject: 'Payment Not Processed',
      category: 'support',
      message: 'I tried to pay for my booking but the payment failed. My card has sufficient funds. Can you help?',
      date: '2024-05-14T15:45:00',
      status: 'replied',
      priority: 'high',
      response: {
        text: 'We apologize for the inconvenience. Please try using a different card or contact your bank. We have temporarily reserved your booking.',
        date: '2024-05-14T17:20:00',
        adminName: 'Support Team'
      },
      bookingId: 'BK007'
    },
  ])

  useEffect(() => {
    setMounted(true)
  }, [])

  // Calculate statistics
  const stats = {
    total: inquiries.length,
    new: inquiries.filter(i => i.status === 'new').length,
    read: inquiries.filter(i => i.status === 'read').length,
    replied: inquiries.filter(i => i.status === 'replied').length,
    resolved: inquiries.filter(i => i.status === 'resolved').length,
    urgent: inquiries.filter(i => i.priority === 'urgent').length,
    high: inquiries.filter(i => i.priority === 'high').length,
    avgResponseTime: '2.5 hours',
  }

  // Filter inquiries
  const filteredInquiries = inquiries.filter(inquiry => {
    const matchesSearch = inquiry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inquiry.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inquiry.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inquiry.message.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || inquiry.category === selectedCategory
    const matchesStatus = selectedStatus === 'all' || inquiry.status === selectedStatus
    const matchesPriority = selectedPriority === 'all' || inquiry.priority === selectedPriority
    return matchesSearch && matchesCategory && matchesStatus && matchesPriority
  })

  // Sort inquiries
  const sortedInquiries = [...filteredInquiries].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      case 'priority':
        const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 }
        return priorityOrder[b.priority] - priorityOrder[a.priority]
      case 'status':
        const statusOrder = { new: 4, read: 3, replied: 2, resolved: 1, spam: 0 }
        return statusOrder[b.status] - statusOrder[a.status]
      default:
        return new Date(b.date).getTime() - new Date(a.date).getTime()
    }
  })

  // Pagination
  const totalPages = Math.ceil(sortedInquiries.length / itemsPerPage)
  const paginatedInquiries = sortedInquiries.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleMarkAsRead = (id: number) => {
    setInquiries(inquiries.map(inquiry =>
      inquiry.id === id
        ? { ...inquiry, status: 'read' as const, readAt: new Date().toISOString() }
        : inquiry
    ))
  }

  const handleStatusChange = (id: number, newStatus: string) => {
    setInquiries(inquiries.map(inquiry =>
      inquiry.id === id ? { ...inquiry, status: newStatus as any } : inquiry
    ))
  }

  const handleDeleteInquiry = () => {
    if (selectedInquiry) {
      setInquiries(inquiries.filter(i => i.id !== selectedInquiry.id))
      setShowDeleteModal(false)
      setSelectedInquiry(null)
    }
  }

  const handleSubmitReply = () => {
    if (selectedInquiry && replyText) {
      setInquiries(inquiries.map(inquiry =>
        inquiry.id === selectedInquiry.id
          ? {
              ...inquiry,
              status: 'replied' as const,
              response: {
                text: replyText,
                date: new Date().toISOString(),
                adminName: 'Admin'
              }
            }
          : inquiry
      ))
      setShowReplyModal(false)
      setSelectedInquiry(null)
      setReplyText('')
    }
  }

  const handleResolve = (id: number) => {
    setInquiries(inquiries.map(inquiry =>
      inquiry.id === id ? { ...inquiry, status: 'resolved' as const } : inquiry
    ))
  }

  const handleExport = () => {
    console.log('Exporting inquiries...')
  }

  const getCategoryBadge = (category: string) => {
    const categories = {
      general: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', icon: <HelpCircle className="w-3 h-3" /> },
      booking: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', icon: <ShoppingBag className="w-3 h-3" /> },
      support: { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-400', icon: <MessageCircle className="w-3 h-3" /> },
      feedback: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', icon: <Star className="w-3 h-3" /> },
      partnership: { bg: 'bg-indigo-100 dark:bg-indigo-900/30', text: 'text-indigo-700 dark:text-indigo-400', icon: <Handshake className="w-3 h-3" /> },
      complaint: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', icon: <AlertCircle className="w-3 h-3" /> },
    }
    return categories[category as keyof typeof categories] || categories.general
  }

  const getStatusBadge = (status: string) => {
    const statuses = {
      new: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', icon: <AlertCircle className="w-3 h-3" /> },
      read: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', icon: <Clock className="w-3 h-3" /> },
      replied: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', icon: <Reply className="w-3 h-3" /> },
      resolved: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', icon: <CheckCircle className="w-3 h-3" /> },
      spam: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400', icon: <Ban className="w-3 h-3" /> },
    }
    return statuses[status as keyof typeof statuses] || statuses.new
  }

  const getPriorityBadge = (priority: string) => {
    const priorities = {
      low: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400', label: 'Low' },
      medium: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', label: 'Medium' },
      high: { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400', label: 'High' },
      urgent: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', label: 'Urgent' },
    }
    return priorities[priority as keyof typeof priorities] || priorities.medium
  }

  const getCategoryName = (category: string) => {
    const names = {
      general: 'General Inquiry',
      booking: 'Booking Related',
      support: 'Customer Support',
      feedback: 'Feedback',
      partnership: 'Partnership',
      complaint: 'Complaint',
    }
    return names[category as keyof typeof names] || category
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
                  <MessageCircle className="w-8 h-8 text-blue-600" />
                  Customer Inquiries
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Manage and respond to customer messages and support requests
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
                <p className="text-xs text-gray-400">Inquiries</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">New</p>
                <p className="text-xl font-bold text-red-600">{stats.new}</p>
                <p className="text-xs text-gray-400">Unread</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Replied</p>
                <p className="text-xl font-bold text-blue-600">{stats.replied}</p>
                <p className="text-xs text-gray-400">Responded</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Resolved</p>
                <p className="text-xl font-bold text-green-600">{stats.resolved}</p>
                <p className="text-xs text-gray-400">Closed</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Urgent</p>
                <p className="text-xl font-bold text-red-600">{stats.urgent}</p>
                <p className="text-xs text-gray-400">Priority</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">High</p>
                <p className="text-xl font-bold text-orange-600">{stats.high}</p>
                <p className="text-xs text-gray-400">Priority</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Response</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.avgResponseTime}</p>
                <p className="text-xs text-gray-400">Average</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Categories</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">6</p>
                <p className="text-xs text-gray-400">Types</p>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name, email, subject, or message..."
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
                  <option value="all">All Categories</option>
                  <option value="general">General Inquiry</option>
                  <option value="booking">Booking Related</option>
                  <option value="support">Customer Support</option>
                  <option value="feedback">Feedback</option>
                  <option value="partnership">Partnership</option>
                  <option value="complaint">Complaint</option>
                </select>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Status</option>
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                  <option value="resolved">Resolved</option>
                  <option value="spam">Spam</option>
                </select>
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Priorities</option>
                  <option value="urgent">Urgent</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="date">Newest First</option>
                  <option value="priority">Priority</option>
                  <option value="status">By Status</option>
                </select>
              </div>
            </div>

            {/* Inquiries List */}
            <div className="space-y-4">
              {paginatedInquiries.map((inquiry) => {
                const categoryBadge = getCategoryBadge(inquiry.category)
                const statusBadge = getStatusBadge(inquiry.status)
                const priorityBadge = getPriorityBadge(inquiry.priority)
                return (
                  <div
                    key={inquiry.id}
                    className={`bg-white dark:bg-slate-800 rounded-xl shadow-sm border overflow-hidden transition-all ${
                      inquiry.status === 'new'
                        ? 'border-l-4 border-l-red-500 border-gray-200 dark:border-slate-700'
                        : 'border-gray-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="p-6">
                      {/* Header */}
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                            {inquiry.name.charAt(0)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-semibold text-gray-900 dark:text-white">{inquiry.name}</h3>
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${priorityBadge.bg} ${priorityBadge.text}`}>
                                {priorityBadge.label}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <Mail className="w-3 h-3" />
                                {inquiry.email}
                              </span>
                              <span className="flex items-center gap-1">
                                <Phone className="w-3 h-3" />
                                {inquiry.phone}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${categoryBadge.bg} ${categoryBadge.text}`}>
                            {categoryBadge.icon}
                            {getCategoryName(inquiry.category)}
                          </span>
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusBadge.bg} ${statusBadge.text}`}>
                            {statusBadge.icon}
                            {inquiry.status.charAt(0).toUpperCase() + inquiry.status.slice(1)}
                          </span>
                          <button
                            onClick={() => {
                              setSelectedInquiry(inquiry)
                              setShowDeleteModal(true)
                            }}
                            className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </div>

                      {/* Subject & Message */}
                      <div className="mb-4">
                        <p className="font-medium text-gray-900 dark:text-white mb-2">{inquiry.subject}</p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                          {inquiry.message}
                        </p>
                      </div>

                      {/* Booking Reference if available */}
                      {inquiry.bookingId && (
                        <div className="mb-3 p-2 bg-gray-50 dark:bg-slate-900/50 rounded-lg inline-block">
                          <p className="text-xs text-gray-500">Booking Reference: <span className="font-mono">{inquiry.bookingId}</span></p>
                        </div>
                      )}

                      {/* Date */}
                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                        <Calendar className="w-3 h-3" />
                        {new Date(inquiry.date).toLocaleString()}
                        {inquiry.readAt && (
                          <span className="text-gray-400">• Read at {new Date(inquiry.readAt).toLocaleString()}</span>
                        )}
                      </div>

                      {/* Admin Response if exists */}
                      {inquiry.response && (
                        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                          <div className="flex items-start gap-2">
                            <Shield className="w-4 h-4 text-blue-500 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">Admin Response</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{inquiry.response.text}</p>
                              <p className="text-xs text-gray-500 mt-1">Replied on {new Date(inquiry.response.date).toLocaleString()}</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
                        {inquiry.status === 'new' && (
                          <button
                            onClick={() => handleMarkAsRead(inquiry.id)}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-lg hover:bg-yellow-200 transition-colors"
                          >
                            <ClockIcon className="w-4 h-4" />
                            Mark as Read
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setSelectedInquiry(inquiry)
                            setShowReplyModal(true)
                          }}
                          className="flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 transition-colors"
                        >
                          <Reply className="w-4 h-4" />
                          {inquiry.response ? 'Edit Reply' : 'Reply'}
                        </button>
                        {inquiry.status !== 'resolved' && (
                          <button
                            onClick={() => handleResolve(inquiry.id)}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg hover:bg-green-200 transition-colors"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Resolve
                          </button>
                        )}
                        <button
                          onClick={() => handleStatusChange(inquiry.id, 'spam')}
                          className="flex items-center gap-1 px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                          <Ban className="w-4 h-4" />
                          Mark as Spam
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Empty State */}
            {filteredInquiries.length === 0 && (
              <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-xl">
                <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No inquiries found</h3>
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
      {showReplyModal && selectedInquiry && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-lg w-full">
            <div className="p-6 border-b border-gray-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {selectedInquiry.response ? 'Edit Response' : 'Reply to Inquiry'}
                </h2>
                <button onClick={() => setShowReplyModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">From</p>
                <p className="font-semibold text-gray-900 dark:text-white">{selectedInquiry.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{selectedInquiry.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Subject</p>
                <p className="font-medium text-gray-900 dark:text-white">{selectedInquiry.subject}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">"{selectedInquiry.message.substring(0, 150)}..."</p>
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
                  placeholder="Write your response..."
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
                <Send className="w-4 h-4 inline mr-2" />
                {selectedInquiry.response ? 'Update Response' : 'Send Reply'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedInquiry && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Delete Inquiry</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Are you sure you want to delete this inquiry?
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
                onClick={handleDeleteInquiry}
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
import { Handshake } from 'lucide-react'
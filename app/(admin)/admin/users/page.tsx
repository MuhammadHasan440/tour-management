'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
import {
  Users,
  UserPlus,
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
  Mail,
  Phone,
  MapPin,
  Calendar,
  Star,
  Shield,
  Award,
  Activity,
  TrendingUp,
  UserCheck,
  UserX,
  UserCog,
  MoreVertical,
  Send,
  Ban,
  Unlock,
  Lock,
  Crown,
  BadgeCheck,
  Settings
} from 'lucide-react'
import { useState, useEffect } from 'react'
import Image from 'next/image'

interface User {
  id: number
  name: string
  email: string
  phone: string
  avatar: string
  role: 'user' | 'admin' | 'moderator' | 'tour_operator'
  status: 'active' | 'inactive' | 'suspended' | 'pending'
  joinDate: string
  lastActive: string
  bookingsCount: number
  totalSpent: number
  loyaltyPoints: number
  country: string
  city: string
  verified: boolean
  preferences: string[]
}

export default function AdminUsersPage() {
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedVerification, setSelectedVerification] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const [currentPage, setCurrentPage] = useState(1)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [showSuspendModal, setShowSuspendModal] = useState(false)
  const [suspendReason, setSuspendReason] = useState('')
  const [suspendDuration, setSuspendDuration] = useState('7')
  const itemsPerPage = 10

  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      phone: '+1 (555) 123-4567',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      role: 'user',
      status: 'active',
      joinDate: '2024-01-15',
      lastActive: '2024-05-20',
      bookingsCount: 5,
      totalSpent: 12500,
      loyaltyPoints: 2450,
      country: 'United States',
      city: 'New York',
      verified: true,
      preferences: ['Beach', 'Adventure', 'Luxury']
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      phone: '+1 (555) 234-5678',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      role: 'user',
      status: 'active',
      joinDate: '2024-02-10',
      lastActive: '2024-05-19',
      bookingsCount: 3,
      totalSpent: 8400,
      loyaltyPoints: 1680,
      country: 'Canada',
      city: 'Toronto',
      verified: true,
      preferences: ['City', 'Cultural', 'Food']
    },
    {
      id: 3,
      name: 'Emma Wilson',
      email: 'emma.wilson@email.com',
      phone: '+1 (555) 345-6789',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      role: 'admin',
      status: 'active',
      joinDate: '2023-11-01',
      lastActive: '2024-05-20',
      bookingsCount: 12,
      totalSpent: 28500,
      loyaltyPoints: 5600,
      country: 'United Kingdom',
      city: 'London',
      verified: true,
      preferences: ['Adventure', 'Mountain', 'Safari']
    },
    {
      id: 4,
      name: 'James Brown',
      email: 'james.brown@email.com',
      phone: '+1 (555) 456-7890',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      role: 'user',
      status: 'inactive',
      joinDate: '2024-03-05',
      lastActive: '2024-04-15',
      bookingsCount: 1,
      totalSpent: 1800,
      loyaltyPoints: 360,
      country: 'Australia',
      city: 'Sydney',
      verified: false,
      preferences: ['Beach', 'Relaxation']
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      email: 'lisa.anderson@email.com',
      phone: '+1 (555) 567-8901',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      role: 'moderator',
      status: 'active',
      joinDate: '2023-12-15',
      lastActive: '2024-05-18',
      bookingsCount: 8,
      totalSpent: 19200,
      loyaltyPoints: 3840,
      country: 'United States',
      city: 'Los Angeles',
      verified: true,
      preferences: ['Cultural', 'History', 'Art']
    },
    {
      id: 6,
      name: 'David Kim',
      email: 'david.kim@email.com',
      phone: '+1 (555) 678-9012',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      role: 'tour_operator',
      status: 'active',
      joinDate: '2024-01-20',
      lastActive: '2024-05-19',
      bookingsCount: 45,
      totalSpent: 0,
      loyaltyPoints: 0,
      country: 'South Korea',
      city: 'Seoul',
      verified: true,
      preferences: ['Adventure', 'Mountain']
    },
    {
      id: 7,
      name: 'Maria Garcia',
      email: 'maria.garcia@email.com',
      phone: '+1 (555) 789-0123',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop',
      role: 'user',
      status: 'suspended',
      joinDate: '2024-02-28',
      lastActive: '2024-04-10',
      bookingsCount: 2,
      totalSpent: 5200,
      loyaltyPoints: 1040,
      country: 'Spain',
      city: 'Madrid',
      verified: false,
      preferences: ['City', 'Nightlife']
    },
  ])

  useEffect(() => {
    setMounted(true)
  }, [])

  // Calculate summary stats
  const stats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    inactive: users.filter(u => u.status === 'inactive').length,
    suspended: users.filter(u => u.status === 'suspended').length,
    newThisMonth: users.filter(u => new Date(u.joinDate) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length,
    verified: users.filter(u => u.verified).length,
    totalSpent: users.reduce((sum, u) => sum + u.totalSpent, 0),
    totalBookings: users.reduce((sum, u) => sum + u.bookingsCount, 0),
    avgLoyaltyPoints: Math.round(users.reduce((sum, u) => sum + u.loyaltyPoints, 0) / users.length),
  }

  // Filter users
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.phone.includes(searchTerm)
    const matchesRole = selectedRole === 'all' || user.role === selectedRole
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus
    const matchesVerification = selectedVerification === 'all' || 
      (selectedVerification === 'verified' && user.verified) ||
      (selectedVerification === 'unverified' && !user.verified)
    return matchesSearch && matchesRole && matchesStatus && matchesVerification
  })

  // Sort users
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime()
      case 'name':
        return a.name.localeCompare(b.name)
      case 'spent':
        return b.totalSpent - a.totalSpent
      case 'bookings':
        return b.bookingsCount - a.bookingsCount
      case 'points':
        return b.loyaltyPoints - a.loyaltyPoints
      default:
        return 0
    }
  })

  // Pagination
  const totalPages = Math.ceil(sortedUsers.length / itemsPerPage)
  const paginatedUsers = sortedUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const getRoleBadge = (role: string) => {
    const roles = {
      admin: { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-400', icon: <Shield className="w-3 h-3" /> },
      moderator: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', icon: <UserCog className="w-3 h-3" /> },
      tour_operator: { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400', icon: <Briefcase className="w-3 h-3" /> },
      user: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', icon: <UserCheck className="w-3 h-3" /> },
    }
    return roles[role as keyof typeof roles] || roles.user
  }

  const getStatusBadge = (status: string) => {
    const statuses = {
      active: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', icon: <CheckCircle className="w-3 h-3" /> },
      inactive: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400', icon: <XCircle className="w-3 h-3" /> },
      suspended: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', icon: <Ban className="w-3 h-3" /> },
      pending: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', icon: <Clock className="w-3 h-3" /> },
    }
    return statuses[status as keyof typeof statuses] || statuses.active
  }

  const handleDeleteUser = () => {
    if (selectedUser) {
      setUsers(users.filter(u => u.id !== selectedUser.id))
      setShowDeleteModal(false)
      setSelectedUser(null)
    }
  }

  const handleSuspendUser = () => {
    if (selectedUser) {
      setUsers(users.map(u =>
        u.id === selectedUser.id
          ? { ...u, status: 'suspended' as const }
          : u
      ))
      setShowSuspendModal(false)
      setSelectedUser(null)
      setSuspendReason('')
      setSuspendDuration('7')
    }
  }

  const handleActivateUser = (id: number) => {
    setUsers(users.map(u =>
      u.id === id
        ? { ...u, status: 'active' as const }
        : u
    ))
  }

  const handleToggleVerification = (id: number) => {
    setUsers(users.map(u =>
      u.id === id
        ? { ...u, verified: !u.verified }
        : u
    ))
  }

  const handleExport = () => {
    console.log('Exporting user data...')
  }

  const getRoleName = (role: string) => {
    const names = {
      admin: 'Administrator',
      moderator: 'Moderator',
      tour_operator: 'Tour Operator',
      user: 'Traveler',
    }
    return names[role as keyof typeof names] || role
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
                  <Users className="w-8 h-8 text-blue-600" />
                  User Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Manage all registered users and their accounts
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
                  <UserPlus className="w-4 h-4" />
                  Add User
                </button>
              </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Total</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
                <p className="text-xs text-gray-400">Users</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Active</p>
                <p className="text-xl font-bold text-green-600">{stats.active}</p>
                <p className="text-xs text-gray-400">{((stats.active / stats.total) * 100).toFixed(0)}%</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">New (30d)</p>
                <p className="text-xl font-bold text-blue-600">{stats.newThisMonth}</p>
                <p className="text-xs text-gray-400">New signups</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Verified</p>
                <p className="text-xl font-bold text-emerald-600">{stats.verified}</p>
                <p className="text-xs text-gray-400">{((stats.verified / stats.total) * 100).toFixed(0)}%</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Bookings</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.totalBookings}</p>
                <p className="text-xs text-gray-400">Total</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Revenue</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">${(stats.totalSpent / 1000).toFixed(0)}k</p>
                <p className="text-xs text-gray-400">Total spent</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Loyalty</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.avgLoyaltyPoints}</p>
                <p className="text-xs text-gray-400">Avg points</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Suspended</p>
                <p className="text-xl font-bold text-red-600">{stats.suspended}</p>
                <p className="text-xs text-gray-400">Users</p>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name, email, or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Roles</option>
                  <option value="user">Travelers</option>
                  <option value="tour_operator">Tour Operators</option>
                  <option value="moderator">Moderators</option>
                  <option value="admin">Admins</option>
                </select>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                  <option value="pending">Pending</option>
                </select>
                <select
                  value={selectedVerification}
                  onChange={(e) => setSelectedVerification(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Users</option>
                  <option value="verified">Verified Only</option>
                  <option value="unverified">Unverified Only</option>
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="date">Newest First</option>
                  <option value="name">Name A-Z</option>
                  <option value="spent">Highest Spent</option>
                  <option value="bookings">Most Bookings</option>
                  <option value="points">Most Points</option>
                </select>
              </div>
            </div>

            {/* Users Table */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-slate-900/50">
                    <tr className="border-b border-gray-200 dark:border-slate-700">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">User</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Contact</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Location</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Role</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Bookings</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Spent</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                    {paginatedUsers.map((user) => {
                      const roleBadge = getRoleBadge(user.role)
                      const statusBadge = getStatusBadge(user.status)
                      return (
                        <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-blue-600 to-teal-600">
                                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                                <p className="text-xs text-gray-500">ID: #{user.id}</p>
                              </div>
                            </div>
                           </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
                              <p className="text-xs text-gray-500">{user.phone}</p>
                            </div>
                           </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="text-sm text-gray-700 dark:text-gray-300">{user.city}</p>
                              <p className="text-xs text-gray-500">{user.country}</p>
                            </div>
                           </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${roleBadge.bg} ${roleBadge.text}`}>
                              {roleBadge.icon}
                              {getRoleName(user.role)}
                            </span>
                           </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusBadge.bg} ${statusBadge.text}`}>
                                {statusBadge.icon}
                                {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                              </span>
                              {user.verified && (
                                <BadgeCheck className="w-4 h-4 text-blue-500"  />
                              )}
                            </div>
                           </td>
                          <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                            {user.bookingsCount}
                           </td>
                          <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                            ${user.totalSpent.toLocaleString()}
                           </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => {
                                  setSelectedUser(user)
                                  setShowDetailsModal(true)
                                }}
                                className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                title="View Details"
                              >
                                <Eye className="w-4 h-4 text-blue-500" />
                              </button>
                              {user.status === 'suspended' ? (
                                <button
                                  onClick={() => handleActivateUser(user.id)}
                                  className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                  title="Activate"
                                >
                                  <Unlock className="w-4 h-4 text-green-500" />
                                </button>
                              ) : user.status === 'active' && (
                                <button
                                  onClick={() => {
                                    setSelectedUser(user)
                                    setShowSuspendModal(true)
                                  }}
                                  className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                  title="Suspend"
                                >
                                  <Lock className="w-4 h-4 text-orange-500" />
                                </button>
                              )}
                              <button
                                onClick={() => handleToggleVerification(user.id)}
                                className={`p-1.5 rounded-lg transition-colors ${user.verified ? 'text-blue-500' : 'text-gray-400'}`}
                                title={user.verified ? 'Remove Verification' : 'Verify User'}
                              >
                                <BadgeCheck className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedUser(user)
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
              {filteredUsers.length === 0 && (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No users found</h3>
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

      {/* User Details Modal */}
      {showDetailsModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">User Details</h2>
                <button onClick={() => setShowDetailsModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full overflow-hidden bg-gradient-to-br from-blue-600 to-teal-600">
                  <img src={selectedUser.avatar} alt={selectedUser.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedUser.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getRoleBadge(selectedUser.role).bg} ${getRoleBadge(selectedUser.role).text}`}>
                      {getRoleBadge(selectedUser.role).icon}
                      {getRoleName(selectedUser.role)}
                    </span>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(selectedUser.status).bg} ${getStatusBadge(selectedUser.status).text}`}>
                      {getStatusBadge(selectedUser.status).icon}
                      {selectedUser.status.charAt(0).toUpperCase() + selectedUser.status.slice(1)}
                    </span>
                    {selectedUser.verified && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                        <BadgeCheck className="w-3 h-3" />
                        Verified
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedUser.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedUser.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedUser.city}, {selectedUser.country}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Member Since</p>
                  <p className="font-medium text-gray-900 dark:text-white">{new Date(selectedUser.joinDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Last Active</p>
                  <p className="font-medium text-gray-900 dark:text-white">{new Date(selectedUser.lastActive).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Loyalty Points</p>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedUser.loyaltyPoints}</p>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-slate-700 pt-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Travel Preferences</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedUser.preferences.map((pref, idx) => (
                    <span key={idx} className="px-2 py-1 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm">
                      {pref}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 dark:border-slate-700 flex gap-3">
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
                Send Message
              </button>
              <button className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all">
                View Bookings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Suspend User Modal */}
      {showSuspendModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Suspend User</h2>
                <button onClick={() => setShowSuspendModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">User</p>
                <p className="font-semibold text-gray-900 dark:text-white">{selectedUser.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Suspension Duration
                </label>
                <select
                  value={suspendDuration}
                  onChange={(e) => setSuspendDuration(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="3">3 days</option>
                  <option value="7">7 days</option>
                  <option value="14">14 days</option>
                  <option value="30">30 days</option>
                  <option value="permanent">Permanent</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Reason for Suspension
                </label>
                <textarea
                  value={suspendReason}
                  onChange={(e) => setSuspendReason(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Enter reason for suspension..."
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 dark:border-slate-700 flex gap-3">
              <button
                onClick={() => setShowSuspendModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSuspendUser}
                className="flex-1 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-all"
              >
                Suspend User
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Delete User</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Are you sure you want to delete <strong className="text-gray-900 dark:text-white">{selectedUser.name}</strong>'s account?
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
                onClick={handleDeleteUser}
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
import { Briefcase } from 'lucide-react'
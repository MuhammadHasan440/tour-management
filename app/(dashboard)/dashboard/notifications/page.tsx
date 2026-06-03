'use client'

import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { DashboardSidebar } from '@/components/layout/dashboard-sidebar'
import { Bell, CheckCircle, AlertCircle, Info, Trash2, Check, ChevronDown, Filter, X, MoreVertical, Calendar, Clock } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'

interface Notification {
  id: number
  type: 'success' | 'warning' | 'info' | 'error'
  title: string
  message: string
  timestamp: string
  read: boolean
  date: Date
}

export default function NotificationsPage() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'success',
      title: 'Booking Confirmed ✨',
      message: 'Your Bali Paradise tour booking (Ref: BL-2024-001) has been confirmed. Check your email for details.',
      timestamp: '2 hours ago',
      date: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: false,
    },
    {
      id: 2,
      type: 'info',
      title: 'Tour Reminder',
      message: 'Your European Grand Tour starts in 5 days. Complete your check-in now to ensure a smooth experience.',
      timestamp: '1 day ago',
      date: new Date(Date.now() - 24 * 60 * 60 * 1000),
      read: false,
    },
    {
      id: 3,
      type: 'warning',
      title: 'Limited Time Offer',
      message: '20% off on all European tours this week only! Use code: EURO20 at checkout.',
      timestamp: '2 days ago',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      read: true,
    },
    {
      id: 4,
      type: 'success',
      title: 'Loyalty Points Added 🎉',
      message: 'You earned 500 loyalty points from your recent tour. Redeem them on your next booking!',
      timestamp: '3 days ago',
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      read: true,
    },
    {
      id: 5,
      type: 'info',
      title: 'Payment Received',
      message: 'We received your payment of $1,299 for Bali Paradise tour. Your booking is now confirmed.',
      timestamp: '1 week ago',
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      read: true,
    },
    {
      id: 6,
      type: 'success',
      title: 'Tour Completed',
      message: 'Thank you for completing the Swiss Alps Adventure! Share your experience by leaving a review.',
      timestamp: '2 weeks ago',
      date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      read: true,
    },
    {
      id: 7,
      type: 'error',
      title: 'Payment Failed',
      message: 'Your payment for Tokyo Explorer tour failed. Please update your payment method.',
      timestamp: '3 weeks ago',
      date: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
      read: true,
    },
  ])

  const [filter, setFilter] = useState('all')
  const [showFilters, setShowFilters] = useState(false)
  const [selectedNotifications, setSelectedNotifications] = useState<number[]>([])

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleMarkAsRead = (id: number) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    )
  }

  const handleDelete = (id: number) => {
    setNotifications(notifications.filter((notif) => notif.id !== id))
  }

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((notif) => ({ ...notif, read: true })))
  }

  const handleDeleteSelected = () => {
    setNotifications(notifications.filter((notif) => !selectedNotifications.includes(notif.id)))
    setSelectedNotifications([])
  }

  const handleSelectAll = () => {
    if (selectedNotifications.length === filteredNotifications.length) {
      setSelectedNotifications([])
    } else {
      setSelectedNotifications(filteredNotifications.map(n => n.id))
    }
  }

  const getFilteredNotifications = () => {
    if (filter === 'unread') return notifications.filter(n => !n.read)
    if (filter === 'read') return notifications.filter(n => n.read)
    return notifications
  }

  const filteredNotifications = getFilteredNotifications()
  const unreadCount = notifications.filter((n) => !n.read).length

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />
      case 'info':
        return <Info className="w-5 h-5 text-blue-500" />
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />
      default:
        return <Bell className="w-5 h-5 text-gray-500" />
    }
  }

  const getBgColor = (type: string, read: boolean) => {
    if (read) return 'bg-white dark:bg-slate-800'
    switch (type) {
      case 'success':
        return 'bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20'
      case 'warning':
        return 'bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20'
      case 'info':
        return 'bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20'
      case 'error':
        return 'bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20'
      default:
        return 'bg-white dark:bg-slate-800'
    }
  }

  const getBorderColor = (type: string, read: boolean) => {
    if (read) return 'border-gray-200 dark:border-slate-700'
    switch (type) {
      case 'success': return 'border-green-200 dark:border-green-800'
      case 'warning': return 'border-yellow-200 dark:border-yellow-800'
      case 'info': return 'border-blue-200 dark:border-blue-800'
      case 'error': return 'border-red-200 dark:border-red-800'
      default: return 'border-gray-200 dark:border-slate-700'
    }
  }

  if (!mounted) return null

  return (
    <>
      <DashboardLayout>
        <div className="space-y-6 md:space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-teal-600 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-white" />
                </div>
                Notifications
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm md:text-base">
                You have <span className="font-semibold text-blue-600 dark:text-blue-400">{unreadCount}</span> unread notification{unreadCount !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                <span className="text-sm">Filter</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>
              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllAsRead}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white rounded-lg transition-all font-medium text-sm flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  <span className="hidden sm:inline">Mark All as Read</span>
                  <span className="sm:hidden">Mark All</span>
                </button>
              )}
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700 animate-fade-in">
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    filter === 'all'
                      ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white'
                      : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                  }`}
                >
                  All ({notifications.length})
                </button>
                <button
                  onClick={() => setFilter('unread')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    filter === 'unread'
                      ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white'
                      : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                  }`}
                >
                  Unread ({unreadCount})
                </button>
                <button
                  onClick={() => setFilter('read')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    filter === 'read'
                      ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white'
                      : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                  }`}
                >
                  Read ({notifications.length - unreadCount})
                </button>
              </div>
            </div>
          )}

          {/* Bulk Actions */}
          {selectedNotifications.length > 0 && (
            <div className="bg-gradient-to-r from-blue-50 to-teal-50 dark:from-blue-950/20 dark:to-teal-950/20 rounded-xl p-3 border border-blue-200 dark:border-blue-800 animate-fade-in">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSelectAll}
                    className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {selectedNotifications.length === filteredNotifications.length ? 'Deselect All' : 'Select All'}
                  </button>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {selectedNotifications.length} selected
                  </span>
                </div>
                <button
                  onClick={handleDeleteSelected}
                  className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition-colors flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Selected
                </button>
              </div>
            </div>
          )}

          {/* Notifications List */}
          <div className="space-y-3 md:space-y-4">
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`${getBgColor(notification.type, notification.read)} rounded-xl border ${getBorderColor(notification.type, notification.read)} transition-all duration-300 ${
                    !notification.read ? 'shadow-md' : ''
                  }`}
                >
                  <div className="p-4 md:p-5">
                    <div className="flex items-start gap-3 md:gap-4">
                      {/* Checkbox for bulk actions */}
                      <div className="flex-shrink-0">
                        <input
                          type="checkbox"
                          checked={selectedNotifications.includes(notification.id)}
                          onChange={() => {
                            if (selectedNotifications.includes(notification.id)) {
                              setSelectedNotifications(selectedNotifications.filter(id => id !== notification.id))
                            } else {
                              setSelectedNotifications([...selectedNotifications, notification.id])
                            }
                          }}
                          className="w-4 h-4 rounded border-gray-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500"
                        />
                      </div>

                      {/* Icon */}
                      <div className="flex-shrink-0 mt-0.5">
                        {getIcon(notification.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                          <div>
                            <h3 className={`text-gray-900 dark:text-white text-base md:text-lg ${
                              !notification.read ? 'font-bold' : 'font-semibold'
                            }`}>
                              {notification.title}
                              {!notification.read && (
                                <span className="ml-2 inline-block w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                              )}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 leading-relaxed">
                              {notification.message}
                            </p>
                          </div>
                          
                          {/* Actions - Mobile Dropdown */}
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500 dark:text-gray-500 flex items-center gap-1 whitespace-nowrap">
                              <Clock className="w-3 h-3" />
                              {notification.timestamp}
                            </span>
                            <div className="relative">
                              <button
                                onClick={() => {
                                  const menu = document.getElementById(`menu-${notification.id}`)
                                  menu?.classList.toggle('hidden')
                                }}
                                className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors md:hidden"
                              >
                                <MoreVertical className="w-4 h-4 text-gray-500" />
                              </button>
                              <div id={`menu-${notification.id}`} className="hidden absolute right-0 mt-2 w-32 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 z-10">
                                {!notification.read && (
                                  <button
                                    onClick={() => handleMarkAsRead(notification.id)}
                                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-slate-700 rounded-t-lg"
                                  >
                                    Mark as Read
                                  </button>
                                )}
                                <button
                                  onClick={() => handleDelete(notification.id)}
                                  className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-b-lg"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Footer - Desktop Actions */}
                        <div className="hidden md:flex items-center justify-between mt-3 pt-3 border-t border-gray-200 dark:border-slate-700">
                          <p className="text-xs text-gray-500 dark:text-gray-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {notification.timestamp}
                          </p>
                          <div className="flex gap-2">
                            {!notification.read && (
                              <button
                                onClick={() => handleMarkAsRead(notification.id)}
                                className="text-xs px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                              >
                                Mark as Read
                              </button>
                            )}
                            <button
                              onClick={() => handleDelete(notification.id)}
                              className="text-xs px-3 py-1.5 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-300 rounded-lg transition-colors flex items-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 md:py-16 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
                <Bell className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  No Notifications
                </h3>
                <p className="text-gray-600 dark:text-gray-400 max-w-sm mx-auto">
                  You're all caught up! Check back later for updates about your tours and special offers.
                </p>
                {filter !== 'all' && (
                  <button
                    onClick={() => setFilter('all')}
                    className="mt-4 px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all"
                  >
                    View All Notifications
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Archive Notice */}
          {notifications.length > 10 && (
            <div className="text-center text-sm text-gray-500 dark:text-gray-400">
              Older notifications are automatically archived after 30 days
            </div>
          )}
        </div>
      </DashboardLayout>
     

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </>
  )
}
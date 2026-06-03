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
  Trophy,
  LineChart,
  PieChart,
  ArrowUp,
  ArrowDown,
  Printer,
  Mail,
  Share2,
  Calendar as CalendarIcon,
  Target,
  Rocket,
  Shield,
  Smartphone,
  Laptop,
  Tablet,
  MapPin,
  Flag,
  Heart,
  ThumbsUp,
  MessageCircle
} from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AdminAnalyticsPage() {
  const [mounted, setMounted] = useState(false)
  const [dateRange, setDateRange] = useState('month')
  const [selectedMetric, setSelectedMetric] = useState('revenue')

  useEffect(() => {
    setMounted(true)
  }, [])

  // Key Metrics
  const metrics = [
    {
      title: 'Total Revenue',
      value: '$156,450',
      change: '+12.5%',
      trend: 'up',
      icon: <DollarSign className="w-6 h-6" />,
      color: 'from-emerald-600 to-teal-600',
      bgLight: 'bg-emerald-50 dark:bg-emerald-950/20',
    },
    {
      title: 'Total Bookings',
      value: '1,234',
      change: '+8.2%',
      trend: 'up',
      icon: <Package className="w-6 h-6" />,
      color: 'from-blue-600 to-cyan-600',
      bgLight: 'bg-blue-50 dark:bg-blue-950/20',
    },
    {
      title: 'Active Users',
      value: '5,432',
      change: '+15.3%',
      trend: 'up',
      icon: <Users className="w-6 h-6" />,
      color: 'from-purple-600 to-pink-600',
      bgLight: 'bg-purple-50 dark:bg-purple-950/20',
    },
    {
      title: 'Conversion Rate',
      value: '3.24%',
      change: '+0.5%',
      trend: 'up',
      icon: <Target className="w-6 h-6" />,
      color: 'from-orange-600 to-red-600',
      bgLight: 'bg-orange-50 dark:bg-orange-950/20',
    },
  ]

  // Customer Acquisition
  const acquisitionData = [
    { source: 'Organic Search', percentage: 45, count: 2445, trend: '+12%' },
    { source: 'Direct', percentage: 25, count: 1358, trend: '+5%' },
    { source: 'Social Media', percentage: 18, count: 978, trend: '+28%' },
    { source: 'Referral', percentage: 8, count: 435, trend: '-2%' },
    { source: 'Email', percentage: 4, count: 217, trend: '+15%' },
  ]

  // Monthly Performance Data
  const monthlyData = [
    { month: 'Jan', revenue: 12450, bookings: 98, users: 432 },
    { month: 'Feb', revenue: 13890, bookings: 112, users: 489 },
    { month: 'Mar', revenue: 15234, bookings: 125, users: 534 },
    { month: 'Apr', revenue: 16789, bookings: 138, users: 598 },
    { month: 'May', revenue: 18234, bookings: 152, users: 654 },
    { month: 'Jun', revenue: 19876, bookings: 168, users: 723 },
  ]

  // Popular Tours
  const popularTours = [
    { name: 'Bali Paradise Adventure', bookings: 245, revenue: 857500, rating: 4.9, growth: '+23%' },
    { name: 'Tokyo Explorer', bookings: 189, revenue: 529200, rating: 4.8, growth: '+18%' },
    { name: 'Paris Luxury Tour', bookings: 156, revenue: 655200, rating: 4.9, growth: '+31%' },
    { name: 'Swiss Alps Adventure', bookings: 112, revenue: 436800, rating: 4.8, growth: '+15%' },
    { name: 'NYC Weekend Getaway', bookings: 98, revenue: 176400, rating: 4.7, growth: '+9%' },
  ]

  // User Demographics
  const demographics = [
    { age: '18-24', percentage: 15, color: 'from-blue-500 to-cyan-500' },
    { age: '25-34', percentage: 35, color: 'from-emerald-500 to-teal-500' },
    { age: '35-44', percentage: 28, color: 'from-purple-500 to-pink-500' },
    { age: '45-54', percentage: 15, color: 'from-orange-500 to-red-500' },
    { age: '55+', percentage: 7, color: 'from-rose-500 to-pink-500' },
  ]

  // Device Statistics
  const devices = [
    { type: 'Desktop', percentage: 52, icon: <Laptop className="w-4 h-4" />, color: 'bg-blue-500' },
    { type: 'Mobile', percentage: 38, icon: <Smartphone className="w-4 h-4" />, color: 'bg-emerald-500' },
    { type: 'Tablet', percentage: 10, icon: <Tablet className="w-4 h-4" />, color: 'bg-purple-500' },
  ]

  // Top Destinations
  const topDestinations = [
    { name: 'Bali, Indonesia', bookings: 245, growth: '+23%', flag: '🇮🇩' },
    { name: 'Tokyo, Japan', bookings: 189, growth: '+18%', flag: '🇯🇵' },
    { name: 'Paris, France', bookings: 156, growth: '+31%', flag: '🇫🇷' },
    { name: 'Switzerland', bookings: 112, growth: '+15%', flag: '🇨🇭' },
    { name: 'New York, USA', bookings: 98, growth: '+9%', flag: '🇺🇸' },
  ]

  const handleExport = () => {
    console.log('Exporting analytics data...')
  }

  const handleRefresh = () => {
    console.log('Refreshing data...')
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
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  Analytics Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Track performance metrics and gain insights into your business
                </p>
              </div>
              <div className="flex gap-3">
                <div className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg">
                  <CalendarIcon className="w-4 h-4 text-gray-500" />
                  <select 
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    className="bg-transparent text-sm text-gray-700 dark:text-gray-300 focus:outline-none"
                  >
                    <option value="week">Last 7 days</option>
                    <option value="month">Last 30 days</option>
                    <option value="quarter">Last 90 days</option>
                    <option value="year">Last 12 months</option>
                  </select>
                </div>
                <button
                  onClick={handleRefresh}
                  className="p-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
                >
                  <RefreshCw className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
                >
                  <Download className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Export</span>
                </button>
              </div>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {metrics.map((metric, idx) => (
                <div key={idx} className={`${metric.bgLight} rounded-xl p-5 border border-gray-200 dark:border-slate-700 transition-all hover:shadow-md`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">{metric.title}</p>
                      <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-2">
                        {metric.value}
                      </p>
                      <div className={`flex items-center gap-1 mt-2 text-xs ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {metric.trend === 'up' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                        {metric.change}
                      </div>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center shadow-md`}>
                      {metric.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Revenue & Bookings Chart */}
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-200 dark:border-slate-700">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <Activity className="w-5 h-5 text-blue-600" />
                      Performance Overview
                    </h2>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedMetric('revenue')}
                        className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                          selectedMetric === 'revenue'
                            ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white'
                            : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        Revenue
                      </button>
                      <button
                        onClick={() => setSelectedMetric('bookings')}
                        className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                          selectedMetric === 'bookings'
                            ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white'
                            : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        Bookings
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-4 md:p-6">
                  <div className="h-80 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 rounded-xl flex items-center justify-center border border-gray-200 dark:border-slate-700">
                    <div className="text-center">
                      {selectedMetric === 'revenue' ? (
                        <>
                          <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-3" />
                          <p className="text-gray-500 dark:text-gray-400">Revenue trend chart will appear here</p>
                          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Monthly revenue: ${monthlyData.reduce((sum, m) => sum + m.revenue, 0).toLocaleString()}</p>
                        </>
                      ) : (
                        <>
                          <LineChart className="w-16 h-16 text-gray-400 mx-auto mb-3" />
                          <p className="text-gray-500 dark:text-gray-400">Booking trend chart will appear here</p>
                          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Total bookings: {monthlyData.reduce((sum, m) => sum + m.bookings, 0)}</p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Acquisition */}
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-200 dark:border-slate-700">
                  <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Customer Acquisition
                  </h2>
                </div>
                <div className="p-4 md:p-6">
                  <div className="space-y-4">
                    {acquisitionData.map((source, idx) => (
                      <div key={idx}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{source.source}</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{source.percentage}% ({source.count})</span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-600 to-teal-600 rounded-full transition-all"
                            style={{ width: `${source.percentage}%` }}
                          />
                        </div>
                        <p className={`text-xs mt-1 ${source.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                          {source.trend} vs last month
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Popular Tours & Top Destinations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Popular Tours */}
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-200 dark:border-slate-700">
                  <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-yellow-600" />
                    Most Popular Tours
                  </h2>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-slate-700">
                  {popularTours.map((tour, idx) => (
                    <div key={idx} className="p-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          #{idx + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 dark:text-white truncate">{tour.name}</p>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-xs text-gray-500">{tour.bookings} bookings</span>
                            <span className="text-xs text-gray-500">⭐ {tour.rating}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900 dark:text-white">${(tour.revenue / 1000).toFixed(0)}k</p>
                          <p className="text-xs text-green-600">{tour.growth}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Destinations */}
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-200 dark:border-slate-700">
                  <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Globe className="w-5 h-5 text-blue-600" />
                    Top Destinations
                  </h2>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-slate-700">
                  {topDestinations.map((dest, idx) => (
                    <div key={idx} className="p-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="text-2xl">{dest.flag}</div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 dark:text-white">{dest.name}</p>
                          <p className="text-xs text-gray-500">{dest.bookings} bookings</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-green-600">{dest.growth}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Demographics & Devices */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* User Demographics */}
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-200 dark:border-slate-700">
                  <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Users className="w-5 h-5 text-purple-600" />
                    User Demographics
                  </h2>
                </div>
                <div className="p-4 md:p-6">
                  <div className="space-y-4">
                    {demographics.map((demo, idx) => (
                      <div key={idx}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Age {demo.age}</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{demo.percentage}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${demo.color} rounded-full transition-all`}
                            style={{ width: `${demo.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Device Statistics */}
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-200 dark:border-slate-700">
                  <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-emerald-600" />
                    Device Distribution
                  </h2>
                </div>
                <div className="p-4 md:p-6">
                  <div className="space-y-4">
                    {devices.map((device, idx) => (
                      <div key={idx}>
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            {device.icon}
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{device.type}</span>
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{device.percentage}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${device.color} rounded-full transition-all`}
                            style={{ width: `${device.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Quick Insight */}
                  <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-teal-50 dark:from-blue-950/20 dark:to-teal-950/20 rounded-lg">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      📱 Mobile traffic has increased by <span className="font-semibold text-blue-600">28%</span> this month. 
                      Consider optimizing mobile experience.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Satisfaction */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
              <div className="p-4 md:p-6 border-b border-gray-200 dark:border-slate-700">
                <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  Customer Satisfaction
                </h2>
              </div>
              <div className="p-4 md:p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-yellow-500 mb-2">4.8</div>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      {[1,2,3,4,5].map((star) => (
                        <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Average Rating</p>
                    <p className="text-xs text-gray-500">Based on 2,847 reviews</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-500 mb-2">94%</div>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <ThumbsUp className="w-5 h-5 text-green-500" />
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Would Recommend</p>
                    <p className="text-xs text-gray-500">Positive feedback rate</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-500 mb-2">2.5k</div>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <MessageCircle className="w-5 h-5 text-blue-500" />
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Reviews</p>
                    <p className="text-xs text-gray-500">+23% this month</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Export Options */}
            <div className="flex justify-end gap-3 pt-4">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all">
                <Printer className="w-4 h-4" />
                Print Report
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all">
                <Mail className="w-4 h-4" />
                Email Report
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all">
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { tours } from '@/lib/data/tours'
import { MapPin, Calendar, Users, TrendingUp, Clock, Award, Star, ChevronRight, Gift, Compass, Plane, Hotel, Coffee } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'

export default function DashboardPage() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  
  // Mock user data
  const upcomingBookings = tours.slice(0, 2)
  const recommendedTours = tours.slice(2, 5)
  const totalSpent = 8500
  const toursCompleted = 5
  const daysPlanned = 23
  const loyaltyPoints = 2450

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const stats = [
    {
      label: 'Upcoming Tours',
      value: upcomingBookings.length,
      icon: MapPin,
      trend: '+2 this month',
      color: 'from-blue-600 to-cyan-600',
      bgLight: 'bg-blue-50 dark:bg-blue-950/20',
      borderLight: 'border-blue-200 dark:border-blue-800'
    },
    {
      label: 'Total Spent',
      value: `$${totalSpent.toLocaleString()}`,
      icon: TrendingUp,
      trend: 'Last 12 months',
      color: 'from-emerald-600 to-teal-600',
      bgLight: 'bg-emerald-50 dark:bg-emerald-950/20',
      borderLight: 'border-emerald-200 dark:border-emerald-800'
    },
    {
      label: 'Tours Completed',
      value: toursCompleted,
      icon: Award,
      trend: 'All time',
      color: 'from-purple-600 to-pink-600',
      bgLight: 'bg-purple-50 dark:bg-purple-950/20',
      borderLight: 'border-purple-200 dark:border-purple-800'
    },
    {
      label: 'Days Planned',
      value: daysPlanned,
      icon: Calendar,
      trend: 'Next 6 months',
      color: 'from-orange-600 to-red-600',
      bgLight: 'bg-orange-50 dark:bg-orange-950/20',
      borderLight: 'border-orange-200 dark:border-orange-800'
    },
  ]

  const quickStats = [
    {
      title: 'Member Since',
      value: 'Jan 2023',
      icon: '📅',
      bg: 'bg-blue-50 dark:bg-blue-950/20',
      border: 'border-blue-200 dark:border-blue-800',
      iconBg: 'bg-blue-100 dark:bg-blue-900/30'
    },
    {
      title: 'Countries Visited',
      value: '12',
      icon: '🌍',
      bg: 'bg-teal-50 dark:bg-teal-950/20',
      border: 'border-teal-200 dark:border-teal-800',
      iconBg: 'bg-teal-100 dark:bg-teal-900/30'
    },
    {
      title: 'Loyalty Points',
      value: loyaltyPoints.toLocaleString(),
      icon: '⭐',
      bg: 'bg-purple-50 dark:bg-purple-950/20',
      border: 'border-purple-200 dark:border-purple-800',
      iconBg: 'bg-purple-100 dark:bg-purple-900/30'
    },
  ]

  const achievements = [
    { name: 'Early Bird', icon: '🐦', progress: 80, color: 'bg-blue-500' },
    { name: 'Explorer', icon: '🧭', progress: 65, color: 'bg-teal-500' },
    { name: 'Culture Seeker', icon: '🏛️', progress: 45, color: 'bg-purple-500' },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6 md:space-y-8">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-6 md:p-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
                Welcome back, Sarah! 👋
              </h1>
              <p className="text-white/80 text-sm md:text-base">
                Track your upcoming adventures and explore new destinations
              </p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors text-sm font-medium">
                View Profile
              </button>
              <button className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:shadow-lg transition-all text-sm font-medium">
                Plan a Trip
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid - Fully Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div key={idx} className="group">
                <div className={`relative overflow-hidden rounded-xl p-4 md:p-6 ${stat.bgLight} border ${stat.borderLight} hover:shadow-lg transition-all duration-300 h-full`}>
                  <div className="relative space-y-3 md:space-y-4">
                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white`}>
                      <Icon className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs md:text-sm font-medium">{stat.label}</p>
                      <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    </div>
                    <p className="text-gray-500 dark:text-gray-500 text-xs">{stat.trend}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Left Column - Upcoming Bookings */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
              <div className="p-4 md:p-6 border-b border-gray-200 dark:border-slate-700">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                      Upcoming Tours
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                      Your scheduled adventures
                    </p>
                  </div>
                  <Link
                    href="/dashboard/bookings"
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm inline-flex items-center gap-1 w-fit"
                  >
                    View all bookings
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="divide-y divide-gray-200 dark:divide-slate-700">
                {upcomingBookings.length > 0 ? (
                  upcomingBookings.map((tour) => (
                    <div key={tour.id} className="p-4 md:p-6 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                      <div className="flex flex-col sm:flex-row gap-4">
                        {/* Tour Image */}
                        <div className="sm:w-24 h-24 rounded-lg bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0 overflow-hidden">
                          <img 
                            src={tour.image} 
                            alt={tour.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        {/* Tour Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1 line-clamp-1">
                            {tour.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400 text-sm flex items-center gap-1 mb-2">
                            <MapPin className="w-3 h-3" />
                            {tour.destination}
                          </p>
                          <div className="flex flex-wrap gap-3 text-sm text-gray-600 dark:text-gray-400">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {tour.duration} days
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              Group Tour
                            </span>
                            <span className="flex items-center gap-1">
                              <Star className="w-3 h-3 text-yellow-500" />
                              {tour.rating}
                            </span>
                          </div>
                        </div>
                        
                        {/* Price and Action */}
                        <div className="sm:text-right flex sm:block justify-between items-center">
                          <div>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">
                              ${tour.price}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-500">per person</p>
                          </div>
                          <button className="mt-0 sm:mt-2 px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center">
                    <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600 dark:text-gray-400">No upcoming bookings</p>
                    <Link href="/tours" className="text-blue-600 hover:underline text-sm mt-2 inline-block">
                      Browse Tours →
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Recommended Tours */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 mt-6">
              <div className="p-4 md:p-6 border-b border-gray-200 dark:border-slate-700">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                  Recommended for You
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Based on your travel preferences
                </p>
              </div>
              <div className="p-4 md:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recommendedTours.map((tour) => (
                    <Link key={tour.id} href={`/tours/${tour.id}`}>
                      <div className="group cursor-pointer">
                        <div className="relative h-40 rounded-lg overflow-hidden mb-3">
                          <img 
                            src={tour.image} 
                            alt={tour.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1">
                            <span className="text-white text-xs font-semibold">${tour.price}</span>
                          </div>
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1 line-clamp-1 group-hover:text-blue-600 transition-colors">
                          {tour.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {tour.destination}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Quick Stats & Achievements */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4 md:p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Quick Stats
              </h3>
              <div className="space-y-4">
                {quickStats.map((stat, idx) => (
                  <div key={idx} className={`flex items-center justify-between p-3 rounded-lg ${stat.bg} border ${stat.border}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg ${stat.iconBg} flex items-center justify-center text-xl`}>
                        {stat.icon}
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-500">{stat.title}</p>
                        <p className="font-bold text-gray-900 dark:text-white">{stat.value}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4 md:p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-500" />
                Achievements
              </h3>
              <div className="space-y-4">
                {achievements.map((achievement, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{achievement.icon}</span>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {achievement.name}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {achievement.progress}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${achievement.color} rounded-full transition-all duration-500`}
                        style={{ width: `${achievement.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Tips */}
            <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl p-4 md:p-6 text-white">
              <div className="flex items-start gap-3">
                <Compass className="w-8 h-8 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg mb-1">Travel Tip</h3>
                  <p className="text-white/80 text-sm">
                    Book at least 3 months in advance to get the best deals on international tours!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
          <div className="p-4 md:p-6 border-b border-gray-200 dark:border-slate-700">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
              Recent Activity
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
              Your latest interactions
            </p>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-slate-700">
            {[
              { action: 'You viewed Paris Explorer tour', time: '2 hours ago', icon: Eye },
              { action: 'Booking confirmed for Bali Paradise', time: '2 days ago', icon: CheckCircle },
              { action: 'You saved Kyoto Discovery to wishlist', time: '3 days ago', icon: Heart },
            ].map((activity, idx) => {
              const Icon = activity.icon
              return (
                <div key={idx} className="p-4 md:p-6 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 dark:text-white text-sm md:text-base">{activity.action}</p>
                    <p className="text-gray-500 dark:text-gray-500 text-xs">{activity.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

// Missing imports
import { Eye, CheckCircle, Heart } from 'lucide-react'
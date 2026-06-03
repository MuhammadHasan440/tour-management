'use client'

import { Header } from '@/components/layout/header'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Heart, MapPin, Users, Calendar, Clock, Star, Trash2, X, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

export default function SavedToursPage() {
  const [savedTours, setSavedTours] = useState([
    {
      id: 1,
      name: 'Bali Paradise',
      destination: 'Bali, Indonesia',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1537225228614-b19960db-be5e-49c5-a14e-5c7fefaaab75?w=500&h=300&fit=crop',
      duration: '5 Days',
      groupSize: '10-15 people',
      rating: 4.8,
      reviews: 245,
      savedDate: '2024-01-15',
    },
    {
      id: 2,
      name: 'Tokyo Explorer',
      destination: 'Tokyo, Japan',
      price: 1599,
      image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=500&h=300&fit=crop',
      duration: '7 Days',
      groupSize: '8-12 people',
      rating: 4.9,
      reviews: 312,
      savedDate: '2024-01-10',
    },
    {
      id: 3,
      name: 'European Grand Tour',
      destination: 'France, Italy, Spain',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=300&fit=crop',
      duration: '12 Days',
      groupSize: '15-20 people',
      rating: 4.7,
      reviews: 189,
      savedDate: '2024-01-08',
    },
    {
      id: 4,
      name: 'Swiss Alps Adventure',
      destination: 'Switzerland',
      price: 1899,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop',
      duration: '6 Days',
      groupSize: '6-10 people',
      rating: 4.9,
      reviews: 156,
      savedDate: '2024-01-05',
    },
  ])

  const handleRemove = (id: number) => {
    setSavedTours(savedTours.filter(tour => tour.id !== id))
  }

  const handleBook = (id: number) => {
    console.log('Book tour', id)
    // Add booking logic here
  }

  const handleRemoveAll = () => {
    setSavedTours([])
  }

  return (
    <>

      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white fill-white" />
                </div>
                Saved Tours
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm md:text-base">
                {savedTours.length} {savedTours.length === 1 ? 'tour' : 'tours'} saved
              </p>
            </div>
            {savedTours.length > 0 && (
              <button
                onClick={handleRemoveAll}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all font-medium text-sm"
              >
                <Trash2 className="w-4 h-4" />
                Remove All
              </button>
            )}
          </div>

          {/* Tours Grid */}
          {savedTours.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {savedTours.map((tour) => (
                <div
                  key={tour.id}
                  className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  {/* Image Container */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={tour.image}
                      alt={tour.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemove(tour.id)}
                      className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white p-2.5 rounded-full shadow-lg transition-all hover:scale-110"
                      aria-label="Remove from saved"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    {/* Price Badge */}
                    <div className="absolute bottom-4 left-4">
                      <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-4 py-2 rounded-full shadow-lg">
                        <div className="flex items-baseline gap-1">
                          <span className="text-xs font-medium">From</span>
                          <span className="text-lg font-bold">${tour.price}</span>
                        </div>
                      </div>
                    </div>

                    {/* Rating Badge */}
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold text-white">{tour.rating}</span>
                        <span className="text-xs text-white/80">({tour.reviews})</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {tour.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 flex items-center gap-1 text-sm mb-4">
                      <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                      {tour.destination}
                    </p>

                    {/* Details Grid */}
                    <div className="grid grid-cols-3 gap-3 mb-4 py-4 border-t border-b border-gray-200 dark:border-slate-700">
                      <div className="text-center">
                        <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-1">
                          <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                          {tour.duration}
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mx-auto mb-1">
                          <Users className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <p className="text-xs font-medium text-gray-600 dark:text-gray-400 line-clamp-1">
                          {tour.groupSize}
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-8 h-8 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center mx-auto mb-1">
                          <Star className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                        </div>
                        <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                          {tour.rating} ★
                        </p>
                      </div>
                    </div>

                    {/* Saved Date */}
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-xs text-gray-500 dark:text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Saved on {new Date(tour.savedDate).toLocaleDateString()}
                      </p>
                      <button
                        onClick={() => handleRemove(tour.id)}
                        className="text-xs text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium transition-colors"
                      >
                        Remove
                      </button>
                    </div>

                    {/* Book Now Button */}
                    <Link href={`/tours/${tour.id}`}>
                      <button
                        className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-md hover:shadow-lg flex items-center justify-center gap-2 group/btn"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Book Now</span>
                      </button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Empty State - Premium */
            <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-red-100 to-pink-100 dark:from-red-950/30 dark:to-pink-950/30 rounded-full flex items-center justify-center">
                <Heart className="w-12 h-12 text-red-400 dark:text-red-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                No Saved Tours Yet
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-sm mx-auto mb-6">
                Start exploring our amazing tours and click the heart icon to save your favorites for later.
              </p>
              <Link
                href="/tours"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white font-semibold rounded-xl transition-all transform hover:scale-105 shadow-md"
              >
                Browse Tours
                <ShoppingBag className="w-4 h-4" />
              </Link>
            </div>
          )}

          {/* Recommendation Section */}
          {savedTours.length > 0 && savedTours.length < 6 && (
            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-teal-50 dark:from-blue-950/20 dark:to-teal-950/20 rounded-2xl border border-blue-200 dark:border-blue-800">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                    Want more inspiration?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Discover similar tours based on your interests
                  </p>
                </div>
                <Link
                  href="/tours"
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all font-medium"
                >
                  Explore More
                </Link>
              </div>
            </div>
          )}
        </div>
      </DashboardLayout>
    </>
  )
}
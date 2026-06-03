'use client'

import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { tours } from '@/lib/data/tours'
import { reviews } from '@/lib/data/reviews'
import Link from 'next/link'
import { Star, MapPin, Clock, Users, Check, X, Heart, Share2, Calendar, DollarSign, Info, MessageCircle, ChevronLeft, ChevronRight, TrendingUp, Calendar as CalendarIcon } from 'lucide-react'
import { useState, useMemo, useEffect } from 'react'

export default function TourDetailsPage({ params }: { params: { id: string } }) {
  const [tour, setTour] = useState<any>(null)
  const [tourReviews, setTourReviews] = useState<any[]>([])
  const [relatedTours, setRelatedTours] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)
  const [isSaved, setIsSaved] = useState(false)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [bookingData, setBookingData] = useState({
    date: '',
    travelers: 1
  })

  // Get the id from params (handle both sync and async)
  useEffect(() => {
    const loadTour = async () => {
      // Handle both sync and async params
      let tourId: string
      
      if (params instanceof Promise) {
        const resolvedParams = await params
        tourId = resolvedParams.id
      } else {
        tourId = params.id
      }
      
      const foundTour = tours.find((t) => t.id === tourId)
      setTour(foundTour)
      
      if (foundTour) {
        const reviews_data = reviews.filter((r) => r.tourId === tourId).slice(0, 3)
        const related = tours.filter((t) => t.destination === foundTour.destination && t.id !== tourId).slice(0, 3)
        setTourReviews(reviews_data)
        setRelatedTours(related)
      }
      
      setLoading(false)
    }
    
    loadTour()
  }, [params])

  // Move useMemo BEFORE any conditional returns
  const gallery = useMemo(() => {
    if (!tour) return []
    return Array.from({ length: 5 }).map((_, i) =>
      `${tour.image.split('?')[0]}?w=1200&h=600&fit=crop&q=${80 + i * 2}`
    )
  }, [tour])

  const handleBookingChange = (field: string, value: string | number) => {
    setBookingData(prev => ({ ...prev, [field]: value }))
  }

  const handleBookNow = () => {
    console.log('Booking:', bookingData)
    alert('Booking functionality coming soon!')
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100 dark:bg-green-900/30'
      case 'Moderate': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30'
      case 'Challenging': return 'text-red-600 bg-red-100 dark:bg-red-900/30'
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/30'
    }
  }

  // Now conditional returns can come AFTER all hooks
  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading tour...</p>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  if (!tour) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Tour Not Found</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              The tour you're looking for doesn't exist or has been removed.
            </p>
            <Link href="/tours" className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-2">
              ← Back to Tours
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 dark:bg-slate-950">
        {/* Image Gallery Section */}
        <section className="bg-black py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Main Image with Controls */}
            <div className="relative mb-6 rounded-2xl overflow-hidden h-96 md:h-[500px] group">
              <img
                src={gallery[activeImage]}
                alt={tour.title}
                className="w-full h-full object-cover"
              />
              {/* Navigation Buttons */}
              <button
                onClick={() => setActiveImage((activeImage - 1 + gallery.length) % gallery.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => setActiveImage((activeImage + 1) % gallery.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              {/* Image Counter */}
              <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                {activeImage + 1} / {gallery.length}
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden flex-shrink-0 transition-all border-2 ${
                    activeImage === idx ? 'border-blue-600 scale-105' : 'border-gray-600 hover:border-gray-400'
                  }`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img src={img} alt={`${tour.title} - view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Title & Actions */}
                <div>
                  <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                        {tour.title}
                      </h1>
                      <div className="flex items-center gap-4 mt-4 flex-wrap">
                        <div className="flex items-center gap-1">
                          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          <span className="font-bold text-gray-900 dark:text-white">{tour.rating}</span>
                          <span className="text-gray-600 dark:text-gray-400">({tour.reviews} reviews)</span>
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(tour.difficulty)}`}>
                          {tour.difficulty}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                          <CalendarIcon className="w-4 h-4" />
                          Best time: {tour.bestTime}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setIsSaved(!isSaved)}
                        className={`p-3 rounded-full transition ${
                          isSaved
                            ? 'bg-red-100 dark:bg-red-900/30 text-red-600'
                            : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700'
                        }`}
                        aria-label={isSaved ? 'Remove from saved' : 'Save tour'}
                      >
                        <Heart className={`w-6 h-6 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                      <button 
                        className="p-3 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700 transition"
                        aria-label="Share tour"
                      >
                        <Share2 className="w-6 h-6" />
                      </button>
                    </div>
                  </div>

                  {/* Quick Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white dark:bg-slate-800 rounded-lg p-4">
                      <MapPin className="w-5 h-5 text-blue-600 mb-2" />
                      <p className="text-xs text-gray-600 dark:text-gray-400">Destination</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{tour.destination}</p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-lg p-4">
                      <Clock className="w-5 h-5 text-teal-600 mb-2" />
                      <p className="text-xs text-gray-600 dark:text-gray-400">Duration</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{tour.duration} days</p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-lg p-4">
                      <Users className="w-5 h-5 text-purple-600 mb-2" />
                      <p className="text-xs text-gray-600 dark:text-gray-400">Group Size</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {tour.groupSize.min} - {tour.groupSize.max} people
                      </p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-lg p-4">
                      <DollarSign className="w-5 h-5 text-green-600 mb-2" />
                      <p className="text-xs text-gray-600 dark:text-gray-400">Price</p>
                      <p className="font-semibold text-gray-900 dark:text-white">${tour.price}</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">About This Tour</h2>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {tour.description}
                  </p>
                </div>

                {/* Highlights */}
                {tour.highlights && tour.highlights.length > 0 && (
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Tour Highlights</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {tour.highlights.map((highlight: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-3">
                          <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Itinerary */}
                {tour.itinerary && tour.itinerary.length > 0 && (
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Itinerary</h2>
                    <div className="space-y-4">
                      {tour.itinerary.map((item: any, idx: number) => (
                        <div key={idx} className="border-l-4 border-blue-600 pl-4">
                          <p className="font-semibold text-gray-900 dark:text-white">Day {item.day}: {item.title}</p>
                          <p className="text-gray-700 dark:text-gray-300 mt-1">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Included & Excluded Services */}
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">What's Included</h2>
                  {tour.included && tour.included.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {tour.included.map((service: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-3">
                          <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300">{service}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {tour.excluded && tour.excluded.length > 0 && (
                    <>
                      <div className="border-t border-gray-200 dark:border-slate-700 pt-6">
                        <p className="font-semibold text-gray-900 dark:text-white mb-3">Not Included</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {tour.excluded.map((service: string, idx: number) => (
                            <div key={idx} className="flex items-center gap-3">
                              <X className="w-5 h-5 text-red-600 flex-shrink-0" />
                              <span className="text-gray-700 dark:text-gray-300">{service}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Reviews */}
                {tourReviews.length > 0 && (
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Traveler Reviews</h2>
                    <div className="space-y-6">
                      {tourReviews.map((review) => (
                        <div key={review.id} className="border-b border-gray-200 dark:border-slate-700 pb-6 last:border-0">
                          <div className="flex items-start gap-4 mb-3">
                            <img 
                              src={review.avatar} 
                              alt={review.author}
                              className="w-12 h-12 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                                <p className="font-semibold text-gray-900 dark:text-white">
                                  {review.author}
                                </p>
                                <div className="flex items-center gap-1">
                                  {Array.from({ length: Math.floor(review.rating) }).map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                  ))}
                                  <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
                                    {review.rating}
                                  </span>
                                </div>
                              </div>
                              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                                {review.date}
                              </p>
                              <p className="font-medium text-gray-800 dark:text-gray-200 mb-2">
                                {review.title}
                              </p>
                              <p className="text-gray-700 dark:text-gray-300">
                                {review.comment}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                {/* Booking Card */}
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg sticky top-24 space-y-4">
                  <div className="text-center">
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Starting from</p>
                    <p className="text-4xl font-bold text-gray-900 dark:text-white">${tour.price}</p>
                    <p className="text-gray-600 dark:text-gray-400 text-xs mt-1">per person</p>
                  </div>

                  <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/50 rounded-lg p-3 flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-green-900 dark:text-green-200">Free Cancellation</p>
                      <p className="text-xs text-green-800 dark:text-green-300">Up to 3 days before</p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowBookingForm(!showBookingForm)}
                    className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white font-bold py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Book Now
                  </button>

                  {showBookingForm && (
                    <div className="space-y-3 mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
                      <div>
                        <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                          <Calendar className="w-4 h-4 inline mr-2" />
                          Departure Date
                        </label>
                        <input 
                          type="date" 
                          value={bookingData.date}
                          onChange={(e) => handleBookingChange('date', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-900 dark:text-white mb-1">
                          <Users className="w-4 h-4 inline mr-2" />
                          Number of Travelers
                        </label>
                        <input 
                          type="number" 
                          value={bookingData.travelers}
                          onChange={(e) => handleBookingChange('travelers', parseInt(e.target.value) || 1)}
                          min={tour.groupSize.min}
                          max={tour.groupSize.max}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Group size: {tour.groupSize.min} - {tour.groupSize.max} people
                        </p>
                      </div>
                      <button 
                        onClick={handleBookNow}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg transition"
                      >
                        Proceed to Payment
                      </button>
                    </div>
                  )}

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <Info className="w-4 h-4 flex-shrink-0" />
                      No booking fee
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <MessageCircle className="w-4 h-4 flex-shrink-0" />
                      24/7 customer support
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Tours */}
        {relatedTours.length > 0 && (
          <section className="py-12 bg-white dark:bg-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Similar Tours in {tour.destination}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedTours.map((relatedTour) => (
                  <Link key={relatedTour.id} href={`/tours/${relatedTour.id}`}>
                    <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition cursor-pointer group">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={relatedTour.image} 
                          alt={relatedTour.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300" 
                        />
                        <span className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full font-bold text-sm">
                          ${relatedTour.price}
                        </span>
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                          {relatedTour.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1 mt-2">
                          <MapPin className="w-4 h-4" />
                          {relatedTour.destination}
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-sm text-gray-600 dark:text-gray-400">{relatedTour.duration} days</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-bold text-gray-900 dark:text-white">{relatedTour.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
'use client'

import Link from 'next/link'
import { tours } from '@/lib/data/tours'
import { Star, Clock, Users, ArrowRight, MapPin, TrendingUp, Shield, Award, Heart, Calendar, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export function PopularPackages() {
  const featured = tours.slice(0, 6)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [savedTours, setSavedTours] = useState<string[]>([])
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setSavedTours(prev => 
      prev.includes(id) ? prev.filter(tid => tid !== id) : [...prev, id]
    )
  }

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setShowLeftArrow(scrollLeft > 20)
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 20)
    }
  }

  useEffect(() => {
    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener('scroll', handleScroll)
      handleScroll()
      return () => container.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-400/10 to-teal-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header - Premium Style */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full px-4 py-1.5 mb-6 shadow-lg">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-semibold tracking-wide">BESTSELLERS</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Popular{' '}
            <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              Tour Packages
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Most loved and booked experiences by our travelers. Join thousands of happy explorers on these incredible journeys.
          </p>
          
          {/* Stats Bar */}
          <div className="flex flex-wrap justify-center gap-8 mt-8">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Best Price Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-teal-600" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Award Winning Service</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600" />
              <span className="text-sm text-gray-600 dark:text-gray-400">10K+ Happy Travelers</span>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white dark:bg-slate-800 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}
          >
            <ChevronLeft className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          </button>
        )}
        
        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white dark:bg-slate-800 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}
          >
            <ChevronRight className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          </button>
        )}

        {/* Horizontal Scrollable Grid */}
        <div 
          ref={scrollContainerRef}
          className="overflow-x-auto pb-8 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="flex gap-6 md:gap-8" style={{ minWidth: 'min-content' }}>
            {featured.map((tour, index) => (
              <div
                key={tour.id}
                className="group relative flex-shrink-0 w-[320px] md:w-[380px]"
                onMouseEnter={() => setHoveredId(tour.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                  {/* Image Container */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={tour.image}
                      alt={tour.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Price Badge */}
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white px-4 py-2 rounded-full shadow-lg transform transition-transform group-hover:scale-110">
                      <div className="flex items-baseline gap-1">
                        <span className="text-xs font-medium">From</span>
                        <span className="text-xl font-bold">${tour.price}</span>
                      </div>
                    </div>

                    {/* Save Button */}
                    <button
                      onClick={(e) => toggleSave(tour.id, e)}
                      className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:scale-110 transition-transform"
                    >
                      <Heart className={`w-5 h-5 transition-colors ${
                        savedTours.includes(tour.id) 
                          ? 'fill-red-500 text-red-500' 
                          : 'text-gray-600 hover:text-red-500'
                      }`} />
                    </button>

                    {/* Rating Badge */}
                    <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-semibold text-white">{tour.rating}</span>
                        <span className="text-xs text-white/80">({tour.reviews})</span>
                      </div>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-white" />
                        <span className="text-xs font-semibold text-white">{tour.duration} days</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Destination */}
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                      <span className="text-teal-600 dark:text-teal-400 text-sm font-medium">
                        {tour.destination}
                      </span>
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {tour.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                      {tour.description}
                    </p>

                    {/* Tour Highlights */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {tour.highlights?.slice(0, 2).map((highlight, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full">
                          {highlight}
                        </span>
                      ))}
                      {tour.highlights && tour.highlights.length > 2 && (
                        <span className="text-xs bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full">
                          +{tour.highlights.length - 2} more
                        </span>
                      )}
                    </div>

                    {/* Meta Info */}
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4 pb-4 border-b border-gray-200 dark:border-slate-700">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-purple-500" />
                        <span>{tour.groupSize.min}-{tour.groupSize.max} ppl</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <span>Best: {tour.bestTime}</span>
                      </div>
                      <div className="flex items-center gap-1.5 ml-auto">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <span className="font-medium text-green-600 dark:text-green-400">Popular</span>
                      </div>
                    </div>

                    {/* Footer with Button and Price */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-500">Starting from</p>
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-bold text-gray-900 dark:text-white">
                            ${tour.price}
                          </span>
                          <span className="text-sm text-gray-500">/person</span>
                        </div>
                      </div>
                      
                      <Link
                        href={`/tours/${tour.id}`}
                        className="group/btn inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
                      >
                        <span>Book Now</span>
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>

                  {/* Interactive Border Effect */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-600/20 transition-all duration-500 pointer-events-none"></div>
                </div>

                {/* Hover Tooltip with Quick Info */}
                <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white dark:bg-slate-800 rounded-xl shadow-xl px-4 py-2 transition-all duration-300 z-20 whitespace-nowrap ${
                  hoveredId === tour.id 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-2 pointer-events-none'
                }`}>
                  <div className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                      <span>Available</span>
                    </div>
                    <div className="w-px h-3 bg-gray-300 dark:bg-slate-600"></div>
                    <div>⭐ 4.9 rating</div>
                    <div className="w-px h-3 bg-gray-300 dark:bg-slate-600"></div>
                    <div>🔄 Free cancellation</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All Button - Premium */}
        <div className="text-center mt-12">
          <Link
            href="/tours"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-full hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            <span>Browse All Tours</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Link>
          
          {/* Trust Badges */}
          <div className="flex justify-center gap-6 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-xs text-gray-600 dark:text-gray-400">Secure Booking</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-xs text-gray-600 dark:text-gray-400">Best Price</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-xs text-gray-600 dark:text-gray-400">24/7 Support</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        .group {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  )
}
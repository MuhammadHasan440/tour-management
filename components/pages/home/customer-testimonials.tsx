'use client'

import { TESTIMONIALS } from '@/lib/constants'
import { Star, Quote, ChevronLeft, ChevronRight, Play, Pause, Award, Verified, Sparkles } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'

export function CustomerTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  const nextTestimonial = useCallback(() => {
    setIsAnimating(true)
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)
      setIsAnimating(false)
    }, 300)
  }, [])

  const prevTestimonial = useCallback(() => {
    setIsAnimating(true)
    setTimeout(() => {
      setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
      setIsAnimating(false)
    }, 300)
  }, [])

  useEffect(() => {
    if (!autoplay || isHovered) return

    const interval = setInterval(() => {
      nextTestimonial()
    }, 6000)

    return () => clearInterval(interval)
  }, [autoplay, isHovered, nextTestimonial])

  const getRatingStars = (rating: number) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    
    return (
      <div className="flex gap-1">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
        ))}
        {hasHalfStar && (
          <div className="relative">
            <Star className="w-5 h-5 text-yellow-400" />
            <div className="absolute inset-0 overflow-hidden w-1/2">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Premium Style */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-full px-4 py-1.5 mb-6 shadow-lg">
            <Award className="w-4 h-4" />
            <span className="text-sm font-semibold tracking-wide">TRUSTED BY TRAVELERS</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            What Our{' '}
            <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              Travelers Say
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Join thousands of satisfied customers who have discovered unforgettable travel experiences with us.
          </p>

          {/* Stats Row */}
          <div className="flex justify-center gap-8 mt-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center">
                <Verified className="w-4 h-4 text-green-600" />
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">1,000+ Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center">
                <Star className="w-4 h-4 text-yellow-600" />
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">4.9 Average Rating</span>
            </div>
          </div>
        </div>

        {/* Main Testimonial Carousel */}
        <div className="max-w-4xl mx-auto mb-16">
          <div 
            className="relative bg-gradient-to-br from-white to-gray-50 dark:from-slate-800 dark:to-slate-900 rounded-3xl shadow-2xl overflow-hidden"
            onMouseEnter={() => {
              setIsHovered(true)
              setAutoplay(false)
            }}
            onMouseLeave={() => {
              setIsHovered(false)
              setAutoplay(true)
            }}
          >
            {/* Decorative Border */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-600 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Content Container */}
            <div className="relative p-8 md:p-12">
              {/* Animated Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-600 to-teal-600 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-purple-600 to-pink-600 rounded-full blur-2xl"></div>
              </div>

              {/* Quote Icon with Animation */}
              <div className="relative mb-6">
                <div className="absolute -top-2 -left-2 w-14 h-14 bg-blue-600/10 rounded-full animate-pulse"></div>
                <Quote className="relative w-12 h-12 text-blue-600 dark:text-blue-400 opacity-80" />
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevTestimonial}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-all hover:scale-110 z-10"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
              <button
                onClick={nextTestimonial}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-all hover:scale-110 z-10"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>

              {/* Autoplay Indicator */}
              <button
                onClick={() => setAutoplay(!autoplay)}
                className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 transition"
                aria-label={autoplay ? "Pause autoplay" : "Start autoplay"}
              >
                {autoplay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              {/* Testimonial Content with Animation */}
              <div className={`transition-all duration-300 ${isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'}`}>
                {/* Rating Stars */}
                <div className="mb-6">
                  {getRatingStars(TESTIMONIALS[activeIndex].rating)}
                </div>

                {/* Quote Text */}
                <p className="text-xl md:text-2xl text-gray-800 dark:text-gray-200 mb-8 leading-relaxed italic">
                  &ldquo;{TESTIMONIALS[activeIndex].quote}&rdquo;
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-teal-600 p-0.5">
                      <img
                        src={TESTIMONIALS[activeIndex].image}
                        alt={TESTIMONIALS[activeIndex].name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-white dark:border-slate-800"
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                      {TESTIMONIALS[activeIndex].name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {TESTIMONIALS[activeIndex].role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Navigation Dots */}
              <div className="flex items-center justify-center gap-2 mt-8">
                {TESTIMONIALS.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setActiveIndex(index)
                      setAutoplay(false)
                    }}
                    className={`relative h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? 'bg-gradient-to-r from-blue-600 to-teal-600 w-8'
                        : 'bg-gray-300 dark:bg-gray-600 w-2 hover:bg-gray-400 dark:hover:bg-gray-500'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Featured Reviews Grid */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Featured Reviews
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              What our recent travelers are saying about their experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.slice(0, 4).map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="group relative bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-600 to-teal-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                
                {/* Rating */}
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 leading-relaxed">
                  &ldquo;{testimonial.quote.substring(0, 100)}...&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-slate-700">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-200 dark:ring-slate-600"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 dark:text-white text-sm truncate">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 truncate">
                      {testimonial.role}
                    </p>
                  </div>
                  <Verified className="w-4 h-4 text-green-500 flex-shrink-0" />
                </div>

                {/* Hover Sparkle */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Sparkles className="w-4 h-4 text-yellow-500" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-3 bg-white dark:bg-slate-800 rounded-full px-6 py-3 shadow-md">
            <div className="flex -space-x-2">
              {TESTIMONIALS.slice(0, 4).map((t, i) => (
                <img
                  key={i}
                  src={t.image}
                  alt={t.name}
                  className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800"
                />
              ))}
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Join <span className="font-bold text-blue-600">10,000+</span> happy travelers
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
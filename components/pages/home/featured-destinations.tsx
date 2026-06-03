'use client'

import Link from 'next/link'
import { destinations } from '@/lib/data/destinations'
import { MapPin, ArrowRight, Star, Clock, Globe, TrendingUp, Users } from 'lucide-react'
import { useState } from 'react'

export function FeaturedDestinations() {
  const featured = destinations.slice(0, 6)
  const [loaded, setLoaded] = useState<Record<string, boolean>>({})

  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-full px-4 py-1.5 mb-6 shadow-lg">
            <Globe className="w-4 h-4" />
            <span className="text-sm font-semibold tracking-wide">CURATED EXPERIENCES</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Discover{' '}
            <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              Incredible
            </span>
            <br />
            Destinations
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Handpicked destinations that offer unique experiences, breathtaking views, and unforgettable memories.
          </p>
        </div>

        {/* Premium Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((destination, index) => (
            <div
              key={destination.id}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Card */}
              <div className="relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                      loaded[destination.id] ? 'opacity-100' : 'opacity-100'
                    }`}
                    onLoad={() => setLoaded(prev => ({ ...prev, [destination.id]: true }))}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Loading Skeleton */}
                  {!loaded[destination.id] && (
                    <div className="absolute inset-0 bg-gray-200 dark:bg-slate-700 animate-pulse"></div>
                  )}
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <div className="bg-yellow-500/90 backdrop-blur-sm rounded-full px-3 py-1">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-white text-white" />
                        <span className="text-xs font-bold text-white">4.9</span>
                      </div>
                    </div>
                    <div className="bg-teal-600/90 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="text-xs font-semibold text-white">Hot Deal</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span className="text-teal-600 dark:text-teal-400 text-sm font-medium">
                      {destination.country}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {destination.name}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {destination.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600 dark:text-gray-400">7-14 days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600 dark:text-gray-400">10-30 people</span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200 dark:border-slate-700 my-4"></div>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-500">Starting from</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        $1,299
                        <span className="text-sm font-normal text-gray-500">/person</span>
                      </p>
                    </div>
                    <Link
                      href={`/tours?destination=${encodeURIComponent(destination.name)}`}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 group/link"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-600/20 transition-all duration-500 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <Link
            href="/destinations"
            className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-blue-600 dark:border-blue-500 text-blue-600 dark:text-blue-500 font-semibold rounded-full hover:bg-gradient-to-r hover:from-blue-600 hover:to-teal-600 hover:text-white hover:border-transparent transition-all duration-300 transform hover:scale-105"
          >
            <span>Discover All Destinations</span>
            <TrendingUp className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          </Link>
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
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  )
}
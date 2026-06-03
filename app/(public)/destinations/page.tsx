'use client'

import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { destinations } from '@/lib/data/destinations'
import Link from 'next/link'
import { MapPin, Thermometer, DollarSign, MessageCircle, Star, Clock, Globe, Sparkles, ArrowRight, X, ChevronLeft, ChevronRight, Heart, Share2 } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function DestinationsPage() {
  const [selectedDest, setSelectedDest] = useState<typeof destinations[0] | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredDestinations, setFilteredDestinations] = useState(destinations)
  const [activeCategory, setActiveCategory] = useState('all')

  useEffect(() => {
    let filtered = destinations
    
    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(dest => 
        dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.country.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    setFilteredDestinations(filtered)
  }, [searchTerm])

  const categories = ['all', 'beach', 'mountain', 'city', 'cultural', 'adventure']
  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'beach': return '🏖️'
      case 'mountain': return '🏔️'
      case 'city': return '🌆'
      case 'cultural': return '🏛️'
      case 'adventure': return '🧗'
      default: return '🌍'
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        {/* Hero Section - Premium */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-700 to-teal-600 text-white">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl animate-pulse delay-700"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span className="text-sm font-semibold">WORLDWIDE DESTINATIONS</span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Explore{' '}
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                  Amazing
                </span>
                <br />
                Destinations
              </h1>
              <p className="text-xl text-white/90 max-w-2xl leading-relaxed">
                Discover {destinations.length} incredible destinations around the world. From tropical paradises to cultural hubs, find your perfect getaway.
              </p>
            </div>
            
            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{destinations.length}+</p>
                  <p className="text-sm text-white/80">Destinations</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Star className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">4.9★</p>
                  <p className="text-sm text-white/80">Average Rating</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">10k+</p>
                  <p className="text-sm text-white/80">Happy Travelers</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Filters */}
        <div className="sticky top-16 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-gray-200/20 dark:border-gray-800/20 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Input */}
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Search destinations or countries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2"
                  >
                    <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-all whitespace-nowrap ${
                    activeCategory === category
                      ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <span className="mr-2">{getCategoryIcon(category)}</span>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <p className="text-gray-600 dark:text-gray-400">
            Showing <span className="font-semibold text-gray-900 dark:text-white">{filteredDestinations.length}</span> of{' '}
            <span className="font-semibold text-gray-900 dark:text-white">{destinations.length}</span> destinations
          </p>
        </div>

        {/* Destinations Grid - Premium */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {filteredDestinations.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
                <Globe className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No destinations found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Try adjusting your search criteria
              </p>
              <button
                onClick={() => setSearchTerm('')}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-medium rounded-xl hover:shadow-lg transition-all"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDestinations.map((destination, index) => (
                <div
                  key={destination.id}
                  className="group cursor-pointer animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() => setSelectedDest(destination)}
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                    {/* Image Container */}
                    <div className="relative h-72 overflow-hidden">
                      <img
                        src={destination.image}
                        alt={destination.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                      />
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      {/* Save Button */}
                      <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:scale-110">
                        <Heart className="w-4 h-4 text-gray-700 hover:text-red-500" />
                      </button>

                      {/* Country Badge */}
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-lg">
                        <div className="flex items-center gap-1.5 text-sm font-medium text-gray-900">
                          <MapPin className="w-3.5 h-3.5 text-teal-600" />
                          {destination.country}
                        </div>
                      </div>

                      {/* Rating Badge */}
                      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-semibold text-white">4.9</span>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 bg-white dark:bg-slate-800">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {destination.name}
                      </h3>
                      
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                        {destination.description}
                      </p>

                      {/* Quick Info */}
                      <div className="flex flex-wrap gap-3 mb-4">
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded-full">
                          <Thermometer className="w-3 h-3" />
                          {destination.averageTemp}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded-full">
                          <Clock className="w-3 h-3" />
                          {destination.bestTime?.split(' - ')[0] || 'Year Round'}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded-full">
                          <DollarSign className="w-3 h-3" />
                          {destination.currency}
                        </div>
                      </div>

                      {/* Attractions Preview */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {destination.attractions.slice(0, 3).map((attraction, idx) => (
                          <span key={idx} className="text-xs text-gray-600 dark:text-gray-400">
                            {idx > 0 && '•'} {attraction}
                          </span>
                        ))}
                        {destination.attractions.length > 3 && (
                          <span className="text-xs text-blue-600">+{destination.attractions.length - 3} more</span>
                        )}
                      </div>

                      {/* Explore Button */}
                      <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-medium rounded-xl hover:shadow-lg transition-all group/btn">
                        <span>Explore Destination</span>
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Detail Modal - Premium */}
      {selectedDest && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedDest(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedDest(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-white/90 dark:bg-slate-800/90 rounded-full shadow-lg hover:scale-110 transition-transform"
            >
              <X className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>

            {/* Hero Image */}
            <div className="relative h-80 md:h-96">
              <img
                src={selectedDest.image}
                alt={selectedDest.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              {/* Title Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h2 className="text-4xl md:text-5xl font-bold mb-2">
                  {selectedDest.name}
                </h2>
                <p className="text-lg text-white/90 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  {selectedDest.country}
                </p>
              </div>
            </div>

            <div className="p-6 md:p-8">
              {/* Description */}
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-8">
                {selectedDest.description}
              </p>

              {/* Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-gradient-to-br from-blue-50 to-teal-50 dark:from-slate-700 dark:to-slate-800 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-blue-600/10 flex items-center justify-center">
                      <Thermometer className="w-4 h-4 text-blue-600" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Average Temp</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {selectedDest.averageTemp}
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-teal-50 dark:from-slate-700 dark:to-slate-800 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-green-600/10 flex items-center justify-center">
                      <Clock className="w-4 h-4 text-green-600" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Best Time</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {selectedDest.bestTime}
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-teal-50 dark:from-slate-700 dark:to-slate-800 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-purple-600/10 flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-purple-600" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Currency</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {selectedDest.currency}
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-teal-50 dark:from-slate-700 dark:to-slate-800 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-orange-600/10 flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-orange-600" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Language</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {selectedDest.language}
                  </p>
                </div>
              </div>

              {/* Top Attractions */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Star className="w-6 h-6 text-yellow-500" />
                  Top Attractions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedDest.attractions.map((attraction, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-slate-700 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors group"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 transition-colors">
                        {attraction}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={`/tours?destination=${encodeURIComponent(selectedDest.name)}`}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all text-center group"
                >
                  <span>Browse Tours to {selectedDest.name}</span>
                  <ArrowRight className="inline w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button
                  onClick={() => setSelectedDest(null)}
                  className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />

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
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
        
        .animate-scale-in {
          animation: scaleIn 0.3s ease-out forwards;
        }
      `}</style>
    </>
  )
}

// Missing imports
import { Search, Users } from 'lucide-react'
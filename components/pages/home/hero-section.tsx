'use client'

import Link from 'next/link'
import { Search, MapPin, Calendar, Users, Sparkles, ArrowRight, Globe, Compass, Camera, Mountain } from 'lucide-react'
import { useState, useEffect } from 'react'
import { destinations } from '@/lib/data/destinations'

export function HomeHero() {
  const [destination, setDestination] = useState('')
  const [showDestinations, setShowDestinations] = useState(false)
  const [selectedDate, setSelectedDate] = useState('')
  const [travelers, setTravelers] = useState('2')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const filteredDestinations = destination
    ? destinations.filter((d) =>
        d.name.toLowerCase().includes(destination.toLowerCase())
      )
    : []

  // Premium background images array for rotation
  const backgrounds = [
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&h=1080&fit=crop',
  ]

  const [currentBg, setCurrentBg] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[85vh] w-full overflow-hidden">
      {/* Background Image with Parallax and Zoom Effect */}
      <div
        className="absolute inset-0 transition-all duration-1000 ease-out"
        style={{
          backgroundImage: `url('${backgrounds[currentBg]}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `scale(${scrolled ? 1.05 : 1})`,
          transition: 'transform 0.3s ease-out',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 animate-float">
          <Globe className="w-12 h-12 text-white/20" />
        </div>
        <div className="absolute bottom-32 right-20 animate-float-delayed">
          <Compass className="w-16 h-16 text-white/20" />
        </div>
        <div className="absolute top-1/3 right-1/4 animate-float-slow">
          <Camera className="w-10 h-10 text-white/20" />
        </div>
        <div className="absolute bottom-1/4 left-1/3 animate-float">
          <Mountain className="w-14 h-14 text-white/20" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[85vh] flex items-center">
        <div className="w-full">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6 border border-white/20">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-white text-sm font-medium">Premium Travel Experiences</span>
          </div>

          {/* Main Content */}
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Discover Your{' '}
              <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                Next Adventure
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
              Explore exotic destinations, book premium tour packages, and create lasting memories with ExploreWorld Tours. Your journey of a lifetime starts here.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600/20 backdrop-blur-sm flex items-center justify-center">
                  <Globe className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-white font-bold text-xl">50+</p>
                  <p className="text-gray-300 text-sm">Destinations</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-600/20 backdrop-blur-sm flex items-center justify-center">
                  <Users className="w-5 h-5 text-teal-400" />
                </div>
                <div>
                  <p className="text-white font-bold text-xl">10K+</p>
                  <p className="text-gray-300 text-sm">Happy Travelers</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-600/20 backdrop-blur-sm flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-white font-bold text-xl">15+</p>
                  <p className="text-gray-300 text-sm">Years Experience</p>
                </div>
              </div>
            </div>

            {/* Premium Search Form */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/20">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Destination Input */}
                <div className="relative md:col-span-2">
                  <label className="block text-sm font-medium text-white mb-2">
                    <MapPin className="inline w-4 h-4 mr-2" />
                    Destination
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Where do you want to go?"
                      value={destination}
                      onChange={(e) => {
                        setDestination(e.target.value)
                        setShowDestinations(true)
                      }}
                      onFocus={() => setShowDestinations(true)}
                      className="w-full px-4 py-3 bg-white/90 backdrop-blur-sm border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
                    />
                    {showDestinations && filteredDestinations.length > 0 && (
                      <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl z-20 max-h-60 overflow-y-auto border border-gray-200">
                        {filteredDestinations.map((dest) => (
                          <button
                            key={dest.id}
                            onClick={() => {
                              setDestination(dest.name)
                              setShowDestinations(false)
                            }}
                            className="w-full text-left px-4 py-3 hover:bg-gray-50 border-b last:border-b-0 transition-colors group"
                          >
                            <p className="font-semibold text-gray-900 group-hover:text-blue-600">
                              {dest.name}
                            </p>
                            <p className="text-sm text-gray-500">{dest.country}</p>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Date Input */}
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    <Calendar className="inline w-4 h-4 mr-2" />
                    Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3 bg-white/90 backdrop-blur-sm border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                {/* Travelers Select */}
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    <Users className="inline w-4 h-4 mr-2" />
                    Travelers
                  </label>
                  <select
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    className="w-full px-4 py-3 bg-white/90 backdrop-blur-sm border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  >
                    <option value="1">1 Traveler</option>
                    <option value="2">2 Travelers</option>
                    <option value="3">3 Travelers</option>
                    <option value="4">4 Travelers</option>
                    <option value="5">5+ Travelers</option>
                  </select>
                </div>
              </div>

              {/* Search Button */}
              <div className="mt-6">
                <Link
                  href={destination ? `/tours?destination=${encodeURIComponent(destination)}` : '/tours'}
                  className="group w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-105"
                >
                  <Search className="w-5 h-5" />
                  <span>Explore Tours</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Trust Badge */}
              <div className="mt-4 text-center">
                <p className="text-white/70 text-xs">
                  🔒 Secure booking • ✈️ Best price guarantee • 💳 No booking fees
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white/50 rounded-full mt-2 animate-scroll"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes scroll {
          0% { transform: translateY(0px); opacity: 1; }
          100% { transform: translateY(8px); opacity: 0; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }
        .animate-scroll {
          animation: scroll 1.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}
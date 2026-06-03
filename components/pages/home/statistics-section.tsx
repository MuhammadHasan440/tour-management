'use client'

import { Globe, Users, MapPin, Trophy, TrendingUp, Award, Calendar, Heart, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'

export function StatisticsSection() {
  const [counts, setCounts] = useState({
    travelers: 0,
    destinations: 0,
    packages: 0,
    rating: 0
  })
  const [mounted, setMounted] = useState(false)
  const [particles, setParticles] = useState<Array<{ left: string; top: string; delay: string; duration: string; size: number }>>([])

  const stats = [
    {
      icon: Users,
      value: '50,000+',
      target: 50000,
      label: 'Happy Travelers',
      suffix: '+',
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-gradient-to-br from-pink-500/20 to-rose-500/20',
      description: 'Trusted by travelers worldwide'
    },
    {
      icon: Globe,
      value: '100+',
      target: 100,
      label: 'Destinations',
      suffix: '+',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20',
      description: 'Across 6 continents'
    },
    {
      icon: MapPin,
      value: '500+',
      target: 500,
      label: 'Tour Packages',
      suffix: '+',
      color: 'from-teal-500 to-emerald-500',
      bgColor: 'bg-gradient-to-br from-teal-500/20 to-emerald-500/20',
      description: 'Curated experiences'
    },
    {
      icon: Trophy,
      value: '4.8★',
      target: 4.8,
      label: 'Average Rating',
      suffix: '★',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20',
      description: 'From 10k+ reviews'
    },
  ]

  // Generate random particles only on client side
  useEffect(() => {
    setMounted(true)
    const newParticles = Array.from({ length: 20 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${5 + Math.random() * 5}s`,
      size: 2 + Math.floor(Math.random() * 4)
    }))
    setParticles(newParticles)
  }, [])

  useEffect(() => {
    // Animate counting
    const duration = 2000 // 2 seconds
    const interval = 20 // Update every 20ms
    const steps = duration / interval

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      if (currentStep <= steps) {
        setCounts({
          travelers: Math.floor((50000 * currentStep) / steps),
          destinations: Math.floor((100 * currentStep) / steps),
          packages: Math.floor((500 * currentStep) / steps),
          rating: Number(((4.8 * currentStep) / steps).toFixed(1))
        })
      } else {
        clearInterval(timer)
        setCounts({
          travelers: 50000,
          destinations: 100,
          packages: 500,
          rating: 4.8
        })
      }
    }, interval)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Premium Background with Parallax */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900">
        {/* Animated Background Patterns */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        {/* Grid Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='rgba(255,255,255,0.03)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)'/%3E%3C/svg%3E")`
          }}
        ></div>
      </div>

      {/* Floating Particles - Only render on client side to prevent hydration mismatch */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((particle, i) => (
            <div
              key={i}
              className="absolute animate-float-particle"
              style={{
                left: particle.left,
                top: particle.top,
                animationDelay: particle.delay,
                animationDuration: particle.duration
              }}
            >
              <Sparkles className={`w-${particle.size} h-${particle.size} text-white/20`} />
            </div>
          ))}
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
            <TrendingUp className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-semibold text-white tracking-wide">OUR ACHIEVEMENTS</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Our Journey in{' '}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Numbers
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Years of excellence in creating unforgettable travel experiences
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            const getDisplayValue = () => {
              if (stat.label === 'Average Rating') {
                return counts.rating.toFixed(1) + stat.suffix
              }
              if (stat.label === 'Happy Travelers') {
                return counts.travelers.toLocaleString() + stat.suffix
              }
              if (stat.label === 'Destinations') {
                return counts.destinations + stat.suffix
              }
              if (stat.label === 'Tour Packages') {
                return counts.packages + stat.suffix
              }
              return stat.value
            }

            return (
              <div
                key={index}
                className="group relative animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Glowing Card */}
                <div className="relative bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl">
                  {/* Card Gradient Overlay */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stat.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  
                  {/* Icon Container */}
                  <div className="relative mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} p-3.5 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                      <Icon className="w-full h-full text-white" />
                    </div>
                    {/* Decorative Ring */}
                    <div className={`absolute -top-1 -right-1 w-20 h-20 rounded-2xl border-2 border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  </div>

                  {/* Value */}
                  <div className="relative">
                    <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 tracking-tight">
                      {getDisplayValue()}
                    </div>
                    <div className="text-xl font-semibold text-white/90 mb-2">
                      {stat.label}
                    </div>
                    <p className="text-sm text-white/60">
                      {stat.description}
                    </p>

                    {/* Mini Progress Bar */}
                    <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${stat.color} rounded-full transition-all duration-1000`}
                        style={{ 
                          width: stat.label === 'Average Rating' 
                            ? `${(counts.rating / 5) * 100}%` 
                            : stat.label === 'Happy Travelers'
                            ? `${(counts.travelers / 60000) * 100}%`
                            : '100%'
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 -z-10`}></div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom Trust Indicators */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <Award className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-white font-semibold">Certified Excellence</p>
                <p className="text-white/60 text-sm">Travel & Tourism Awards 2024</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                <Heart className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-white font-semibold">98% Satisfaction Rate</p>
                <p className="text-white/60 text-sm">Based on 10,000+ reviews</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-white font-semibold">15+ Years of Excellence</p>
                <p className="text-white/60 text-sm">Serving since 2009</p>
              </div>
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
        
        @keyframes float-particle {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0;
          }
          50% {
            transform: translateY(-100px) translateX(50px);
            opacity: 1;
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-float-particle {
          animation: float-particle 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}
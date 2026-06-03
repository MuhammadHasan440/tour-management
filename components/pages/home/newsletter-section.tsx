'use client'

import { useState, useEffect } from 'react'
import { Mail, Send, Sparkles, Gift, Plane, Bell, CheckCircle, XCircle } from 'lucide-react'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [error, setError] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [particles, setParticles] = useState<Array<{ left: string; top: string; delay: string; duration: string }>>([])

  // Generate particles only on client side to prevent hydration mismatch
  useEffect(() => {
    setMounted(true)
    const newParticles = Array.from({ length: 15 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${15 + Math.random() * 10}s`
    }))
    setParticles(newParticles)
  }, [])

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && email.includes('@')) {
      setSubscribed(true)
      setError(false)
      setEmail('')
      setTimeout(() => setSubscribed(false), 5000)
    } else if (email && !email.includes('@')) {
      setError(true)
      setTimeout(() => setError(false), 3000)
    }
  }

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
        {/* Animated Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='40' height='40' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 40 0 L 0 0 0 40' fill='none' stroke='rgba(255,255,255,0.1)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)'/%3E%3C/svg%3E")`
          }}
        ></div>

        {/* Static Gradient Orbs (no mouse tracking to prevent hydration issues) */}
        <div className="absolute w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse" style={{ top: '10%', left: '10%' }}></div>
        <div className="absolute w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse delay-1000" style={{ bottom: '10%', right: '10%' }}></div>
        <div className="absolute w-64 h-64 bg-teal-500/30 rounded-full blur-3xl animate-pulse delay-700" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}></div>
      </div>

      {/* Floating Particles - Only render on client side */}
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
              <Sparkles className="w-4 h-4 text-white/10" />
            </div>
          ))}
        </div>
      )}

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Glowing Card Container */}
          <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/10">
            {/* Inner Gradient Border */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-600/20 to-teal-600/20 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-teal-500/20 to-transparent rounded-full blur-2xl"></div>

            <div className="relative p-8 md:p-12 lg:p-16 text-center">
              {/* Animated Icon */}
              <div className="relative inline-block mb-8">
                <div className="absolute inset-0 animate-ping-slow">
                  <div className="w-20 h-20 bg-blue-500/20 rounded-full"></div>
                </div>
                <div className="relative w-20 h-20 bg-gradient-to-br from-blue-600 to-teal-600 rounded-2xl flex items-center justify-center shadow-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-500">
                  <Mail className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 animate-bounce">
                  <Gift className="w-6 h-6 text-yellow-400" />
                </div>
              </div>

              {/* Title with Gradient */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                Get{' '}
                <span className="bg-gradient-to-r from-blue-400 via-teal-400 to-purple-400 bg-clip-text text-transparent">
                  Exclusive
                </span>
                <br />
                Travel Deals
              </h2>

              <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-3">
                Subscribe and save up to 30% on your next adventure
              </p>
              
              <p className="text-sm text-gray-400 max-w-2xl mx-auto mb-8">
                Join 50,000+ travelers getting early access to flash sales, exclusive discounts, and travel inspiration
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5">
                  <Plane className="w-4 h-4 text-blue-400" />
                  <span className="text-xs text-white/80">Weekly deals</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5">
                  <Bell className="w-4 h-4 text-teal-400" />
                  <span className="text-xs text-white/80">Never miss a sale</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5">
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  <span className="text-xs text-white/80">Exclusive content</span>
                </div>
              </div>

              {/* Premium Newsletter Form */}
              <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
                <div className={`relative transition-all duration-300 ${
                  isFocused ? 'transform scale-105' : ''
                }`}>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full blur opacity-75 transition-opacity duration-300"></div>
                  <div className="relative flex items-center bg-white/10 backdrop-blur-md rounded-full border border-white/20 focus-within:border-blue-500 transition-all overflow-hidden">
                    <Mail className="absolute left-4 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      required
                      className="w-full pl-12 pr-24 py-4 bg-transparent text-white placeholder-gray-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="absolute right-1.5 px-5 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105 group"
                    >
                      <span className="hidden sm:inline">Subscribe</span>
                      <Send className="sm:hidden w-5 h-5" />
                      <Send className="hidden sm:inline w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* Status Messages */}
                {subscribed && (
                  <div className="mt-4 animate-fade-in-up">
                    <div className="bg-green-500/20 backdrop-blur-sm border border-green-500/50 rounded-full px-4 py-2 inline-flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <p className="text-green-300 text-sm font-medium">
                        Successfully subscribed! Check your email for confirmation.
                      </p>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="mt-4 animate-fade-in-up">
                    <div className="bg-red-500/20 backdrop-blur-sm border border-red-500/50 rounded-full px-4 py-2 inline-flex items-center gap-2">
                      <XCircle className="w-5 h-5 text-red-400" />
                      <p className="text-red-300 text-sm font-medium">
                        Please enter a valid email address.
                      </p>
                    </div>
                  </div>
                )}
              </form>

              {/* Trust Indicators */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="flex flex-wrap justify-center gap-8 text-center">
                  <div>
                    <p className="text-2xl font-bold text-white">50,000+</p>
                    <p className="text-xs text-gray-400">Active Subscribers</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">98%</p>
                    <p className="text-xs text-gray-400">Satisfaction Rate</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">30%</p>
                    <p className="text-xs text-gray-400">Average Savings</p>
                  </div>
                </div>
                
                <p className="text-center text-xs text-gray-500 mt-6">
                  We respect your privacy. Unsubscribe at any time. No spam, ever.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes ping-slow {
          0% {
            transform: scale(0.95);
            opacity: 0.5;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }
        
        @keyframes float-particle {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0;
          }
          50% {
            transform: translateY(-100px) translateX(50px);
            opacity: 0.5;
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-ping-slow {
          animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        
        .animate-float-particle {
          animation: float-particle 15s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  )
}
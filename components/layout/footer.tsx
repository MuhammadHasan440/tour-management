// components/layout/footer.tsx
'use client'

import Link from 'next/link'
import { 
  Globe, 
  Mail, 
  Phone, 
  Clock, 
  Award, 
  Shield, 
  CreditCard, 
  Headphones,
} from 'lucide-react'
import { useState } from 'react'

export function Footer() {
  const currentYear = new Date().getFullYear()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const footerLinks = {
    company: [
      { id: 'about', label: 'About Us', href: '/about' },
      { id: 'blog', label: 'Blog', href: '/blog' },
      { id: 'careers', label: 'Careers', href: '/careers' },
      { id: 'press', label: 'Press', href: '/press' },
    ],
    support: [
      { id: 'contact', label: 'Contact', href: '/contact' },
      { id: 'faq', label: 'FAQ', href: '/contact#faq' },
      { id: 'help-center', label: 'Help Center', href: '/help' },
      { id: 'booking-changes', label: 'Booking Changes', href: '/booking-policy' },
    ],
    policies: [
      { id: 'privacy', label: 'Privacy Policy', href: '/privacy' },
      { id: 'terms', label: 'Terms of Service', href: '/terms' },
      { id: 'cancellation', label: 'Cancellation Policy', href: '/cancellation' },
      { id: 'cookies', label: 'Cookie Settings', href: '/cookies' },
    ],
  }

  const socialLinks = [
  { id: 'facebook', icon: '📘', href: 'https://facebook.com', label: 'Facebook', color: 'hover:text-blue-600' },
  { id: 'twitter', icon: '🐦', href: 'https://twitter.com', label: 'Twitter', color: 'hover:text-sky-500' },
  { id: 'instagram', icon: '📷', href: 'https://instagram.com', label: 'Instagram', color: 'hover:text-pink-600' },
  { id: 'youtube', icon: '📺', href: 'https://youtube.com', label: 'YouTube', color: 'hover:text-red-600' },
]

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <footer className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 border-t border-gray-200/20 dark:border-gray-800/20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 w-fit group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg blur opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                <div className="relative w-10 h-10 rounded-lg bg-gradient-to-r from-blue-600 to-teal-600 flex items-center justify-center text-white font-bold transition-transform group-hover:scale-105">
                  <Globe className="w-5 h-5" />
                </div>
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                ExploreWorld
              </span>
            </Link>
            
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Discover the world's most beautiful destinations with our premium tour packages. Creating unforgettable memories since 2009.
            </p>
            

          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors inline-flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-1.5 h-1.5 bg-blue-600 rounded-full transition-all duration-300"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors inline-flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-1.5 h-1.5 bg-blue-600 rounded-full transition-all duration-300"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Contact */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">Policies</h3>
            <ul className="space-y-3 mb-6">
              {footerLinks.policies.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors inline-flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-1.5 h-1.5 bg-blue-600 rounded-full transition-all duration-300"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Contact Info */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Phone className="w-4 h-4 text-blue-600" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Mail className="w-4 h-4 text-blue-600" />
                <span>info@exploreworld.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Clock className="w-4 h-4 text-blue-600" />
                <span>Mon-Fri: 9AM - 8PM EST</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="py-8 mb-8 border-t border-b border-gray-200/20 dark:border-gray-800/20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Get exclusive travel deals, tips, and inspiration delivered to your inbox.
              </p>
            </div>
            <div>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 dark:text-white"
                />
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-medium rounded-lg hover:shadow-lg transition-all hover:scale-105"
                >
                  Subscribe
                </button>
              </form>
              {subscribed && (
                <p className="mt-2 text-sm text-green-600 dark:text-green-400 animate-fade-in">
                  Thanks for subscribing! Check your email.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="flex items-center gap-3 p-3 bg-white/50 dark:bg-slate-800/50 rounded-xl">
            <Shield className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Secure Booking</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">SSL Encrypted</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white/50 dark:bg-slate-800/50 rounded-xl">
            <Award className="w-8 h-8 text-teal-600" />
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Best Price</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Price Match Guarantee</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white/50 dark:bg-slate-800/50 rounded-xl">
            <Headphones className="w-8 h-8 text-purple-600" />
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">24/7 Support</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Customer Care</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white/50 dark:bg-slate-800/50 rounded-xl">
            <CreditCard className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Flexible Payment</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Multiple Options</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-gray-200/20 dark:border-gray-800/20">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © {currentYear} ExploreWorld Tours. All rights reserved.
            </p>
            <div className="flex gap-4 text-xs text-gray-500 dark:text-gray-500">
              <Link href="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
              <Link href="/sitemap" className="hover:text-blue-600 transition-colors">Sitemap</Link>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
              Made with <span className="text-red-500 animate-pulse">❤️</span> for travelers
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </footer>
  )
}
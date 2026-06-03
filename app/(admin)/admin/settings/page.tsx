'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
import {
  Settings,
  Globe,
  Mail,
  Shield,
  Bell,
  CreditCard,
  Users,
  Package,
  MapPin,
  DollarSign,
  Clock,
  Calendar,
  Smartphone,
  Laptop,
  Moon,
  Sun,
  Lock,
  Key,
  Fingerprint,
  Database,
  Cloud,
  Server,
  Activity,
  BarChart3,
  TrendingUp,
  Award,
  Gift,
  Ticket,
  MessageCircle,
  FileText,
  Image,
  Video,
  Code,
  Eye,
  EyeOff,
  Save,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Plus,
  Trash2,
  Edit,
  Copy,
  Link as LinkIcon,
  Upload,
  Download,
  Share2
} from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'

interface SettingSection {
  id: string
  label: string
  icon: React.ReactNode
  description: string
}

export default function AdminSettingsPage() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [activeSection, setActiveSection] = useState('general')
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showApiKey, setShowApiKey] = useState(false)

  // General Settings
  const [generalSettings, setGeneralSettings] = useState({
    siteName: 'ExploreWorld Tours',
    siteTagline: 'Discover Your Next Adventure',
    siteEmail: 'info@exploreworld.com',
    supportEmail: 'support@exploreworld.com',
    phone: '+1 (555) 123-4567',
    address: '123 Travel Street, New York, NY 10001',
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    currency: 'USD',
    language: 'en'
  })

  // Payment Settings
  const [paymentSettings, setPaymentSettings] = useState({
    stripeEnabled: true,
    stripePublicKey: 'pk_test_...',
    stripeSecretKey: 'sk_test_...',
    paypalEnabled: true,
    paypalClientId: 'AYx...',
    paypalSecret: 'ELx...',
    bankTransferEnabled: true,
    bankName: 'Chase Bank',
    accountName: 'ExploreWorld Tours',
    accountNumber: '****1234',
    routingNumber: '****5678',
    currency: 'USD',
    taxRate: 8.875
  })

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    newBookingAlert: true,
    paymentReceivedAlert: true,
    cancellationAlert: true,
    reviewAlert: true,
    weeklyReport: true,
    marketingEmails: false
  })

  // SEO Settings
  const [seoSettings, setSeoSettings] = useState({
    metaTitle: 'ExploreWorld Tours - Premium Travel Experiences',
    metaDescription: 'Discover unforgettable travel experiences with ExploreWorld Tours. Explore exotic destinations, book premium tour packages, and create lasting memories.',
    metaKeywords: 'travel, tours, destinations, vacation, adventure, booking',
    googleAnalyticsId: 'UA-XXXXX-X',
    googleTagManagerId: 'GTM-XXXXX',
    facebookPixelId: '123456789',
    robotsTxt: 'User-agent: *\nAllow: /',
    sitemapUrl: 'https://exploreworld.com/sitemap.xml'
  })

  // Social Media Settings
  const [socialSettings, setSocialSettings] = useState({
    facebook: 'https://facebook.com/exploreworld',
    twitter: 'https://twitter.com/exploreworld',
    instagram: 'https://instagram.com/exploreworld',
    youtube: 'https://youtube.com/exploreworld',
    linkedin: 'https://linkedin.com/company/exploreworld',
    pinterest: 'https://pinterest.com/exploreworld'
  })

  // Email Settings
  const [emailSettings, setEmailSettings] = useState({
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    smtpUser: 'noreply@exploreworld.com',
    smtpPassword: '********',
    encryption: 'tls',
    fromEmail: 'noreply@exploreworld.com',
    fromName: 'ExploreWorld Tours'
  })

  // Security Settings
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    sessionTimeout: 30,
    maxLoginAttempts: 5,
    passwordPolicy: 'strong',
    requireEmailVerification: true,
    requireAdminApproval: false,
    ipWhitelist: '',
    allowedDomains: ''
  })

  const sections: SettingSection[] = [
    { id: 'general', label: 'General', icon: <Settings className="w-4 h-4" />, description: 'Basic site information and preferences' },
    { id: 'payment', label: 'Payment', icon: <CreditCard className="w-4 h-4" />, description: 'Payment gateway configuration' },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" />, description: 'Email and alert preferences' },
    { id: 'seo', label: 'SEO', icon: <TrendingUp className="w-4 h-4" />, description: 'Search engine optimization' },
    { id: 'social', label: 'Social Media', icon: <Share2 className="w-4 h-4" />, description: 'Social media integration' },
    { id: 'email', label: 'Email', icon: <Mail className="w-4 h-4" />, description: 'SMTP and email templates' },
    { id: 'security', label: 'Security', icon: <Shield className="w-4 h-4" />, description: 'Security and access control' }
  ]

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSaveSettings = () => {
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const handleTestConnection = (type: string) => {
    alert(`Testing ${type} connection...`)
  }

  if (!mounted) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-slate-950">
        <div className="w-64 bg-slate-950 animate-pulse"></div>
        <div className="flex-1 p-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-1/4"></div>
            <div className="h-96 bg-gray-200 dark:bg-slate-700 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-950 dark:to-slate-900">
      <AdminSidebar />

      <div className="flex-1 overflow-y-auto">
        <div className="p-6 md:p-8">
          <div className="space-y-6 md:space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                  <Settings className="w-8 h-8 text-blue-600" />
                  System Settings
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Configure your application settings and preferences
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleSaveSettings}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </div>

            {/* Success Message */}
            {saveSuccess && (
              <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-xl p-4 animate-fade-in">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <p className="text-green-800 dark:text-green-400 font-medium">Settings saved successfully!</p>
                </div>
              </div>
            )}

            {/* Settings Layout */}
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Sidebar Navigation */}
              <div className="lg:w-80 flex-shrink-0">
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden sticky top-6">
                  <div className="p-4 border-b border-gray-200 dark:border-slate-700">
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Settings Menu
                    </p>
                  </div>
                  <div className="p-2">
                    {sections.map((section) => {
                      const Icon = section.icon
                      return (
                        <button
                          key={section.id}
                          onClick={() => setActiveSection(section.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all mb-1 ${
                            activeSection === section.id
                              ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-md'
                              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
                          }`}
                        >
                          {Icon}
                          <div className="flex-1 text-left">
                            <p className="text-sm font-medium">{section.label}</p>
                            <p className="text-xs opacity-75">{section.description}</p>
                          </div>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1">
                {/* General Settings */}
                {activeSection === 'general' && (
                  <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                    <div className="p-6 border-b border-gray-200 dark:border-slate-700">
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <Globe className="w-5 h-5 text-blue-600" />
                        General Settings
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Basic site information and configuration</p>
                    </div>
                    <div className="p-6 space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Site Name
                          </label>
                          <input
                            type="text"
                            value={generalSettings.siteName}
                            onChange={(e) => setGeneralSettings({...generalSettings, siteName: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Site Tagline
                          </label>
                          <input
                            type="text"
                            value={generalSettings.siteTagline}
                            onChange={(e) => setGeneralSettings({...generalSettings, siteTagline: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Site Email
                          </label>
                          <input
                            type="email"
                            value={generalSettings.siteEmail}
                            onChange={(e) => setGeneralSettings({...generalSettings, siteEmail: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Support Email
                          </label>
                          <input
                            type="email"
                            value={generalSettings.supportEmail}
                            onChange={(e) => setGeneralSettings({...generalSettings, supportEmail: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            value={generalSettings.phone}
                            onChange={(e) => setGeneralSettings({...generalSettings, phone: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Address
                          </label>
                          <input
                            type="text"
                            value={generalSettings.address}
                            onChange={(e) => setGeneralSettings({...generalSettings, address: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Timezone
                          </label>
                          <select
                            value={generalSettings.timezone}
                            onChange={(e) => setGeneralSettings({...generalSettings, timezone: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          >
                            <option value="America/New_York">Eastern Time (EST)</option>
                            <option value="America/Chicago">Central Time (CST)</option>
                            <option value="America/Denver">Mountain Time (MST)</option>
                            <option value="America/Los_Angeles">Pacific Time (PST)</option>
                            <option value="Europe/London">GMT (London)</option>
                            <option value="Asia/Tokyo">JST (Tokyo)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Currency
                          </label>
                          <select
                            value={generalSettings.currency}
                            onChange={(e) => setGeneralSettings({...generalSettings, currency: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          >
                            <option value="USD">USD - US Dollar</option>
                            <option value="EUR">EUR - Euro</option>
                            <option value="GBP">GBP - British Pound</option>
                            <option value="CAD">CAD - Canadian Dollar</option>
                            <option value="AUD">AUD - Australian Dollar</option>
                            <option value="JPY">JPY - Japanese Yen</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Payment Settings */}
                {activeSection === 'payment' && (
                  <div className="space-y-6">
                    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                      <div className="p-6 border-b border-gray-200 dark:border-slate-700">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                          <CreditCard className="w-5 h-5 text-blue-600" />
                          Payment Gateways
                        </h2>
                      </div>
                      <div className="p-6 space-y-6">
                        {/* Stripe */}
                        <div className="border border-gray-200 dark:border-slate-700 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                <CreditCard className="w-5 h-5 text-purple-600" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">Stripe</h3>
                                <p className="text-sm text-gray-500">Accept credit card payments</p>
                              </div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={paymentSettings.stripeEnabled}
                                onChange={(e) => setPaymentSettings({...paymentSettings, stripeEnabled: e.target.checked})}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                            </label>
                          </div>
                          {paymentSettings.stripeEnabled && (
                            <div className="space-y-3 mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                  Publishable Key
                                </label>
                                <div className="relative">
                                  <input
                                    type={showApiKey ? 'text' : 'password'}
                                    value={paymentSettings.stripePublicKey}
                                    onChange={(e) => setPaymentSettings({...paymentSettings, stripePublicKey: e.target.value})}
                                    className="w-full px-4 py-2 pr-10 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                                  />
                                  <button
                                    onClick={() => setShowApiKey(!showApiKey)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                                  >
                                    {showApiKey ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                                  </button>
                                </div>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                  Secret Key
                                </label>
                                <div className="relative">
                                  <input
                                    type="password"
                                    value={paymentSettings.stripeSecretKey}
                                    onChange={(e) => setPaymentSettings({...paymentSettings, stripeSecretKey: e.target.value})}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                                  />
                                </div>
                              </div>
                              <button
                                onClick={() => handleTestConnection('Stripe')}
                                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                              >
                                Test Connection →
                              </button>
                            </div>
                          )}
                        </div>

                        {/* PayPal */}
                        <div className="border border-gray-200 dark:border-slate-700 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                <DollarSign className="w-5 h-5 text-blue-600" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">PayPal</h3>
                                <p className="text-sm text-gray-500">Accept PayPal payments</p>
                              </div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={paymentSettings.paypalEnabled}
                                onChange={(e) => setPaymentSettings({...paymentSettings, paypalEnabled: e.target.checked})}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                            </label>
                          </div>
                          {paymentSettings.paypalEnabled && (
                            <div className="space-y-3 mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                  Client ID
                                </label>
                                <input
                                  type="text"
                                  value={paymentSettings.paypalClientId}
                                  onChange={(e) => setPaymentSettings({...paymentSettings, paypalClientId: e.target.value})}
                                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                                />
                              </div>
                              <button
                                onClick={() => handleTestConnection('PayPal')}
                                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                              >
                                Test Connection →
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Tax Settings */}
                        <div className="border border-gray-200 dark:border-slate-700 rounded-lg p-4">
                          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Tax Settings</h3>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                              Tax Rate (%)
                            </label>
                            <input
                              type="number"
                              step="0.1"
                              value={paymentSettings.taxRate}
                              onChange={(e) => setPaymentSettings({...paymentSettings, taxRate: parseFloat(e.target.value)})}
                              className="w-40 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Notification Settings */}
                {activeSection === 'notifications' && (
                  <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                    <div className="p-6 border-b border-gray-200 dark:border-slate-700">
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <Bell className="w-5 h-5 text-blue-600" />
                        Notification Preferences
                      </h2>
                    </div>
                    <div className="divide-y divide-gray-200 dark:divide-slate-700">
                      {Object.entries(notificationSettings).map(([key, value]) => (
                        <div key={key} className="p-6 flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Receive {key.replace(/([A-Z])/g, ' $1').toLowerCase()} notifications
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={value}
                              onChange={() => setNotificationSettings({...notificationSettings, [key]: !value})}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SEO Settings */}
                {activeSection === 'seo' && (
                  <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                    <div className="p-6 border-b border-gray-200 dark:border-slate-700">
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                        SEO Configuration
                      </h2>
                    </div>
                    <div className="p-6 space-y-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Meta Title
                        </label>
                        <input
                          type="text"
                          value={seoSettings.metaTitle}
                          onChange={(e) => setSeoSettings({...seoSettings, metaTitle: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                        <p className="text-xs text-gray-500 mt-1">{seoSettings.metaTitle.length}/60 characters</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Meta Description
                        </label>
                        <textarea
                          value={seoSettings.metaDescription}
                          onChange={(e) => setSeoSettings({...seoSettings, metaDescription: e.target.value})}
                          rows={3}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                        <p className="text-xs text-gray-500 mt-1">{seoSettings.metaDescription.length}/160 characters</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Google Analytics ID
                        </label>
                        <input
                          type="text"
                          value={seoSettings.googleAnalyticsId}
                          onChange={(e) => setSeoSettings({...seoSettings, googleAnalyticsId: e.target.value})}
                          placeholder="UA-XXXXX-X"
                          className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>
                    </div>
                  </div>
                )}

              
                {/* Email Settings */}
                {activeSection === 'email' && (
                  <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                    <div className="p-6 border-b border-gray-200 dark:border-slate-700">
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <Mail className="w-5 h-5 text-blue-600" />
                        SMTP Configuration
                      </h2>
                    </div>
                    <div className="p-6 space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            SMTP Host
                          </label>
                          <input
                            type="text"
                            value={emailSettings.smtpHost}
                            onChange={(e) => setEmailSettings({...emailSettings, smtpHost: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            SMTP Port
                          </label>
                          <input
                            type="text"
                            value={emailSettings.smtpPort}
                            onChange={(e) => setEmailSettings({...emailSettings, smtpPort: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            SMTP Username
                          </label>
                          <input
                            type="text"
                            value={emailSettings.smtpUser}
                            onChange={(e) => setEmailSettings({...emailSettings, smtpUser: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            SMTP Password
                          </label>
                          <input
                            type="password"
                            value={emailSettings.smtpPassword}
                            onChange={(e) => setEmailSettings({...emailSettings, smtpPassword: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                      </div>
                      <div className="pt-4">
                        <button
                          onClick={() => handleTestConnection('SMTP')}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all"
                        >
                          Test Email Configuration
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Security Settings */}
                {activeSection === 'security' && (
                  <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                    <div className="p-6 border-b border-gray-200 dark:border-slate-700">
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <Shield className="w-5 h-5 text-blue-600" />
                        Security Settings
                      </h2>
                    </div>
                    <div className="p-6 space-y-5">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Require 2FA for admin accounts</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={securitySettings.twoFactorAuth}
                              onChange={(e) => setSecuritySettings({...securitySettings, twoFactorAuth: e.target.checked})}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Session Timeout (minutes)
                          </label>
                          <input
                            type="number"
                            value={securitySettings.sessionTimeout}
                            onChange={(e) => setSecuritySettings({...securitySettings, sessionTimeout: parseInt(e.target.value)})}
                            className="w-40 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Max Login Attempts
                          </label>
                          <input
                            type="number"
                            value={securitySettings.maxLoginAttempts}
                            onChange={(e) => setSecuritySettings({...securitySettings, maxLoginAttempts: parseInt(e.target.value)})}
                            className="w-40 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
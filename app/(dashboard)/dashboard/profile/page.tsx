'use client'

import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { User, Mail, Phone, MapPin, Calendar, Award, Edit2, Save, X, Globe, Flag, Heart, Camera, Sparkles, TrendingUp, Shield, CreditCard } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'

export default function ProfilePage() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    country: 'United States',
    city: 'New York',
    memberSince: 'January 2022',
    loyaltyPoints: 2500,
    totalSpent: '$8,500',
    toursCompleted: 5,
    bio: 'Passionate traveler who loves exploring new cultures and cuisines. Always seeking authentic experiences and hidden gems off the beaten path.',
    interests: ['Travel', 'Photography', 'Hiking', 'Food', 'Culture'],
    preferredCurrency: 'USD',
    language: 'English',
  })

  const [editData, setEditData] = useState(profile)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSave = () => {
    setProfile(editData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditData(profile)
    setIsEditing(false)
  }

  const handleChange = (field: string, value: string | string[]) => {
    setEditData({ ...editData, [field]: value })
  }

  const handleInterestsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const interestsArray = e.target.value.split(',').map(i => i.trim()).filter(i => i)
    handleChange('interests', interestsArray)
  }

  if (!mounted) return null

  const stats = [
    {
      label: 'Loyalty Points',
      value: profile.loyaltyPoints.toLocaleString(),
      icon: Award,
      gradient: 'from-amber-500 to-orange-500',
      bgGradient: 'from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20',
      iconBg: 'bg-amber-100 dark:bg-amber-900/30'
    },
    {
      label: 'Total Spent',
      value: profile.totalSpent,
      icon: TrendingUp,
      gradient: 'from-emerald-500 to-teal-500',
      bgGradient: 'from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20',
      iconBg: 'bg-emerald-100 dark:bg-emerald-900/30'
    },
    {
      label: 'Tours Completed',
      value: profile.toursCompleted,
      icon: Globe,
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20',
      iconBg: 'bg-purple-100 dark:bg-purple-900/30'
    },
    {
      label: 'Member Since',
      value: profile.memberSince,
      icon: Calendar,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20',
      iconBg: 'bg-blue-100 dark:bg-blue-900/30'
    },
  ]

  return (
    <>
      
      <DashboardLayout>
        <div className="space-y-6 md:space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-teal-600 flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                My Profile
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm md:text-base">
                Manage your account information and preferences
              </p>
            </div>
            <button
              onClick={() => (isEditing ? handleCancel() : setIsEditing(true))}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg transition-all font-medium ${
                isEditing 
                  ? 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                  : 'bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white shadow-md hover:shadow-lg'
              }`}
            >
              {isEditing ? (
                <>
                  <X className="w-4 h-4" />
                  <span>Cancel Editing</span>
                </>
              ) : (
                <>
                  <Edit2 className="w-4 h-4" />
                  <span>Edit Profile</span>
                </>
              )}
            </button>
          </div>

          {/* Profile Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
            {/* Cover Image */}
            <div className="relative h-32 md:h-40 bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-600">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
              </div>
              {isEditing && (
                <button className="absolute bottom-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-lg text-white hover:bg-white/30 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Profile Content */}
            <div className="px-4 md:px-8 py-6 md:py-8 relative">
              {/* Avatar */}
              <div className="flex flex-col md:flex-row md:items-end gap-4 mb-8 -mt-16">
                <div className="relative">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-blue-600 to-teal-600 rounded-2xl flex items-center justify-center text-white text-3xl md:text-4xl font-bold shadow-xl ring-4 ring-white dark:ring-slate-800">
                    {profile.firstName[0]}{profile.lastName[0]}
                  </div>
                  {isEditing && (
                    <button className="absolute bottom-2 right-2 p-1.5 bg-white dark:bg-slate-700 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-slate-600 transition-colors">
                      <Camera className="w-3 h-3 text-gray-600 dark:text-gray-400" />
                    </button>
                  )}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    {profile.firstName} {profile.lastName}
                  </h2>
                  <div className="flex flex-wrap items-center gap-3 mt-1">
                    <p className="text-gray-600 dark:text-gray-400 text-sm flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Member since {profile.memberSince}
                    </p>
                    <span className="text-gray-300 dark:text-gray-600 hidden md:inline">•</span>
                    <p className="text-gray-600 dark:text-gray-400 text-sm flex items-center gap-1">
                      <Shield className="w-3 h-3" />
                      Verified Member
                    </p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="space-y-6">
                {/* Bio Section */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Bio
                  </label>
                  {isEditing ? (
                    <textarea
                      value={editData.bio}
                      onChange={(e) => handleChange('bio', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                      placeholder="Tell us about yourself..."
                    />
                  ) : (
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{profile.bio}</p>
                  )}
                </div>

                {/* Personal Information */}
                <div className="border-t border-gray-200 dark:border-slate-700 pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-600" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        First Name
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editData.firstName}
                          onChange={(e) => handleChange('firstName', e.target.value)}
                          className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.firstName}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Last Name
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editData.lastName}
                          onChange={(e) => handleChange('lastName', e.target.value)}
                          className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.lastName}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        Email Address
                      </label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={editData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        Phone Number
                      </label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={editData.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.phone}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        Country
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editData.country}
                          onChange={(e) => handleChange('country', e.target.value)}
                          className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.country}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        City
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editData.city}
                          onChange={(e) => handleChange('city', e.target.value)}
                          className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.city}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Preferences */}
                <div className="border-t border-gray-200 dark:border-slate-700 pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-pink-600" />
                    Travel Preferences
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Interests (comma separated)
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editData.interests.join(', ')}
                          onChange={handleInterestsChange}
                          className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                          placeholder="Travel, Photography, Hiking, Food, Culture"
                        />
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {profile.interests.map((interest, idx) => (
                            <span key={idx} className="px-2 py-1 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm">
                              {interest}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Preferred Currency
                      </label>
                      {isEditing ? (
                        <select
                          value={editData.preferredCurrency}
                          onChange={(e) => handleChange('preferredCurrency', e.target.value)}
                          className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                        >
                          <option value="USD">USD - US Dollar</option>
                          <option value="EUR">EUR - Euro</option>
                          <option value="GBP">GBP - British Pound</option>
                          <option value="CAD">CAD - Canadian Dollar</option>
                          <option value="AUD">AUD - Australian Dollar</option>
                          <option value="JPY">JPY - Japanese Yen</option>
                        </select>
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.preferredCurrency}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Preferred Language
                      </label>
                      {isEditing ? (
                        <select
                          value={editData.language}
                          onChange={(e) => handleChange('language', e.target.value)}
                          className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                        >
                          <option value="English">English</option>
                          <option value="Spanish">Spanish</option>
                          <option value="French">French</option>
                          <option value="German">German</option>
                          <option value="Italian">Italian</option>
                          <option value="Japanese">Japanese</option>
                          <option value="Chinese">Chinese</option>
                        </select>
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">{profile.language}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Save Button */}
                {isEditing && (
                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleSave}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-xl transition-all font-medium shadow-md hover:shadow-lg"
                    >
                      <Save className="w-4 h-4" />
                      Save Changes
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div
                  key={idx}
                  className={`relative overflow-hidden rounded-xl p-5 bg-gradient-to-br ${stat.bgGradient} border border-gray-200 dark:border-slate-700 transition-all duration-300 hover:shadow-lg`}
                >
                  <div className="relative flex items-start justify-between">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs md:text-sm font-medium">
                        {stat.label}
                      </p>
                      <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-2">
                        {stat.value}
                      </p>
                    </div>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-md`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Account Settings Link */}
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-slate-800/50 dark:to-slate-800/50 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <Shield className="w-8 h-8 text-blue-600" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Account Security</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Manage your password and security settings</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-600 transition-colors text-sm font-medium">
                Security Settings →
              </button>
            </div>
          </div>
        </div>
      </DashboardLayout>
     
    </>
  )
}
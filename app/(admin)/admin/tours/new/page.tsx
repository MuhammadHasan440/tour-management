'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
import { 
  Package, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Copy,
  Star,
  MapPin,
  Clock,
  Users,
  DollarSign,
  Calendar,
  CheckCircle,
  XCircle,
  AlertCircle,
  RefreshCw,
  Download,
  Upload,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Image as ImageIcon,
  Tag,
  Globe,
  Award,
  Shield,
  Save,
  X,
  HelpCircle,
  Info,
  ChevronDown,
  Clock as ClockIcon,
  Calendar as CalendarIcon,
  User,
  Phone,
  Mail,
  MessageCircle,
  Heart,
  Camera,
  Video,
  FileText,
  Layers,
  Settings,
  Trash
} from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function AdminTourFormPage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState('basic')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    // Basic Information
    title: '',
    destination: '',
    description: '',
    shortDescription: '',
    category: '',
    tags: [] as string[],
    
    // Pricing & Duration
    price: '',
    discountPrice: '',
    duration: '',
    groupSize: { min: '', max: '' },
    
    // Media
    mainImage: '',
    gallery: [] as string[],
    videoUrl: '',
    
    // Itinerary
    itinerary: [{ day: 1, title: '', description: '', activities: [''] }],
    
    // Inclusions & Exclusions
    included: [''],
    excluded: [''],
    
    // Requirements
    requirements: [''],
    whatToBring: [''],
    
    // Additional Info
    difficulty: 'Easy',
    bestTime: '',
    languages: ['English'],
    meetingPoint: '',
    availableDates: [{ start: '', end: '', spots: '' }],
    
    // SEO
    seoTitle: '',
    seoDescription: '',
    seoKeywords: '',
  })

  const [images, setImages] = useState<File[]>([])
  const [imagePreviews, setImagePreviews] = useState<string[]>([])

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleItineraryChange = (index: number, field: string, value: any) => {
    const newItinerary = [...formData.itinerary]
    newItinerary[index] = { ...newItinerary[index], [field]: value }
    setFormData(prev => ({ ...prev, itinerary: newItinerary }))
  }

  const addItineraryDay = () => {
    setFormData(prev => ({
      ...prev,
      itinerary: [...prev.itinerary, { day: prev.itinerary.length + 1, title: '', description: '', activities: [''] }]
    }))
  }

  const removeItineraryDay = (index: number) => {
    if (formData.itinerary.length > 1) {
      const newItinerary = formData.itinerary.filter((_, i) => i !== index)
      setFormData(prev => ({ ...prev, itinerary: newItinerary }))
    }
  }

  const handleArrayChange = (field: string, index: number, value: string) => {
    const newArray = [...(formData[field as keyof typeof formData] as string[])]
    newArray[index] = value
    setFormData(prev => ({ ...prev, [field]: newArray }))
  }

  const addArrayItem = (field: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...(prev[field as keyof typeof prev] as string[]), '']
    }))
  }

  const removeArrayItem = (field: string, index: number) => {
    const newArray = [...(formData[field as keyof typeof formData] as string[])]
    newArray.splice(index, 1)
    setFormData(prev => ({ ...prev, [field]: newArray }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setImages([...images, ...files])
    
    files.forEach(file => {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreviews(prev => [...prev, reader.result as string])
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index))
    setImagePreviews(imagePreviews.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    console.log('Form Data:', formData)
    console.log('Images:', images)
    
    setIsSubmitting(false)
    router.push('/admin/tours')
  }

  const tabs = [
    { id: 'basic', label: 'Basic Info', icon: <Package className="w-4 h-4" /> },
    { id: 'pricing', label: 'Pricing & Duration', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'media', label: 'Media', icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'itinerary', label: 'Itinerary', icon: <CalendarIcon className="w-4 h-4" /> },
    { id: 'inclusions', label: 'Inclusions', icon: <CheckCircle className="w-4 h-4" /> },
    { id: 'requirements', label: 'Requirements', icon: <Shield className="w-4 h-4" /> },
    { id: 'seo', label: 'SEO', icon: <Settings className="w-4 h-4" /> },
  ]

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
                <div className="flex items-center gap-2 mb-2">
                  <Link href="/admin/tours" className="text-blue-600 dark:text-blue-400 hover:underline text-sm">
                    ← Back to Tours
                  </Link>
                </div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  Create New Tour
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Add a new tour package to your catalog
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => router.push('/admin/tours')}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Publish Tour
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Form Layout */}
            <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-6">
              {/* Main Form Content */}
              <div className="flex-1 space-y-6">
                {/* Tab Navigation */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                  <div className="flex flex-wrap gap-1 p-4 border-b border-gray-200 dark:border-slate-700">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          activeTab === tab.id
                            ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
                        }`}
                      >
                        {tab.icon}
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="p-6">
                    {/* Basic Information Tab */}
                    {activeTab === 'basic' && (
                      <div className="space-y-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Tour Title *
                          </label>
                          <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => handleInputChange('title', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="e.g., Bali Paradise Adventure"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Destination *
                          </label>
                          <input
                            type="text"
                            value={formData.destination}
                            onChange={(e) => handleInputChange('destination', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="e.g., Bali, Indonesia"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Short Description *
                          </label>
                          <textarea
                            value={formData.shortDescription}
                            onChange={(e) => handleInputChange('shortDescription', e.target.value)}
                            rows={2}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="Brief description for card view (max 150 characters)"
                            maxLength={150}
                            required
                          />
                          <p className="text-xs text-gray-500 mt-1">
                            {formData.shortDescription.length}/150 characters
                          </p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Full Description *
                          </label>
                          <textarea
                            value={formData.description}
                            onChange={(e) => handleInputChange('description', e.target.value)}
                            rows={6}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="Detailed description of the tour..."
                            required
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Category *
                            </label>
                            <select
                              value={formData.category}
                              onChange={(e) => handleInputChange('category', e.target.value)}
                              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                              required
                            >
                              <option value="">Select category</option>
                              <option value="Beach">Beach</option>
                              <option value="City">City</option>
                              <option value="Cultural">Cultural</option>
                              <option value="Adventure">Adventure</option>
                              <option value="Mountain">Mountain</option>
                              <option value="Safari">Safari</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Difficulty Level *
                            </label>
                            <select
                              value={formData.difficulty}
                              onChange={(e) => handleInputChange('difficulty', e.target.value)}
                              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                              required
                            >
                              <option value="Easy">Easy</option>
                              <option value="Moderate">Moderate</option>
                              <option value="Challenging">Challenging</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Tags (comma separated)
                          </label>
                          <input
                            type="text"
                            value={formData.tags.join(', ')}
                            onChange={(e) => handleInputChange('tags', e.target.value.split(',').map(t => t.trim()))}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="Adventure, Luxury, Family, Couples"
                          />
                        </div>
                      </div>
                    )}

                    {/* Pricing & Duration Tab */}
                    {activeTab === 'pricing' && (
                      <div className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Regular Price *
                            </label>
                            <div className="relative">
                              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="number"
                                value={formData.price}
                                onChange={(e) => handleInputChange('price', e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                                placeholder="0"
                                required
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Discount Price (Optional)
                            </label>
                            <div className="relative">
                              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="number"
                                value={formData.discountPrice}
                                onChange={(e) => handleInputChange('discountPrice', e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                                placeholder="0"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Duration (days) *
                            </label>
                            <div className="relative">
                              <ClockIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="number"
                                value={formData.duration}
                                onChange={(e) => handleInputChange('duration', e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                                placeholder="7"
                                required
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Best Time to Visit *
                            </label>
                            <input
                              type="text"
                              value={formData.bestTime}
                              onChange={(e) => handleInputChange('bestTime', e.target.value)}
                              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                              placeholder="April - October"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Group Size *
                          </label>
                          <div className="grid grid-cols-2 gap-4">
                            <input
                              type="number"
                              value={formData.groupSize.min}
                              onChange={(e) => handleInputChange('groupSize', { ...formData.groupSize, min: e.target.value })}
                              placeholder="Min"
                              className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                              required
                            />
                            <input
                              type="number"
                              value={formData.groupSize.max}
                              onChange={(e) => handleInputChange('groupSize', { ...formData.groupSize, max: e.target.value })}
                              placeholder="Max"
                              className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Languages Available
                          </label>
                          <select
                            multiple
                            value={formData.languages}
                            onChange={(e) => {
                              const values = Array.from(e.target.selectedOptions, option => option.value)
                              handleInputChange('languages', values)
                            }}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            size={4}
                          >
                            <option value="English">English</option>
                            <option value="Spanish">Spanish</option>
                            <option value="French">French</option>
                            <option value="German">German</option>
                            <option value="Italian">Italian</option>
                            <option value="Japanese">Japanese</option>
                            <option value="Chinese">Chinese</option>
                          </select>
                          <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple</p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Meeting Point
                          </label>
                          <input
                            type="text"
                            value={formData.meetingPoint}
                            onChange={(e) => handleInputChange('meetingPoint', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="Hotel lobby or specified location"
                          />
                        </div>
                      </div>
                    )}

                    {/* Media Tab */}
                    {activeTab === 'media' && (
                      <div className="space-y-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Main Image URL
                          </label>
                          <input
                            type="url"
                            value={formData.mainImage}
                            onChange={(e) => handleInputChange('mainImage', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="https://example.com/image.jpg"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Gallery Images
                          </label>
                          <div className="border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-lg p-6 text-center">
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              onChange={handleImageUpload}
                              className="hidden"
                              id="image-upload"
                            />
                            <label
                              htmlFor="image-upload"
                              className="cursor-pointer inline-flex flex-col items-center"
                            >
                              <Camera className="w-12 h-12 text-gray-400 mb-3" />
                              <p className="text-gray-600 dark:text-gray-400">Click to upload images</p>
                              <p className="text-xs text-gray-500 mt-1">PNG, JPG, JPEG up to 5MB</p>
                            </label>
                          </div>
                          
                          {/* Image Previews */}
                          {imagePreviews.length > 0 && (
                            <div className="grid grid-cols-4 gap-4 mt-4">
                              {imagePreviews.map((preview, idx) => (
                                <div key={idx} className="relative group">
                                  <img src={preview} alt={`Preview ${idx + 1}`} className="w-full h-24 object-cover rounded-lg" />
                                  <button
                                    type="button"
                                    onClick={() => removeImage(idx)}
                                    className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                  >
                                    <Trash className="w-3 h-3" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Video URL (YouTube/Vimeo)
                          </label>
                          <input
                            type="url"
                            value={formData.videoUrl}
                            onChange={(e) => handleInputChange('videoUrl', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="https://youtube.com/watch?v=..."
                          />
                        </div>
                      </div>
                    )}

                    {/* Itinerary Tab */}
                    {activeTab === 'itinerary' && (
                      <div className="space-y-5">
                        {formData.itinerary.map((day, idx) => (
                          <div key={idx} className="border border-gray-200 dark:border-slate-700 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-4">
                              <h3 className="font-semibold text-gray-900 dark:text-white">Day {day.day}</h3>
                              {formData.itinerary.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => removeItineraryDay(idx)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                            <div className="space-y-3">
                              <input
                                type="text"
                                value={day.title}
                                onChange={(e) => handleItineraryChange(idx, 'title', e.target.value)}
                                placeholder="Day title (e.g., Arrival in Bali)"
                                className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                              />
                              <textarea
                                value={day.description}
                                onChange={(e) => handleItineraryChange(idx, 'description', e.target.value)}
                                rows={3}
                                placeholder="Day description and activities"
                                className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                              />
                            </div>
                          </div>
                        ))}
                        
                        <button
                          type="button"
                          onClick={addItineraryDay}
                          className="w-full py-3 border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-lg text-gray-600 dark:text-gray-400 hover:border-blue-600 hover:text-blue-600 transition-all"
                        >
                          + Add Day
                        </button>
                      </div>
                    )}

                    {/* Inclusions Tab */}
                    {activeTab === 'inclusions' && (
                      <div className="space-y-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Included Services
                          </label>
                          {formData.included.map((item, idx) => (
                            <div key={idx} className="flex gap-2 mb-2">
                              <input
                                type="text"
                                value={item}
                                onChange={(e) => handleArrayChange('included', idx, e.target.value)}
                                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                                placeholder="e.g., Hotel accommodation"
                              />
                              <button
                                type="button"
                                onClick={() => removeArrayItem('included', idx)}
                                className="px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors"
                              >
                                <Trash className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => addArrayItem('included')}
                            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                          >
                            + Add Item
                          </button>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Excluded Services
                          </label>
                          {formData.excluded.map((item, idx) => (
                            <div key={idx} className="flex gap-2 mb-2">
                              <input
                                type="text"
                                value={item}
                                onChange={(e) => handleArrayChange('excluded', idx, e.target.value)}
                                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                                placeholder="e.g., International flights"
                              />
                              <button
                                type="button"
                                onClick={() => removeArrayItem('excluded', idx)}
                                className="px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors"
                              >
                                <Trash className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => addArrayItem('excluded')}
                            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                          >
                            + Add Item
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Requirements Tab */}
                    {activeTab === 'requirements' && (
                      <div className="space-y-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Requirements
                          </label>
                          {formData.requirements.map((item, idx) => (
                            <div key={idx} className="flex gap-2 mb-2">
                              <input
                                type="text"
                                value={item}
                                onChange={(e) => handleArrayChange('requirements', idx, e.target.value)}
                                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                                placeholder="e.g., Valid passport"
                              />
                              <button
                                type="button"
                                onClick={() => removeArrayItem('requirements', idx)}
                                className="px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors"
                              >
                                <Trash className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => addArrayItem('requirements')}
                            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                          >
                            + Add Requirement
                          </button>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            What to Bring
                          </label>
                          {formData.whatToBring.map((item, idx) => (
                            <div key={idx} className="flex gap-2 mb-2">
                              <input
                                type="text"
                                value={item}
                                onChange={(e) => handleArrayChange('whatToBring', idx, e.target.value)}
                                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                                placeholder="e.g., Comfortable shoes"
                              />
                              <button
                                type="button"
                                onClick={() => removeArrayItem('whatToBring', idx)}
                                className="px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors"
                              >
                                <Trash className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => addArrayItem('whatToBring')}
                            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                          >
                            + Add Item
                          </button>
                        </div>
                      </div>
                    )}

                    {/* SEO Tab */}
                    {activeTab === 'seo' && (
                      <div className="space-y-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            SEO Title
                          </label>
                          <input
                            type="text"
                            value={formData.seoTitle}
                            onChange={(e) => handleInputChange('seoTitle', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="Optimized title for search engines"
                          />
                          <p className="text-xs text-gray-500 mt-1">Recommended: 50-60 characters</p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            SEO Description
                          </label>
                          <textarea
                            value={formData.seoDescription}
                            onChange={(e) => handleInputChange('seoDescription', e.target.value)}
                            rows={3}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="Meta description for search results"
                          />
                          <p className="text-xs text-gray-500 mt-1">Recommended: 150-160 characters</p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            SEO Keywords
                          </label>
                          <input
                            type="text"
                            value={formData.seoKeywords}
                            onChange={(e) => handleInputChange('seoKeywords', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="tour, travel, adventure, vacation"
                          />
                          <p className="text-xs text-gray-500 mt-1">Comma-separated keywords</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Sidebar - Preview & Tips */}
              <div className="lg:w-80 space-y-6">
                {/* Preview Card */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 sticky top-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Eye className="w-4 h-4 text-blue-600" />
                    Live Preview
                  </h3>
                  
                  <div className="bg-gray-50 dark:bg-slate-900 rounded-lg overflow-hidden">
                    <div className="h-32 bg-gradient-to-r from-blue-600 to-teal-600"></div>
                    <div className="p-4">
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                        {formData.title || 'Tour Title'}
                      </h4>
                      <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 mb-2">
                        <MapPin className="w-3 h-3" />
                        {formData.destination || 'Destination'}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-lg font-bold text-blue-600">
                          ${formData.price || '0'}
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <ClockIcon className="w-3 h-3" />
                          {formData.duration || '0'} days
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Tips */}
                  <div className="mt-6 pt-6 border-t border-gray-200 dark:border-slate-700">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-blue-600" />
                      Quick Tips
                    </h4>
                    <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 text-green-500 mt-0.5" />
                        Use high-quality images for better engagement
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 text-green-500 mt-0.5" />
                        Add detailed itinerary to build trust
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 text-green-500 mt-0.5" />
                        Include clear pricing and inclusions
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 text-green-500 mt-0.5" />
                        Optimize SEO for better visibility
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
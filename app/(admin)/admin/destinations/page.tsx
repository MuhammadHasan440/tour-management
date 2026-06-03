'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
import { 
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
  Camera,
  Flag,
  Thermometer,
  Languages,
  Plane,
  Building,
  Heart,
  Coffee,
  Compass,
  Map as MapIcon,
  Navigation,
  Sun,
  Cloud,
  Umbrella,
  Wine,
  Camera as CameraIcon,
  Music,
  ShoppingBag,
  Utensils,
  Bed,
  Wifi,
  Car,
  Train
} from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface Destination {
  id: number
  name: string
  country: string
  region: string
  description: string
  image: string
  gallery: string[]
  rating: number
  tourCount: number
  popularAttractions: string[]
  bestTimeToVisit: string
  averageTemp: string
  currency: string
  language: string
  timezone: string
  visaRequired: boolean
  status: 'active' | 'inactive'
  featured: boolean
  coordinates: { lat: number; lng: number }
  tags: string[]
}

export default function AdminDestinationsPage() {
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedFeatured, setSelectedFeatured] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [destinationToDelete, setDestinationToDelete] = useState<Destination | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [imagePreviews, setImagePreviews] = useState<string[]>([])
  const itemsPerPage = 9

  // Destinations data
  const [destinations, setDestinations] = useState<Destination[]>([
    {
      id: 1,
      name: 'Bali',
      country: 'Indonesia',
      region: 'Southeast Asia',
      description: 'Island of the Gods with stunning beaches, rice terraces, and vibrant culture',
      image: 'https://images.unsplash.com/photo-1537225228614-b19960db-be5e-49c5-a14e-5c7fefaaab75?w=400&h=300&fit=crop',
      gallery: [],
      rating: 4.9,
      tourCount: 25,
      popularAttractions: ['Tanah Lot Temple', 'Ubud Monkey Forest', 'Rice Terraces', 'Kuta Beach'],
      bestTimeToVisit: 'April - October',
      averageTemp: '27°C',
      currency: 'IDR (Indonesian Rupiah)',
      language: 'Bahasa Indonesia, English',
      timezone: 'GMT+8',
      visaRequired: false,
      status: 'active',
      featured: true,
      coordinates: { lat: -8.4095, lng: 115.1889 },
      tags: ['Beach', 'Culture', 'Adventure']
    },
    {
      id: 2,
      name: 'Tokyo',
      country: 'Japan',
      region: 'East Asia',
      description: 'Futuristic metropolis blending tradition and innovation',
      image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=400&h=300&fit=crop',
      gallery: [],
      rating: 4.8,
      tourCount: 18,
      popularAttractions: ['Shibuya Crossing', 'Senso-ji Temple', 'Tokyo Tower', 'Akihabara'],
      bestTimeToVisit: 'March - May, September - November',
      averageTemp: '15°C',
      currency: 'JPY (Japanese Yen)',
      language: 'Japanese, English',
      timezone: 'GMT+9',
      visaRequired: true,
      status: 'active',
      featured: true,
      coordinates: { lat: 35.6762, lng: 139.6503 },
      tags: ['City', 'Culture', 'Food']
    },
    {
      id: 3,
      name: 'Paris',
      country: 'France',
      region: 'Europe',
      description: 'City of Love with iconic landmarks and romantic atmosphere',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop',
      gallery: [],
      rating: 4.7,
      tourCount: 32,
      popularAttractions: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame', 'Champs-Élysées'],
      bestTimeToVisit: 'April - June, September - October',
      averageTemp: '12°C',
      currency: 'EUR (Euro)',
      language: 'French, English',
      timezone: 'GMT+1',
      visaRequired: false,
      status: 'active',
      featured: true,
      coordinates: { lat: 48.8566, lng: 2.3522 },
      tags: ['Romance', 'Art', 'History']
    },
    {
      id: 4,
      name: 'New York',
      country: 'USA',
      region: 'North America',
      description: 'The Big Apple - never sleeps, always exciting',
      image: 'https://images.unsplash.com/photo-1493882957181-dff150f63fe8?w=400&h=300&fit=crop',
      gallery: [],
      rating: 4.6,
      tourCount: 20,
      popularAttractions: ['Times Square', 'Central Park', 'Statue of Liberty', 'Empire State Building'],
      bestTimeToVisit: 'April - June, September - November',
      averageTemp: '13°C',
      currency: 'USD (US Dollar)',
      language: 'English',
      timezone: 'GMT-5',
      visaRequired: true,
      status: 'active',
      featured: false,
      coordinates: { lat: 40.7128, lng: -74.0060 },
      tags: ['City', 'Nightlife', 'Culture']
    },
    {
      id: 5,
      name: 'Cape Town',
      country: 'South Africa',
      region: 'Africa',
      description: 'Where mountains meet the ocean',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      gallery: [],
      rating: 4.8,
      tourCount: 15,
      popularAttractions: ['Table Mountain', 'Robben Island', 'Cape of Good Hope', 'V&A Waterfront'],
      bestTimeToVisit: 'November - March',
      averageTemp: '18°C',
      currency: 'ZAR (South African Rand)',
      language: 'English, Afrikaans, Xhosa',
      timezone: 'GMT+2',
      visaRequired: false,
      status: 'active',
      featured: false,
      coordinates: { lat: -33.9249, lng: 18.4241 },
      tags: ['Adventure', 'Nature', 'Beach']
    },
    {
      id: 6,
      name: 'Sydney',
      country: 'Australia',
      region: 'Oceania',
      description: 'Harbour city with iconic opera house and beautiful beaches',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      gallery: [],
      rating: 4.7,
      tourCount: 22,
      popularAttractions: ['Sydney Opera House', 'Harbour Bridge', 'Bondi Beach', 'Darling Harbour'],
      bestTimeToVisit: 'September - November, March - May',
      averageTemp: '18°C',
      currency: 'AUD (Australian Dollar)',
      language: 'English',
      timezone: 'GMT+11',
      visaRequired: true,
      status: 'inactive',
      featured: false,
      coordinates: { lat: -33.8688, lng: 151.2093 },
      tags: ['Beach', 'City', 'Culture']
    },
  ])

  const regions = ['all', 'Southeast Asia', 'East Asia', 'Europe', 'North America', 'Africa', 'Oceania']

  const [formData, setFormData] = useState({
    name: '',
    country: '',
    region: '',
    description: '',
    popularAttractions: [''],
    bestTimeToVisit: '',
    averageTemp: '',
    currency: '',
    language: '',
    timezone: '',
    visaRequired: false,
    status: 'active',
    featured: false,
    tags: [''],
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  // Filter destinations
  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dest.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dest.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRegion = selectedRegion === 'all' || dest.region === selectedRegion
    const matchesStatus = selectedStatus === 'all' || dest.status === selectedStatus
    const matchesFeatured = selectedFeatured === 'all' || 
      (selectedFeatured === 'featured' && dest.featured) ||
      (selectedFeatured === 'not-featured' && !dest.featured)
    return matchesSearch && matchesRegion && matchesStatus && matchesFeatured
  })

  // Pagination
  const totalPages = Math.ceil(filteredDestinations.length / itemsPerPage)
  const paginatedDestinations = filteredDestinations.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleDeleteDestination = () => {
    if (destinationToDelete) {
      setDestinations(destinations.filter(dest => dest.id !== destinationToDelete.id))
      setShowDeleteModal(false)
      setDestinationToDelete(null)
    }
  }

  const handleAddDestination = () => {
    const newDestination: Destination = {
      id: Math.max(...destinations.map(d => d.id)) + 1,
      name: formData.name,
      country: formData.country,
      region: formData.region,
      description: formData.description,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      gallery: [],
      rating: 0,
      tourCount: 0,
      popularAttractions: formData.popularAttractions.filter(a => a),
      bestTimeToVisit: formData.bestTimeToVisit,
      averageTemp: formData.averageTemp,
      currency: formData.currency,
      language: formData.language,
      timezone: formData.timezone,
      visaRequired: formData.visaRequired,
      status: formData.status as 'active' | 'inactive',
      featured: formData.featured,
      coordinates: { lat: 0, lng: 0 },
      tags: formData.tags.filter(t => t),
    }
    setDestinations([...destinations, newDestination])
    setShowAddModal(false)
    resetForm()
  }

  const handleEditDestination = () => {
    if (selectedDestination) {
      setDestinations(destinations.map(dest => 
        dest.id === selectedDestination.id 
          ? { 
              ...dest, 
              name: formData.name,
              country: formData.country,
              region: formData.region,
              description: formData.description,
              popularAttractions: formData.popularAttractions.filter(a => a),
              bestTimeToVisit: formData.bestTimeToVisit,
              averageTemp: formData.averageTemp,
              currency: formData.currency,
              language: formData.language,
              timezone: formData.timezone,
              visaRequired: formData.visaRequired,
              status: formData.status as 'active' | 'inactive',
              featured: formData.featured,
              tags: formData.tags.filter(t => t),
            }
          : dest
      ))
      setShowEditModal(false)
      setSelectedDestination(null)
    }
  }

  const openEditModal = (destination: Destination) => {
    setSelectedDestination(destination)
    setFormData({
      name: destination.name,
      country: destination.country,
      region: destination.region,
      description: destination.description,
      popularAttractions: destination.popularAttractions,
      bestTimeToVisit: destination.bestTimeToVisit,
      averageTemp: destination.averageTemp,
      currency: destination.currency,
      language: destination.language,
      timezone: destination.timezone,
      visaRequired: destination.visaRequired,
      status: destination.status,
      featured: destination.featured,
      tags: destination.tags,
    })
    setShowEditModal(true)
  }

  const resetForm = () => {
    setFormData({
      name: '',
      country: '',
      region: '',
      description: '',
      popularAttractions: [''],
      bestTimeToVisit: '',
      averageTemp: '',
      currency: '',
      language: '',
      timezone: '',
      visaRequired: false,
      status: 'active',
      featured: false,
      tags: [''],
    })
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

  const toggleFeatured = (id: number) => {
    setDestinations(destinations.map(dest =>
      dest.id === id ? { ...dest, featured: !dest.featured } : dest
    ))
  }

  if (!mounted) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-slate-950">
        <div className="w-64 bg-slate-950 animate-pulse"></div>
        <div className="flex-1 p-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-1/4"></div>
            <div className="h-64 bg-gray-200 dark:bg-slate-700 rounded"></div>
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
                  <Globe className="w-8 h-8 text-blue-600" />
                  Destinations Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Manage travel destinations, attractions, and travel information
                </p>
              </div>
              <div className="flex gap-3">
                <div className="flex items-center gap-1 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                </div>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Add Destination
                </button>
              </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Total Destinations</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{destinations.length}</p>
                  </div>
                  <Globe className="w-8 h-8 text-blue-500 opacity-75" />
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Countries</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {new Set(destinations.map(d => d.country)).size}
                    </p>
                  </div>
                  <Flag className="w-8 h-8 text-green-500 opacity-75" />
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Featured</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {destinations.filter(d => d.featured).length}
                    </p>
                  </div>
                  <Star className="w-8 h-8 text-yellow-500 opacity-75" />
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Active</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {destinations.filter(d => d.status === 'active').length}
                    </p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-emerald-500 opacity-75" />
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search destinations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {regions.map(region => (
                    <option key={region} value={region}>
                      {region === 'all' ? 'All Regions' : region}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                <select
                  value={selectedFeatured}
                  onChange={(e) => setSelectedFeatured(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All</option>
                  <option value="featured">Featured Only</option>
                  <option value="not-featured">Not Featured</option>
                </select>
              </div>
            </div>

            {/* Destinations Grid/List */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedDestinations.map((destination) => (
                  <div
                    key={destination.id}
                    className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-all group"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={destination.image}
                        alt={destination.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      
                      {/* Featured Badge */}
                      {destination.featured && (
                        <div className="absolute top-4 left-4">
                          <span className="bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
                            <Star className="w-3 h-3" />
                            Featured
                          </span>
                        </div>
                      )}
                      
                      {/* Status Badge */}
                      <div className="absolute top-4 right-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          destination.status === 'active'
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-500 text-white'
                        }`}>
                          {destination.status}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                            {destination.name}
                          </h3>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <Flag className="w-3 h-3" />
                            {destination.country}
                          </p>
                        </div>
                        <div className="flex items-center gap-0.5">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                            {destination.rating}
                          </span>
                        </div>
                      </div>

                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                        {destination.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {destination.tags.slice(0, 3).map((tag, idx) => (
                          <span key={idx} className="text-xs bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-slate-700">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Plane className="w-3 h-3" />
                          <span>{destination.tourCount} tours</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleFeatured(destination.id)}
                            className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                            title={destination.featured ? "Remove featured" : "Make featured"}
                          >
                            <Star className={`w-4 h-4 ${destination.featured ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`} />
                          </button>
                          <button
                            onClick={() => openEditModal(destination)}
                            className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                          >
                            <Edit className="w-4 h-4 text-blue-500" />
                          </button>
                          <button
                            onClick={() => {
                              setDestinationToDelete(destination)
                              setShowDeleteModal(true)
                            }}
                            className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-slate-900/50">
                      <tr className="border-b border-gray-200 dark:border-slate-700">
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Destination</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Country</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Region</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Rating</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Tours</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                        <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                      {paginatedDestinations.map((destination) => (
                        <tr key={destination.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg overflow-hidden bg-gradient-to-br from-blue-600 to-teal-600">
                                <img src={destination.image} alt={destination.name} className="w-full h-full object-cover" />
                              </div>
                              <span className="font-medium text-gray-900 dark:text-white">{destination.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{destination.country}</td>
                          <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{destination.region}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-gray-900 dark:text-white">{destination.rating}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{destination.tourCount}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              destination.status === 'active'
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
                            }`}>
                              {destination.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => toggleFeatured(destination.id)}
                                className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                              >
                                <Star className={`w-4 h-4 ${destination.featured ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`} />
                              </button>
                              <button
                                onClick={() => openEditModal(destination)}
                                className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                              >
                                <Edit className="w-4 h-4 text-blue-500" />
                              </button>
                              <button
                                onClick={() => {
                                  setDestinationToDelete(destination)
                                  setShowDeleteModal(true)
                                }}
                                className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Empty State */}
            {filteredDestinations.length === 0 && (
              <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-xl">
                <Globe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No destinations found</h3>
                <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filters</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-gray-300 dark:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-lg font-medium transition-all ${
                        currentPage === page
                          ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white'
                          : 'border border-gray-300 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-gray-300 dark:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add/Edit Modal - Simplified for brevity, similar to categories modal */}
      {/* Delete Confirmation Modal */}
      {showDeleteModal && destinationToDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Delete Destination</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Are you sure you want to delete <strong className="text-gray-900 dark:text-white">{destinationToDelete.name}</strong>?
            </p>
            {destinationToDelete.tourCount > 0 && (
              <p className="text-sm text-orange-600 dark:text-orange-400 mb-4">
                Warning: This destination has {destinationToDelete.tourCount} tours associated with it.
              </p>
            )}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteDestination}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
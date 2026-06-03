'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
import {
 
  Video,
  File,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Eye,
  Edit,
  Trash2,
  Download,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Calendar,
  User,
  Tag,
  Globe,
  Image as ImageIcon,
  Video as VideoIcon,
  FileText,
  Folder,
  Upload,
  Plus,
  MoreVertical,
  Grid,
  List,
  Copy,
  Link as LinkIcon,
  Share2,
  FolderOpen,
  Archive,
  Trash,
  Settings,
  Loader
} from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'

interface MediaItem {
  id: number
  name: string
  type: 'image' | 'video' | 'document'
  url: string
  thumbnail: string
  size: string
  dimensions?: string
  duration?: string
  uploadedBy: string
  uploadedAt: string
  folder: string
  alt?: string
  caption?: string
  tags: string[]
  usageCount: number
}

export default function AdminMediaPage() {
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedFolder, setSelectedFolder] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const [currentPage, setCurrentPage] = useState(1)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showPreviewModal, setShowPreviewModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null)
  const [selectedItems, setSelectedItems] = useState<number[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const itemsPerPage = 12

  const [mediaItems, setMediaItems] = useState<MediaItem[]>([
    {
      id: 1,
      name: 'bali-beach-sunset.jpg',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1537225228614-b19960db-be5e-49c5-a14e-5c7fefaaab75?w=400&h=300&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1537225228614-b19960db-be5e-49c5-a14e-5c7fefaaab75?w=200&h=150&fit=crop',
      size: '2.4 MB',
      dimensions: '1920x1080',
      uploadedBy: 'Admin',
      uploadedAt: '2024-05-15',
      folder: 'Destinations',
      alt: 'Beautiful beach sunset in Bali',
      caption: 'Sunset at Bali beach',
      tags: ['bali', 'beach', 'sunset', 'travel'],
      usageCount: 5
    },
    {
      id: 2,
      name: 'tokyo-cityscape.jpg',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=400&h=300&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=200&h=150&fit=crop',
      size: '3.1 MB',
      dimensions: '1920x1080',
      uploadedBy: 'Admin',
      uploadedAt: '2024-05-14',
      folder: 'Destinations',
      alt: 'Tokyo city skyline at night',
      tags: ['tokyo', 'city', 'night', 'japan'],
      usageCount: 3
    },
    {
      id: 3,
      name: 'paris-eiffel-tower.jpg',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=200&h=150&fit=crop',
      size: '2.8 MB',
      dimensions: '1920x1080',
      uploadedBy: 'Admin',
      uploadedAt: '2024-05-13',
      folder: 'Destinations',
      alt: 'Eiffel Tower in Paris',
      tags: ['paris', 'eiffel', 'france'],
      usageCount: 8
    },
    {
      id: 4,
      name: 'swiss-alps.jpg',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=150&fit=crop',
      size: '3.5 MB',
      dimensions: '1920x1080',
      uploadedBy: 'Admin',
      uploadedAt: '2024-05-12',
      folder: 'Nature',
      alt: 'Beautiful Swiss Alps mountains',
      tags: ['swiss', 'alps', 'mountains', 'nature'],
      usageCount: 4
    },
    {
      id: 5,
      name: 'bali-uluwatu-temple.jpg',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=150&fit=crop',
      size: '2.9 MB',
      dimensions: '1920x1080',
      uploadedBy: 'Admin',
      uploadedAt: '2024-05-11',
      folder: 'Cultural',
      alt: 'Uluwatu Temple cliff',
      tags: ['bali', 'temple', 'culture'],
      usageCount: 2
    },
    {
      id: 6,
      name: 'tokyo-travel-guide.mp4',
      type: 'video',
      url: '#',
      thumbnail: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=200&h=150&fit=crop',
      size: '45.2 MB',
      duration: '3:24',
      uploadedBy: 'Admin',
      uploadedAt: '2024-05-10',
      folder: 'Videos',
      alt: 'Tokyo travel guide video',
      tags: ['tokyo', 'video', 'guide'],
      usageCount: 1
    },
  ])

  const folders = ['all', 'Destinations', 'Nature', 'Cultural', 'Videos', 'Documents', 'Logos']

  useEffect(() => {
    setMounted(true)
  }, [])

  const stats = {
    total: mediaItems.length,
    images: mediaItems.filter(m => m.type === 'image').length,
    videos: mediaItems.filter(m => m.type === 'video').length,
    documents: mediaItems.filter(m => m.type === 'document').length,
    totalSize: '158.9 MB',
    unused: mediaItems.filter(m => m.usageCount === 0).length,
  }

  const filteredMedia = mediaItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (item.alt && item.alt.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesType = selectedType === 'all' || item.type === selectedType
    const matchesFolder = selectedFolder === 'all' || item.folder === selectedFolder
    return matchesSearch && matchesType && matchesFolder
  })

  const sortedMedia = [...filteredMedia].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
      case 'name':
        return a.name.localeCompare(b.name)
      case 'size':
        return parseFloat(b.size) - parseFloat(a.size)
      case 'usage':
        return b.usageCount - a.usageCount
      default:
        return new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    }
  })

  const totalPages = Math.ceil(sortedMedia.length / itemsPerPage)
  const paginatedMedia = sortedMedia.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleDeleteMedia = () => {
    if (selectedMedia) {
      setMediaItems(mediaItems.filter(item => item.id !== selectedMedia.id))
      setShowDeleteModal(false)
      setSelectedMedia(null)
      setSelectedItems([])
    }
  }

  const handleBulkDelete = () => {
    setMediaItems(mediaItems.filter(item => !selectedItems.includes(item.id)))
    setSelectedItems([])
  }

  const toggleSelectItem = (id: number) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  const selectAll = () => {
    if (selectedItems.length === paginatedMedia.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(paginatedMedia.map(item => item.id))
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          
          // Add uploaded files to media library
          const newMedia = files.map((file, index) => ({
            id: mediaItems.length + index + 1,
            name: file.name,
            type: file.type.startsWith('image/') ? 'image' : file.type.startsWith('video/') ? 'video' : 'document',
            url: URL.createObjectURL(file),
            thumbnail: URL.createObjectURL(file),
            size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
            dimensions: 'Auto',
            uploadedBy: 'Admin',
            uploadedAt: new Date().toISOString().split('T')[0],
            folder: 'Uploads',
            tags: [],
            usageCount: 0
          }))
          
         
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image': return <ImageIcon className="w-8 h-8 text-blue-500" />
      case 'video': return <VideoIcon className="w-8 h-8 text-purple-500" />
      default: return <FileText className="w-8 h-8 text-gray-500" />
    }
  }

  const formatFileSize = (size: string) => size

  if (!mounted) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-slate-950">
        <div className="w-64 bg-slate-950 animate-pulse"></div>
        <div className="flex-1 p-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-1/4"></div>
            <div className="grid grid-cols-4 gap-6">
              {[1,2,3,4].map(i => (
                <div key={i} className="h-64 bg-gray-200 dark:bg-slate-700 rounded"></div>
              ))}
            </div>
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
                  <ImageIcon className="w-8 h-8 text-blue-600" />
                  Media Library
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Manage images, videos, and documents
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  <Upload className="w-4 h-4" />
                  Upload
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </div>

            {/* Upload Progress */}
            {isUploading && (
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Uploading...</span>
                  <span className="text-sm text-gray-500">{uploadProgress}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 to-teal-600 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Total</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
                <p className="text-xs text-gray-400">Files</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Images</p>
                <p className="text-xl font-bold text-blue-600">{stats.images}</p>
                <p className="text-xs text-gray-400">Photos</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Videos</p>
                <p className="text-xl font-bold text-purple-600">{stats.videos}</p>
                <p className="text-xs text-gray-400">Clips</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Documents</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.documents}</p>
                <p className="text-xs text-gray-400">Files</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Total Size</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats.totalSize}</p>
                <p className="text-xs text-gray-400">Storage</p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-gray-200 dark:border-slate-700">
                <p className="text-gray-500 dark:text-gray-400 text-xs">Unused</p>
                <p className="text-xl font-bold text-orange-600">{stats.unused}</p>
                <p className="text-xs text-gray-400">Files</p>
              </div>
            </div>

            {/* Bulk Actions Bar */}
            {selectedItems.length > 0 && (
              <div className="bg-blue-50 dark:bg-blue-950/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={selectAll}
                      className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      {selectedItems.length === paginatedMedia.length ? 'Deselect All' : 'Select All'}
                    </button>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {selectedItems.length} selected
                    </span>
                  </div>
                  <button
                    onClick={handleBulkDelete}
                    className="flex items-center gap-2 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all text-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Selected
                  </button>
                </div>
              </div>
            )}

            {/* Filters */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name, alt text, or tags..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Types</option>
                  <option value="image">Images</option>
                  <option value="video">Videos</option>
                  <option value="document">Documents</option>
                </select>
                <select
                  value={selectedFolder}
                  onChange={(e) => setSelectedFolder(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {folders.map(folder => (
                    <option key={folder} value={folder}>
                      {folder === 'all' ? 'All Folders' : folder}
                    </option>
                  ))}
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="date">Latest First</option>
                  <option value="name">Name A-Z</option>
                  <option value="size">Size</option>
                  <option value="usage">Most Used</option>
                </select>
                <div className="flex items-center gap-1 bg-gray-100 dark:bg-slate-700 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-slate-600 shadow-sm' : 'text-gray-500'}`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white dark:bg-slate-600 shadow-sm' : 'text-gray-500'}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Media Grid/List */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {paginatedMedia.map((item) => (
                  <div
                    key={item.id}
                    className={`group bg-white dark:bg-slate-800 rounded-xl shadow-sm border overflow-hidden hover:shadow-lg transition-all cursor-pointer ${
                      selectedItems.includes(item.id)
                        ? 'border-blue-500 ring-2 ring-blue-500'
                        : 'border-gray-200 dark:border-slate-700'
                    }`}
                    onClick={() => toggleSelectItem(item.id)}
                  >
                    <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-slate-900">
                      {item.type === 'image' ? (
                        <img
                          src={item.thumbnail}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          {getFileIcon(item.type)}
                        </div>
                      )}
                      <div className="absolute top-2 left-2">
                        <div className="flex gap-1">
                          {selectedItems.includes(item.id) && (
                            <CheckCircle className="w-5 h-5 text-blue-500 bg-white rounded-full" />
                          )}
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedMedia(item)
                            setShowPreviewModal(true)
                          }}
                          className="p-2 bg-white rounded-lg hover:bg-gray-100 transition"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedMedia(item)
                            setShowEditModal(true)
                          }}
                          className="p-2 bg-white rounded-lg hover:bg-gray-100 transition"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedMedia(item)
                            setShowDeleteModal(true)
                          }}
                          className="p-2 bg-white rounded-lg hover:bg-gray-100 transition"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.size} • {item.dimensions || item.duration}</p>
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
                        <th className="px-4 py-3 text-left">
                          <input
                            type="checkbox"
                            checked={selectedItems.length === paginatedMedia.length && paginatedMedia.length > 0}
                            onChange={selectAll}
                            className="rounded border-gray-300"
                          />
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">File</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Name</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Size</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Dimensions</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Uploaded</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Usage</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                      {paginatedMedia.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                          <td className="px-4 py-3">
                            <input
                              type="checkbox"
                              checked={selectedItems.includes(item.id)}
                              onChange={() => toggleSelectItem(item.id)}
                              className="rounded border-gray-300"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                              {item.type === 'image' ? (
                                <img src={item.thumbnail} alt={item.name} className="w-full h-full object-cover" />
                              ) : (
                                getFileIcon(item.type)
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</p>
                            <p className="text-xs text-gray-500">{item.folder}</p>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{item.size}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{item.dimensions || item.duration || '-'}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{item.uploadedAt}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{item.usageCount} uses</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => {
                                  setSelectedMedia(item)
                                  setShowPreviewModal(true)
                                }}
                                className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded"
                              >
                                <Eye className="w-4 h-4 text-blue-500" />
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedMedia(item)
                                  setShowEditModal(true)
                                }}
                                className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded"
                              >
                                <Edit className="w-4 h-4 text-green-500" />
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedMedia(item)
                                  setShowDeleteModal(true)
                                }}
                                className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded"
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
            {filteredMedia.length === 0 && (
              <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-xl">
                <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No media found</h3>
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
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((page) => (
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

      {/* Preview Modal */}
      {showPreviewModal && selectedMedia && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-slate-700 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">Preview: {selectedMedia.name}</h3>
              <button onClick={() => setShowPreviewModal(false)} className="p-1 hover:bg-gray-100 rounded-lg">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[70vh]">
              {selectedMedia.type === 'image' ? (
                <img src={selectedMedia.url} alt={selectedMedia.name} className="w-full rounded-lg" />
              ) : (
                <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                  <VideoIcon className="w-16 h-16 text-gray-400" />
                </div>
              )}
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-gray-500">File Name:</span> {selectedMedia.name}</div>
                <div><span className="text-gray-500">Size:</span> {selectedMedia.size}</div>
                {selectedMedia.dimensions && <div><span className="text-gray-500">Dimensions:</span> {selectedMedia.dimensions}</div>}
                <div><span className="text-gray-500">Uploaded:</span> {selectedMedia.uploadedAt}</div>
                <div><span className="text-gray-500">Folder:</span> {selectedMedia.folder}</div>
                <div><span className="text-gray-500">Usage Count:</span> {selectedMedia.usageCount} times</div>
                {selectedMedia.alt && <div className="col-span-2"><span className="text-gray-500">Alt Text:</span> {selectedMedia.alt}</div>}
                {selectedMedia.caption && <div className="col-span-2"><span className="text-gray-500">Caption:</span> {selectedMedia.caption}</div>}
                <div className="col-span-2">
                  <span className="text-gray-500">Tags:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedMedia.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 bg-gray-100 dark:bg-slate-700 rounded-full text-xs">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedMedia && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Delete File</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Are you sure you want to delete "<strong className="text-gray-900 dark:text-white">{selectedMedia.name}</strong>"?
            </p>
            <p className="text-sm text-red-600 dark:text-red-400 mb-4">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteMedia}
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
'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  LayoutDashboard, 
  Compass, 
  MapPin, 
  Settings, 
  LogOut, 
  Ticket, 
  Heart, 
  Bell, 
  CreditCard,
  User,
  Star,
  Calendar,
  Globe,
  Shield,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Menu
} from 'lucide-react'
import { useAuth } from '@/lib/hooks/useAuth'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
  badge?: number
}

interface DashboardSidebarProps {
  isAdmin?: boolean
  activePage?: string
}

export function DashboardSidebar({ isAdmin = false, activePage }: DashboardSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { logout } = useAuth()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await logout()
      router.push('/')
    } catch (error) {
      console.error('Logout failed:', error)
    } finally {
      setIsLoggingOut(false)
    }
  }

  const userNavItems: NavItem[] = [
    { label: 'Dashboard', href: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: 'My Bookings', href: '/dashboard/bookings', icon: <Ticket className="w-5 h-5" />, badge: 2 },
    { label: 'Saved Tours', href: '/dashboard/saved', icon: <Heart className="w-5 h-5" /> },
    { label: 'Profile', href: '/dashboard/profile', icon: <User className="w-5 h-5" /> },
    { label: 'Notifications', href: '/dashboard/notifications', icon: <Bell className="w-5 h-5" />, badge: 3 },
  ]

  const adminNavItems: NavItem[] = [
    { label: 'Dashboard', href: '/admin', icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: 'Tours', href: '/admin/tours', icon: <Compass className="w-5 h-5" /> },
    { label: 'Bookings', href: '/admin/bookings', icon: <Ticket className="w-5 h-5" />, badge: 5 },
    { label: 'Destinations', href: '/admin/destinations', icon: <MapPin className="w-5 h-5" /> },
    { label: 'Payments', href: '/admin/payments', icon: <CreditCard className="w-5 h-5" /> },
  ]

  const navItems = isAdmin ? adminNavItems : userNavItems

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="fixed top-20 left-4 z-50 lg:hidden bg-white dark:bg-slate-800 p-2 rounded-lg shadow-md border border-gray-200 dark:border-slate-700"
      >
        <Menu className="w-5 h-5 text-gray-700 dark:text-gray-300" />
      </button>

      {/* Backdrop for mobile */}
      {!isCollapsed && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}

      <aside 
        className={cn(
          "fixed lg:sticky top-0 h-screen bg-gradient-to-b from-slate-950 to-slate-900 border-r border-slate-800 flex flex-col transition-all duration-300 z-40",
          isCollapsed ? "w-0 lg:w-20 overflow-hidden" : "w-64",
          "lg:relative lg:translate-x-0"
        )}
        style={{ boxShadow: '0 0 20px rgba(0,0,0,0.3)' }}
      >
        {/* Collapse Toggle - Desktop */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-slate-800 border border-slate-700 rounded-full items-center justify-center hover:bg-slate-700 transition-colors z-50"
        >
          {isCollapsed ? <ChevronRight className="w-3 h-3 text-white" /> : <ChevronLeft className="w-3 h-3 text-white" />}
        </button>

        {/* Logo */}
        <div className={cn(
          "p-6 border-b border-slate-800 transition-all duration-300",
          isCollapsed && "lg:px-4"
        )}>
          <Link href={isAdmin ? '/admin' : '/dashboard'} className="flex items-center gap-3 text-white font-bold text-lg hover:opacity-80 transition-opacity group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-105 transition-transform">
              {isCollapsed ? <Globe className="w-5 h-5" /> : "EW"}
            </div>
            {!isCollapsed && <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">ExploreWorld</span>}
          </Link>
        </div>

        {/* User Info (when expanded) */}
        {!isCollapsed && (
          <div className="p-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center text-white font-bold">
                SJ
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium text-sm truncate">Sarah Johnson</p>
                <p className="text-slate-400 text-xs truncate">sarah@email.com</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs">
              <div className="flex-1 bg-blue-600/20 rounded-lg p-2 text-center">
                <p className="text-blue-400 font-semibold">Premium</p>
                <p className="text-slate-400 text-xs">Member</p>
              </div>
              <div className="flex-1 bg-teal-600/20 rounded-lg p-2 text-center">
                <p className="text-teal-400 font-semibold">2,450</p>
                <p className="text-slate-400 text-xs">Points</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <div className={cn("px-4 mb-2", isCollapsed && "lg:px-2")}>
            {!isCollapsed && (
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Main Menu
              </p>
            )}
            <div className="space-y-1">
              {navItems.map((item) => {
                const isActive = activePage 
                  ? activePage === item.label.toLowerCase().replace(/\s/g, '') 
                  : pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group relative',
                      isActive
                        ? 'bg-gradient-to-r from-blue-600/20 to-teal-600/20 text-blue-400 border border-blue-600/30 shadow-md'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    )}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <span className="flex-shrink-0">{item.icon}</span>
                    {!isCollapsed && <span className="font-medium text-sm">{item.label}</span>}
                    {item.badge && !isCollapsed && (
                      <span className="ml-auto bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                        {item.badge}
                      </span>
                    )}
                    {item.badge && isCollapsed && (
                      <span className="absolute top-0 right-0 w-2 h-2 bg-red-600 rounded-full"></span>
                    )}
                    {isActive && !isCollapsed && (
                      <div className="absolute left-0 w-1 h-8 bg-gradient-to-b from-blue-600 to-teal-600 rounded-full"></div>
                    )}
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Quick Stats Section */}
          {!isCollapsed && (
            <div className="px-4 mt-6">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Quick Stats
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Trips Completed</span>
                  <span className="text-white font-semibold">8</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-2/3 h-full bg-gradient-to-r from-blue-600 to-teal-600 rounded-full"></div>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400 mt-2">
                  <span>Countries Visited</span>
                  <span className="text-white font-semibold">12</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-1/2 h-full bg-gradient-to-r from-teal-600 to-emerald-600 rounded-full"></div>
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Settings & Logout */}
        <div className={cn("p-4 border-t border-slate-800 space-y-2", isCollapsed && "lg:px-2")}>
          <Link
            href={isAdmin ? '/admin/settings' : '/dashboard/settings'}
            className={cn(
              'flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200',
              pathname.includes('settings')
                ? 'bg-gradient-to-r from-blue-600/20 to-teal-600/20 text-blue-400 border border-blue-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            )}
            title={isCollapsed ? "Settings" : undefined}
          >
            <Settings className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && <span className="font-medium text-sm">Settings</span>}
          </Link>
          
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-red-900/20 transition-all duration-200 group",
              isLoggingOut && "opacity-50 cursor-not-allowed"
            )}
            title={isCollapsed ? "Logout" : undefined}
          >
            <LogOut className="w-5 h-5 flex-shrink-0 group-hover:rotate-12 transition-transform" />
            {!isCollapsed && (
              <span className="font-medium text-sm">
                {isLoggingOut ? "Logging out..." : "Logout"}
              </span>
            )}
          </button>

          {/* Version Info */}
          {!isCollapsed && (
            <div className="pt-4 mt-2 text-center">
              <p className="text-xs text-slate-500">Version 2.0.0</p>
              <p className="text-xs text-slate-600">© 2024 ExploreWorld</p>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
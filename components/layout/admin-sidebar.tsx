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
  Menu,
  BarChart3,
  Users,
  Package,
  DollarSign,
  ShoppingCart,
  TrendingUp,
  AlertCircle,
  FileText,
  MessageCircle,
  Image,
  Tag,
  Truck,
  Gift,
  Award,
  Zap,
  Activity,
  Database,
  Server,
  Lock,
  Eye,
  PlusCircle,
  Edit,
  Trash2,
  Search,
  CheckCircle,
  UserCheck,
  Clock,
  XCircle
} from 'lucide-react'
import { useAuth } from '@/lib/hooks/useAuth'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
  badge?: number
  subItems?: NavItem[]
}

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { logout } = useAuth()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['tours', 'bookings'])

  const toggleMenu = (menuName: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuName) 
        ? prev.filter(m => m !== menuName)
        : [...prev, menuName]
    )
  }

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

  const mainNavItems: NavItem[] = [
    { 
      label: 'Dashboard', 
      href: '/admin', 
      icon: <LayoutDashboard className="w-5 h-5" /> 
    },
    { 
      label: 'Analytics', 
      href: '/admin/analytics', 
      icon: <BarChart3 className="w-5 h-5" />,
      badge: 12
    },
  ]

  const tourNavItems: NavItem[] = [
    { 
      label: 'Tours', 
      href: '/admin/tours', 
      icon: <Package className="w-5 h-5" />,
      subItems: [
        { label: 'All Tours', href: '/admin/tours', icon: <Eye className="w-4 h-4" /> },
        { label: 'Add New Tour', href: '/admin/tours/new', icon: <PlusCircle className="w-4 h-4" /> },
        { label: 'Categories', href: '/admin/tours/categories', icon: <Tag className="w-4 h-4" /> },
        { label: 'Destinations', href: '/admin/destinations', icon: <MapPin className="w-4 h-4" /> },
      ]
    },
    { 
      label: 'Bookings', 
      href: '/admin/bookings', 
      icon: <Ticket className="w-5 h-5" />,
      badge: 5,
      subItems: [
        { label: 'All Bookings', href: '/admin/bookings', icon: <Eye className="w-4 h-4" /> },
        { label: 'Pending', href: '/admin/bookings/pending', icon: <Clock className="w-4 h-4" />, badge: 3 },
        { label: 'Confirmed', href: '/admin/bookings/confirmed', icon: <CheckCircle className="w-4 h-4" /> },
        { label: 'Completed', href: '/admin/bookings/completed', icon: <Award className="w-4 h-4" /> },
        { label: 'Cancelled', href: '/admin/bookings/cancelled', icon: <XCircle className="w-4 h-4" /> },
      ]
    },
    { 
      label: 'Payments', 
      href: '/admin/payments', 
      icon: <CreditCard className="w-5 h-5" />,
      subItems: [
        { label: 'All Transactions', href: '/admin/payments', icon: <DollarSign className="w-4 h-4" /> },
        { label: 'Refunds', href: '/admin/payments/refunds', icon: <AlertCircle className="w-4 h-4" /> },
        { label: 'Payouts', href: '/admin/payments/payouts', icon: <Truck className="w-4 h-4" /> },
      ]
    },
  ]

  const userNavItems: NavItem[] = [
    { 
      label: 'Users', 
      href: '/admin/users', 
      icon: <Users className="w-5 h-5" />,
      subItems: [
        { label: 'All Users', href: '/admin/users', icon: <Users className="w-4 h-4" /> },
        { label: 'Active Users', href: '/admin/users/active', icon: <UserCheck className="w-4 h-4" /> },
        { label: 'Admins', href: '/admin/users/admins', icon: <Shield className="w-4 h-4" /> },
        { label: 'Tour Operators', href: '/admin/users/operators', icon: <Compass className="w-4 h-4" /> },
      ]
    },
    { 
      label: 'Reviews', 
      href: '/admin/reviews', 
      icon: <Star className="w-5 h-5" />,
      badge: 8
    },
    { 
      label: 'Inquiries', 
      href: '/admin/inquiries', 
      icon: <MessageCircle className="w-5 h-5" />,
      badge: 15
    },
  ]

  const contentNavItems: NavItem[] = [
    { 
      label: 'Blog', 
      href: '/admin/blog', 
      icon: <FileText className="w-5 h-5" />,
      subItems: [
        { label: 'All Posts', href: '/admin/blog', icon: <FileText className="w-4 h-4" /> },
        { label: 'Add New Post', href: '/admin/blog/new', icon: <PlusCircle className="w-4 h-4" /> },
        { label: 'Categories', href: '/admin/blog/categories', icon: <Tag className="w-4 h-4" /> },
      ]
    },
    { 
      label: 'Media', 
      href: '/admin/media', 
      icon: <Image className="w-5 h-5" />,
      subItems: [
        { label: 'All Media', href: '/admin/media', icon: <Image className="w-4 h-4" /> },
        { label: 'Upload', href: '/admin/media/upload', icon: <PlusCircle className="w-4 h-4" /> },
      ]
    },
    { 
      label: 'Promotions', 
      href: '/admin/promotions', 
      icon: <Gift className="w-5 h-5" />,
      subItems: [
        { label: 'Active Promos', href: '/admin/promotions', icon: <Zap className="w-4 h-4" /> },
        { label: 'Coupons', href: '/admin/promotions/coupons', icon: <Tag className="w-4 h-4" /> },
        { label: 'Loyalty Program', href: '/admin/promotions/loyalty', icon: <Award className="w-4 h-4" /> },
      ]
    },
  ]

 

  const renderNavItem = (item: NavItem, depth = 0) => {
    const isActive = pathname === item.href || (item.subItems && item.subItems.some(sub => pathname === sub.href))
    const hasSubItems = item.subItems && item.subItems.length > 0
    const isExpanded = expandedMenus.includes(item.label.toLowerCase())

    return (
      <div key={item.href}>
        <button
          onClick={() => hasSubItems && toggleMenu(item.label.toLowerCase())}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group",
            !hasSubItems && "hover:bg-slate-800/50",
            isActive && !hasSubItems
              ? 'bg-gradient-to-r from-blue-600/20 to-teal-600/20 text-blue-400 border border-blue-600/30'
              : 'text-slate-400 hover:text-white',
            depth > 0 && "pl-10"
          )}
        >
          <Link 
            href={item.href}
            className="flex items-center gap-3 flex-1"
            onClick={(e) => hasSubItems && e.preventDefault()}
          >
            <span className="flex-shrink-0">{item.icon}</span>
            {!isCollapsed && (
              <>
                <span className="font-medium text-sm flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                    {item.badge}
                  </span>
                )}
                {hasSubItems && (
                  <ChevronRight className={cn(
                    "w-4 h-4 transition-transform duration-200",
                    isExpanded && "rotate-90"
                  )} />
                )}
              </>
            )}
          </Link>
        </button>

        {/* Sub Items */}
        {hasSubItems && isExpanded && !isCollapsed && (
          <div className="mt-1 ml-6 space-y-1">
            {item.subItems!.map(subItem => (
              <Link
                key={subItem.href}
                href={subItem.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200",
                  pathname === subItem.href
                    ? 'bg-gradient-to-r from-blue-600/20 to-teal-600/20 text-blue-400 border border-blue-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                )}
              >
                <span className="flex-shrink-0">{subItem.icon}</span>
                <span className="text-sm flex-1">{subItem.label}</span>
                {subItem.badge && (
                  <span className="bg-red-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                    {subItem.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="fixed top-20 left-4 z-50 lg:hidden bg-slate-800 p-2 rounded-lg shadow-md border border-slate-700"
      >
        <Menu className="w-5 h-5 text-white" />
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
          isCollapsed ? "w-0 lg:w-20 overflow-hidden" : "w-72",
          "lg:relative lg:translate-x-0"
        )}
        style={{ boxShadow: '0 0 30px rgba(0,0,0,0.3)' }}
      >
        {/* Collapse Toggle - Desktop */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex absolute -right-3 top-24 w-6 h-6 bg-slate-800 border border-slate-700 rounded-full items-center justify-center hover:bg-slate-700 transition-colors z-50"
        >
          {isCollapsed ? <ChevronRight className="w-3 h-3 text-white" /> : <ChevronLeft className="w-3 h-3 text-white" />}
        </button>

        {/* Logo */}
        <div className={cn(
          "p-6 border-b border-slate-800 transition-all duration-300",
          isCollapsed && "lg:px-4"
        )}>
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <Globe className="w-5 h-5 text-white" />
            </div>
            {!isCollapsed && (
              <div>
                <p className="text-white font-bold text-lg">ExploreWorld</p>
                <p className="text-blue-400 text-xs">Admin Panel</p>
              </div>
            )}
          </Link>
        </div>

        {/* Admin Stats Summary (when expanded) */}
        {!isCollapsed && (
          <div className="p-4 border-b border-slate-800">
            <div className="bg-slate-800/50 rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-400 text-xs">Today's Revenue</span>
                <TrendingUp className="w-3 h-3 text-green-400" />
              </div>
              <p className="text-white font-bold text-xl">$12,450</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-slate-500 text-xs">+18% from yesterday</span>
                <span className="text-green-400 text-xs">↑</span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 custom-scrollbar">
          {/* Main Section */}
          {!isCollapsed && (
            <div className="px-4 mb-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Main
              </p>
            </div>
          )}
          <div className="space-y-1">
            {mainNavItems.map(item => renderNavItem(item))}
          </div>

          {/* Tours & Bookings Section */}
          {!isCollapsed && (
            <div className="px-4 mt-6 mb-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Tours & Bookings
              </p>
            </div>
          )}
          <div className="space-y-1">
            {tourNavItems.map(item => renderNavItem(item))}
          </div>

          {/* Users & Content Section */}
          {!isCollapsed && (
            <div className="px-4 mt-6 mb-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Users & Content
              </p>
            </div>
          )}
          <div className="space-y-1">
            {userNavItems.map(item => renderNavItem(item))}
            {contentNavItems.map(item => renderNavItem(item))}
          </div>

       
        

          {/* Quick Actions - Desktop Collapsed */}
          {isCollapsed && (
            <div className="mt-6 pt-4 border-t border-slate-800">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center cursor-pointer hover:bg-slate-700 transition">
                  <Zap className="w-4 h-4 text-yellow-500" />
                </div>
                <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center cursor-pointer hover:bg-slate-700 transition">
                  <PlusCircle className="w-4 h-4 text-blue-500" />
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Footer Actions */}
        <div className={cn("p-4 border-t border-slate-800 space-y-2", isCollapsed && "lg:px-2")}>
          <Link
            href="/admin/settings"
            className={cn(
              "flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200",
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
              <p className="text-xs text-slate-500">Admin Version 2.0.0</p>
              <p className="text-xs text-slate-600">© 2024 ExploreWorld</p>
            </div>
          )}
        </div>
      </aside>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #1e293b;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #475569;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #64748b;
        }
      `}</style>
    </>
  )
}
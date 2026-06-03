'use client'

import { ReactNode } from 'react'
import { DashboardSidebar } from './dashboard-sidebar'

interface DashboardLayoutProps {
  children: ReactNode
  isAdmin?: boolean
}

export function DashboardLayout({ children, isAdmin = false }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-slate-950">
      <DashboardSidebar isAdmin={isAdmin} />
      <main className="flex-1 overflow-y-auto">
        <div className="h-full p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}

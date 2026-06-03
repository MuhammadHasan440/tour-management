'use client'

import { useEffect, useState, useCallback } from 'react'

export interface AuthUser {
  id: string
  name: string
  email: string
  role: 'user' | 'admin'
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const checkAuth = () => {
      const storedUser = localStorage.getItem('authUser')
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser)
          setUser(parsedUser)
          setIsAuthenticated(true)
        } catch {
          setUser(null)
          setIsAuthenticated(false)
        }
      }
      setIsLoading(false)
    }

    checkAuth()
  }, [])

  const login = useCallback((email: string, password: string) => {
    // Mock login with role-based authentication
    // Admin credentials: admin@exploreworld.com / Admin123
    let role: 'user' | 'admin' = 'user'
    let name = email.split('@')[0]
    let userId = '1'

    if (email === 'admin@exploreworld.com' && password === 'Admin123') {
      role = 'admin'
      name = 'Admin'
      userId = 'admin-001'
    } else if (email && password && password.length >= 6) {
      // Regular user login
      role = 'user'
      userId = 'user-' + Date.now()
    } else {
      return false
    }

    const mockUser: AuthUser = {
      id: userId,
      name,
      email,
      role,
    }
    localStorage.setItem('authUser', JSON.stringify(mockUser))
    setUser(mockUser)
    setIsAuthenticated(true)
    return true
  }, [])

  const register = useCallback((name: string, email: string, password: string) => {
    // Mock registration - in real app, this would hit an API
    if (name && email && password && password.length >= 6) {
      const mockUser: AuthUser = {
        id: 'user-' + Date.now(),
        name,
        email,
        role: 'user',
      }
      localStorage.setItem('authUser', JSON.stringify(mockUser))
      setUser(mockUser)
      setIsAuthenticated(true)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('authUser')
    setUser(null)
    setIsAuthenticated(false)
  }, [])

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    register,
    logout,
  }
}

'use client'

import React, { createContext, useContext, useState } from 'react'
import { Role } from '@/lib/types'

interface NavigationContextType {
  currentRole: Role
  setCurrentRole: (role: Role) => void
  currentPage: string
  setCurrentPage: (page: string) => void
  currentUser: string
  setCurrentUser: (userId: string) => void
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined)

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [currentRole, setCurrentRole] = useState<Role>('unauthenticated')
  const [currentPage, setCurrentPage] = useState('landing')
  const [currentUser, setCurrentUser] = useState('')

  return (
    <NavigationContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        currentPage,
        setCurrentPage,
        currentUser,
        setCurrentUser
      }}
    >
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation() {
  const context = useContext(NavigationContext)
  if (context === undefined) {
    throw new Error('useNavigation must be used within NavigationProvider')
  }
  return context
}

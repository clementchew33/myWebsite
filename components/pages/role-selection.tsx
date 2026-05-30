'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { mockUsers } from '@/lib/mock-data'
import { ChevronRight } from 'lucide-react'

interface RoleSelectionPageProps {
  onNavigate: (page: string, role: string, userId: string) => void
}

export default function RoleSelectionPage({ onNavigate }: RoleSelectionPageProps) {
  const roles = [
    {
      role: 'creator',
      title: 'Creator',
      description: 'Generate images and videos with verified consent from identity owners',
      user: mockUsers['user-1'],
      icon: '✨'
    },
    {
      role: 'identity-owner',
      title: 'Identity Owner',
      description: 'Manage your identity, set consent rules, and track approved generations',
      user: mockUsers['user-2'],
      icon: '🔐'
    },
    {
      role: 'moderator',
      title: 'Moderator',
      description: 'Review reports, manage cases, and ensure platform compliance',
      user: mockUsers['user-3'],
      icon: '⚖️'
    }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <button
            onClick={() => onNavigate('landing', 'unauthenticated', '')}
            className="text-sm text-primary hover:text-primary/80 flex items-center gap-1"
          >
            ← Back
          </button>
          <span className="font-bold text-xl text-foreground">SafeGen</span>
          <div className="w-20" />
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Title */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Welcome to SafeGen</h1>
          <p className="text-xl text-muted-foreground">Select your role to continue</p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((item) => (
            <div
              key={item.role}
              className="group border border-border rounded-xl bg-card hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10 cursor-pointer overflow-hidden"
              onClick={() => onNavigate(`${item.role === 'identity-owner' ? 'identity-dashboard' : item.role === 'moderator' ? 'moderator-dashboard' : 'creator-dashboard'}`, item.role, item.user.id)}
            >
              {/* Header with icon and title */}
              <div className="p-6 border-b border-border bg-primary/5 group-hover:bg-primary/10 transition-colors">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h2 className="text-2xl font-bold text-foreground">{item.title}</h2>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <p className="text-foreground leading-relaxed">{item.description}</p>

                {/* User info */}
                <div className="bg-background rounded-lg p-3 border border-border/50">
                  <div className="text-sm text-muted-foreground mb-1">Demo User</div>
                  <div className="font-semibold text-foreground">{item.user.name}</div>
                  <div className="text-xs text-muted-foreground">{item.user.email}</div>
                </div>

                {/* Select button */}
                <Button
                  onClick={() => onNavigate(`${item.role === 'identity-owner' ? 'identity-dashboard' : item.role === 'moderator' ? 'moderator-dashboard' : 'creator-dashboard'}`, item.role, item.user.id)}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 group-hover:gap-2"
                >
                  Select Role
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Info banner */}
        <div className="mt-12 bg-info/10 border border-info/20 rounded-lg p-6 text-center">
          <p className="text-sm text-muted-foreground">
            This is a demonstration with simulated data. All generated requests and reports are mock data for UI/UX purposes.
          </p>
        </div>
      </div>
    </main>
  )
}

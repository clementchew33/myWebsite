'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { mockUsers, mockApprovedGenerations, mockConsentRules } from '@/lib/mock-data'
import { Plus, LogOut } from 'lucide-react'

interface IdentityOwnerDashboardProps {
  userId: string
  onNavigate: (page: string) => void
}

export default function IdentityOwnerDashboard({ userId, onNavigate }: IdentityOwnerDashboardProps) {
  const user = mockUsers['user-2']
  const stats = [
    { label: 'Consent Rules', value: mockConsentRules.length },
    { label: 'Approved Generations', value: mockApprovedGenerations.length },
    { label: 'Active Consents', value: mockApprovedGenerations.length },
    { label: 'Expired Consents', value: 0 }
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <h1 className="font-bold text-xl text-sidebar-foreground">SafeGen</h1>
        </div>
        <nav className="p-4 space-y-2">
          <button className="w-full text-left px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium">
            Dashboard
          </button>
          <button
            onClick={() => onNavigate('consent-vault')}
            className="w-full text-left px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            Consent Vault
          </button>
          <button
            onClick={() => onNavigate('approved-generations')}
            className="w-full text-left px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            Approved Generations
          </button>
        </nav>

        {/* Back to Role Selection */}
        <div className="mt-auto p-4 border-t border-sidebar-border">
          <button
            onClick={() => onNavigate('role-selection')}
            className="w-full px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <LogOut className="w-4 h-4" />
            Back to Roles
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="ml-64">
        <header className="border-b border-border bg-background sticky top-0 z-40">
          <div className="px-8 py-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Identity Owner Dashboard</h2>
              <p className="text-muted-foreground">Welcome, {user.name} 👋</p>
            </div>
          </div>
        </header>

        <div className="p-8 space-y-8">
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            {stats.map(stat => (
              <div key={stat.label} className="border border-border rounded-lg bg-card p-4">
                <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Recent Generations */}
          <div className="border border-border rounded-lg bg-card overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-background flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Recent Approved Generations</h3>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onNavigate('approved-generations')}
                className="text-xs"
              >
                View All
              </Button>
            </div>

            <div className="divide-y divide-border">
              {mockApprovedGenerations.slice(0, 3).map(gen => (
                <div key={gen.id} className="px-6 py-4 hover:bg-background/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-foreground mb-1">{gen.contentPreview}</div>
                      <div className="text-sm text-muted-foreground">
                        Duration: {gen.duration}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onNavigate('ai-label')}
                    >
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Consent Rules */}
          <div className="border border-border rounded-lg bg-card overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-background">
              <h3 className="font-semibold text-foreground">Your Consent Rules</h3>
            </div>

            <div className="divide-y divide-border">
              {mockConsentRules.map(rule => (
                <div
                  key={rule.id}
                  className="px-6 py-4 hover:bg-background/50 transition-colors cursor-pointer"
                  onClick={() => onNavigate('consent-rule-detail')}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground mb-1">{rule.title}</h4>
                      <p className="text-sm text-muted-foreground">{rule.description}</p>
                    </div>
                    <Button size="sm" variant="ghost">Details</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

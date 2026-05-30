'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { mockGenerationRequests, mockUsers } from '@/lib/mock-data'
import { GenerationStatus } from '@/lib/types'
import { CheckCircle, AlertCircle, Clock, Plus, LogOut } from 'lucide-react'

interface CreatorDashboardProps {
  userId: string
  onNavigate: (page: string) => void
  onSelectRequest: (id: string) => void
}

export default function CreatorDashboard({ userId, onNavigate, onSelectRequest }: CreatorDashboardProps) {
  const user = mockUsers['user-1']
  const userRequests = mockGenerationRequests.filter(r => r.creatorId === userId)

  const stats = [
    { label: 'Total Requests', value: userRequests.length },
    { label: 'Approved', value: userRequests.filter(r => r.status === 'approved').length },
    { label: 'Blocked', value: userRequests.filter(r => r.status === 'blocked').length },
    { label: 'Pending', value: userRequests.filter(r => r.status === 'pending').length }
  ]

  const getStatusIcon = (status: GenerationStatus) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-accent" />
      case 'blocked':
        return <AlertCircle className="w-5 h-5 text-destructive" />
      case 'pending':
        return <Clock className="w-5 h-5 text-warning" />
      default:
        return null
    }
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <div className="fixed left-0 top-0 w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <h1 className="font-bold text-xl text-sidebar-foreground">SafeGen</h1>
        </div>
        <nav className="p-4 space-y-2">
          <button className="w-full text-left px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium">
            Dashboard
          </button>
          <button
            onClick={() => onNavigate('new-generation')}
            className="w-full text-left px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            New Generation
          </button>
          <button
            onClick={() => onNavigate('audit-log')}
            className="w-full text-left px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            Audit Log
          </button>
        </nav>

        {/* Back to Role Selection */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-sidebar-border">
          <button
            onClick={() => onNavigate('role-selection')}
            className="w-full px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <LogOut className="w-4 h-4" />
            Back to Roles
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64">
        {/* Header */}
        <header className="border-b border-border bg-background sticky top-0 z-40">
          <div className="px-8 py-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Creator Dashboard</h2>
              <p className="text-muted-foreground">Welcome, {user.name} 👋</p>
            </div>
            <Button
              onClick={() => onNavigate('new-generation')}
              className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Generation
            </Button>
          </div>
        </header>

        {/* Content */}
        <div className="p-8 space-y-8">
          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-4">
            {stats.map(stat => (
              <div key={stat.label} className="border border-border rounded-lg bg-card p-4">
                <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="border border-border rounded-lg bg-card overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-background">
              <h3 className="font-semibold text-foreground">Recent Activity</h3>
            </div>

            {userRequests.length > 0 ? (
              <div className="divide-y divide-border">
                {userRequests.map(request => (
                  <div
                    key={request.id}
                    className="px-6 py-4 hover:bg-background/50 transition-colors cursor-pointer"
                    onClick={() => {
                      onSelectRequest(request.id)
                      if (request.status === 'blocked') {
                        onNavigate('blocked')
                      } else if (request.status === 'pending') {
                        onNavigate('scanning')
                      }
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          {getStatusIcon(request.status)}
                          <span className="font-medium text-foreground">{request.description}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{request.prompt}</p>
                        <div className="text-xs text-muted-foreground mt-2">
                          Request ID: {request.id}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground">
                          {new Date(request.submittedAt).toLocaleDateString()}
                        </div>
                        <div className="capitalize text-sm font-semibold mt-1">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            request.status === 'approved' ? 'bg-accent/20 text-accent' :
                            request.status === 'blocked' ? 'bg-destructive/20 text-destructive' :
                            'bg-warning/20 text-warning'
                          }`}>
                            {request.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-6 py-12 text-center">
                <p className="text-muted-foreground mb-4">No generation requests yet</p>
                <Button
                  onClick={() => onNavigate('new-generation')}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Create First Request
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

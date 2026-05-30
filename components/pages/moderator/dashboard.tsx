'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { mockUsers, mockReports } from '@/lib/mock-data'
import { AlertCircle, Clock, CheckCircle, LogOut } from 'lucide-react'

interface ModeratorDashboardProps {
  userId: string
  onNavigate: (page: string) => void
  onSelectReport: (id: string) => void
}

export default function ModeratorDashboard({ userId, onNavigate, onSelectReport }: ModeratorDashboardProps) {
  const user = mockUsers['user-3']
  const stats = [
    { label: 'New Reports', value: mockReports.filter(r => r.status === 'new').length },
    { label: 'Under Review', value: mockReports.filter(r => r.status === 'under-review').length },
    { label: 'Resolved', value: mockReports.filter(r => r.status === 'resolved').length },
    { label: 'Dismissed', value: mockReports.filter(r => r.status === 'dismissed').length }
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'new':
        return <AlertCircle className="w-5 h-5 text-warning" />
      case 'under-review':
        return <Clock className="w-5 h-5 text-info" />
      case 'resolved':
        return <CheckCircle className="w-5 h-5 text-accent" />
      default:
        return null
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="fixed left-0 top-0 w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <h1 className="font-bold text-xl text-sidebar-foreground">SafeGen</h1>
        </div>
        <nav className="p-4 space-y-2">
          <button className="w-full text-left px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium">
            Dashboard
          </button>
          <button
            onClick={() => onNavigate('victim-report')}
            className="w-full text-left px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            New Report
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

      <div className="ml-64">
        <header className="border-b border-border bg-background sticky top-0 z-40">
          <div className="px-8 py-6">
            <h2 className="text-2xl font-bold text-foreground">Moderator Dashboard</h2>
            <p className="text-muted-foreground">Welcome, {user.name} ⚖️</p>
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

          {/* Recent Reports */}
          <div className="border border-border rounded-lg bg-card overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-background">
              <h3 className="font-semibold text-foreground">Recent Reports</h3>
            </div>

            <div className="divide-y divide-border">
              {mockReports.map(report => (
                <div
                  key={report.id}
                  className="px-6 py-4 hover:bg-background/50 transition-colors cursor-pointer"
                  onClick={() => {
                    onSelectReport(report.id)
                    onNavigate('case-review')
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        {getStatusIcon(report.status)}
                        <span className="font-medium text-foreground">{report.reason}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{report.description}</p>
                      <div className="text-xs text-muted-foreground mt-2">
                        Report ID: {report.id} • {new Date(report.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`capitalize text-xs font-semibold px-2 py-1 rounded-full ${
                        report.status === 'resolved' ? 'bg-accent/20 text-accent' :
                        report.status === 'new' ? 'bg-warning/20 text-warning' :
                        'bg-info/20 text-info'
                      }`}>
                        {report.status}
                      </div>
                    </div>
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

'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { mockGenerationRequests } from '@/lib/mock-data'
import { ChevronLeft } from 'lucide-react'

interface AuditLogPageProps {
  userId: string
  onNavigate: (page: string) => void
}

export default function AuditLogPage({ userId, onNavigate }: AuditLogPageProps) {
  const auditLog = [
    { id: 'audit-1', action: 'Request Created', resource: 'req-3', timestamp: new Date('2026-05-21T10:30:00') },
    { id: 'audit-2', action: 'Risk Scan Initiated', resource: 'req-3', timestamp: new Date('2026-05-21T10:35:00') },
    { id: 'audit-3', action: 'Request Approved', resource: 'req-1', timestamp: new Date('2026-05-20T14:22:00') },
    { id: 'audit-4', action: 'Request Submitted', resource: 'req-2', timestamp: new Date('2026-05-19T09:15:00') },
    { id: 'audit-5', action: 'Risk Scan Completed', resource: 'req-2', timestamp: new Date('2026-05-19T09:18:00') },
    { id: 'audit-6', action: 'Request Blocked', resource: 'req-2', timestamp: new Date('2026-05-19T09:19:00') }
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-screen bg-sidebar border-r border-sidebar-border">
        <div className="p-6 border-b border-sidebar-border">
          <h1 className="font-bold text-xl text-sidebar-foreground">SafeGen</h1>
        </div>
        <nav className="p-4 space-y-2">
          <button
            onClick={() => onNavigate('creator-dashboard')}
            className="w-full text-left px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            Dashboard
          </button>
          <button
            onClick={() => onNavigate('new-generation')}
            className="w-full text-left px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            New Generation
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium">
            Audit Log
          </button>
        </nav>
      </div>

      {/* Main */}
      <div className="ml-64">
        <header className="border-b border-border bg-background sticky top-0 z-40">
          <div className="px-8 py-6 flex items-center gap-4">
            <button
              onClick={() => onNavigate('creator-dashboard')}
              className="p-2 hover:bg-background rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-primary" />
            </button>
            <h2 className="text-2xl font-bold text-foreground">Audit Log</h2>
          </div>
        </header>

        <div className="p-8">
          <div className="border border-border rounded-lg bg-card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-background">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Request ID</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Action</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Date & Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {auditLog.map(entry => (
                  <tr key={entry.id} className="hover:bg-background/50 transition-colors">
                    <td className="px-6 py-3 text-sm font-mono text-foreground">{entry.resource}</td>
                    <td className="px-6 py-3 text-sm text-foreground">{entry.action}</td>
                    <td className="px-6 py-3 text-sm text-muted-foreground">{entry.timestamp.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  )
}

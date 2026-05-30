'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'

interface VictimReportPageProps {
  onNavigate: (page: string) => void
}

export default function VictimReportPage({ onNavigate }: VictimReportPageProps) {
  const [reason, setReason] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = () => {
    if (reason && description) {
      onNavigate('moderator-dashboard')
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="fixed left-0 top-0 w-64 h-screen bg-sidebar border-r border-sidebar-border">
        <div className="p-6 border-b border-sidebar-border">
          <h1 className="font-bold text-xl text-sidebar-foreground">SafeGen</h1>
        </div>
      </div>

      <div className="ml-64">
        <header className="border-b border-border bg-background sticky top-0 z-40">
          <div className="px-8 py-6 flex items-center gap-4">
            <button
              onClick={() => onNavigate('moderator-dashboard')}
              className="p-2 hover:bg-background rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-primary" />
            </button>
            <h2 className="text-2xl font-bold text-foreground">Report Suspicious Content</h2>
          </div>
        </header>

        <div className="p-8 max-w-2xl">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleSubmit() }}>
            <div className="space-y-3">
              <label htmlFor="reason" className="block text-sm font-semibold text-foreground">Reason</label>
              <select
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-foreground"
              >
                <option value="">Select a reason...</option>
                <option value="Unauthorized use">Unauthorized use of likeness</option>
                <option value="Consent violation">Consent rule violation</option>
                <option value="Misuse">Identity misuse</option>
              </select>
            </div>

            <div className="space-y-3">
              <label htmlFor="description" className="block text-sm font-semibold text-foreground">Description</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue in detail..."
                rows={6}
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-foreground placeholder:text-muted-foreground resize-none"
              />
            </div>

            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => onNavigate('moderator-dashboard')}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!reason || !description}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              >
                Submit Report
              </Button>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}

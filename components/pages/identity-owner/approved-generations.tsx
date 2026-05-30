'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { mockApprovedGenerations } from '@/lib/mock-data'
import { ChevronLeft } from 'lucide-react'

interface ApprovedGenerationsPageProps {
  onNavigate: (page: string) => void
}

export default function ApprovedGenerationsPage({ onNavigate }: ApprovedGenerationsPageProps) {
  return (
    <main className="min-h-screen bg-background">
      <div className="fixed left-0 top-0 w-64 h-screen bg-sidebar border-r border-sidebar-border">
        <div className="p-6 border-b border-sidebar-border">
          <h1 className="font-bold text-xl text-sidebar-foreground">SafeGen</h1>
        </div>
        <nav className="p-4 space-y-2">
          <button
            onClick={() => onNavigate('identity-dashboard')}
            className="w-full text-left px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            Dashboard
          </button>
          <button
            onClick={() => onNavigate('consent-vault')}
            className="w-full text-left px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            Consent Vault
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium">
            Approved Generations
          </button>
        </nav>
      </div>

      <div className="ml-64">
        <header className="border-b border-border bg-background sticky top-0 z-40">
          <div className="px-8 py-6 flex items-center gap-4">
            <button
              onClick={() => onNavigate('identity-dashboard')}
              className="p-2 hover:bg-background rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-primary" />
            </button>
            <h2 className="text-2xl font-bold text-foreground">Approved Generations</h2>
          </div>
        </header>

        <div className="p-8">
          <div className="grid md:grid-cols-2 gap-6">
            {mockApprovedGenerations.map(gen => (
              <div key={gen.id} className="border border-border rounded-lg bg-card p-6 hover:border-primary/50 transition-colors cursor-pointer" onClick={() => onNavigate('ai-label')}>
                <div className="text-4xl mb-4">{gen.contentPreview}</div>
                <h3 className="font-semibold text-foreground mb-2">Generation ID: {gen.id}</h3>
                <div className="space-y-3 text-sm mb-4">
                  <div>
                    <span className="text-muted-foreground">AI Model:</span>
                    <span className="ml-2 text-foreground">{gen.aiModel}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Valid Until:</span>
                    <span className="ml-2 text-foreground">{gen.duration}</span>
                  </div>
                </div>
                <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  View Details
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'

interface AILabelPageProps {
  onNavigate: (page: string) => void
}

export default function AILabelPage({ onNavigate }: AILabelPageProps) {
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
              onClick={() => onNavigate('approved-generations')}
              className="p-2 hover:bg-background rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-primary" />
            </button>
            <h2 className="text-2xl font-bold text-foreground">AI-Generated Content</h2>
          </div>
        </header>

        <div className="p-8 max-w-3xl">
          <div className="border border-border rounded-lg bg-card overflow-hidden">
            {/* Content Preview */}
            <div className="bg-background p-12 text-center">
              <div className="text-8xl">🖼️</div>
              <p className="text-muted-foreground mt-4">Professional Headshot</p>
            </div>

            {/* Provenance Information */}
            <div className="p-6 border-t border-border space-y-6">
              <div>
                <h3 className="font-semibold text-foreground mb-3">Provenance Information</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between pb-3 border-b border-border">
                    <span className="text-muted-foreground">Generated On:</span>
                    <span className="text-foreground">Apr 28, 2026, 10:02 AM</span>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-border">
                    <span className="text-muted-foreground">AI Model Used:</span>
                    <span className="text-foreground">SafeGen v2.1</span>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-border">
                    <span className="text-muted-foreground">Content ID:</span>
                    <span className="text-foreground font-mono">CONT-0001</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Identity Owner:</span>
                    <span className="text-foreground">Jordan Smith</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">Content Labels</h3>
                <div className="space-y-2">
                  <div className="inline-block bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">AI-Generated Content</div>
                  <div className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full ml-2">Identity-Based</div>
                  <div className="inline-block bg-purple-100 text-purple-800 text-xs px-3 py-1 rounded-full ml-2">Consent Verified</div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">Usage Restrictions</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-destructive"></span>
                    <span className="text-foreground">No commercial use</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-destructive"></span>
                    <span className="text-foreground">No political content</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-accent"></span>
                    <span className="text-foreground">Personal use allowed</span>
                  </li>
                </ul>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => onNavigate('approved-generations')}
              >
                Back to Approved Generations
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

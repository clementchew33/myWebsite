'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'

interface ConsentRuleDetailPageProps {
  ruleId: string
  onNavigate: (page: string) => void
}

export default function ConsentRuleDetailPage({ ruleId, onNavigate }: ConsentRuleDetailPageProps) {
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
              onClick={() => onNavigate('consent-vault')}
              className="p-2 hover:bg-background rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-primary" />
            </button>
            <h2 className="text-2xl font-bold text-foreground">Consent Rule Detail</h2>
          </div>
        </header>

        <div className="p-8 max-w-2xl">
          <div className="border border-border rounded-lg bg-card p-8 space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Personal Use Only</h3>
              <p className="text-muted-foreground">Content can only be used for personal, non-commercial purposes</p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Restrictions</h4>
              <ul className="space-y-2">
                {['No commercial use', 'No political content', 'No harmful depiction'].map((r, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <span className="w-2 h-2 rounded-full bg-destructive"></span>
                    <span className="text-foreground">{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Permitted Uses</h4>
              <ul className="space-y-2">
                {['Personal gallery', 'Private messaging', 'Educational purposes'].map((p, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <span className="w-2 h-2 rounded-full bg-accent"></span>
                    <span className="text-foreground">{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border pt-6">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => onNavigate('consent-vault')}
              >
                Back to Consent Vault
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

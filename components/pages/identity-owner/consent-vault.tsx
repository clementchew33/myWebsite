'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { mockConsentRules } from '@/lib/mock-data'
import { ChevronLeft } from 'lucide-react'

interface ConsentVaultPageProps {
  onNavigate: (page: string) => void
  onSelectRule: (id: string) => void
}

export default function ConsentVaultPage({ onNavigate, onSelectRule }: ConsentVaultPageProps) {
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
          <button className="w-full text-left px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium">
            Consent Vault
          </button>
          <button
            onClick={() => onNavigate('approved-generations')}
            className="w-full text-left px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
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
            <h2 className="text-2xl font-bold text-foreground">Consent Vault</h2>
          </div>
        </header>

        <div className="p-8">
          <div className="space-y-4">
            {mockConsentRules.map(rule => (
              <div key={rule.id} className="border border-border rounded-lg bg-card p-6 hover:border-primary/50 transition-colors cursor-pointer" onClick={() => {
                onSelectRule(rule.id)
                onNavigate('consent-rule-detail')
              }}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-foreground mb-2">{rule.title}</h3>
                    <p className="text-muted-foreground mb-4">{rule.description}</p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs font-semibold text-foreground mb-2">Restrictions:</div>
                        <ul className="text-sm space-y-1">
                          {rule.restrictions.map((r, i) => (
                            <li key={i} className="text-muted-foreground">• {r}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-foreground mb-2">Permitted Uses:</div>
                        <ul className="text-sm space-y-1">
                          {rule.permitUse.map((p, i) => (
                            <li key={i} className="text-muted-foreground">• {p}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" className="ml-4">→</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

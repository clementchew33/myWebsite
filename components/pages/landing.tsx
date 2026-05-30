'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Shield, Lock, Eye } from 'lucide-react'

interface LandingPageProps {
  onNavigate: (page: string) => void
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-primary" />
            <span className="font-bold text-xl text-foreground">SafeGen</span>
          </div>
          <Button
            onClick={() => onNavigate('role-selection')}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="space-y-6">
          <div className="inline-block">
            <div className="bg-primary/10 border border-primary/20 rounded-full px-6 py-2">
              <span className="text-sm font-semibold text-primary">Flow 1 • Consent & Provenance Layer</span>
            </div>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-balance leading-tight">
            AI Creativity, Ethically Guarded.
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            SafeGen is the consent-first platform for safer generative AI. Built for creators, identity owners, and platforms committed to responsible AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              onClick={() => onNavigate('role-selection')}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Get Started
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-border hover:bg-muted"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <div className="border border-border rounded-lg p-6 bg-card hover:bg-card/80 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Consent Management</h3>
            <p className="text-muted-foreground">
              Define custom consent rules and restrictions. Complete control over how your likeness and content can be used.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="border border-border rounded-lg p-6 bg-card hover:bg-card/80 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
              <Eye className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Risk Scanning</h3>
            <p className="text-muted-foreground">
              Advanced AI-powered scanning detects high-risk generation requests before approval. Identity and consent verified.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="border border-border rounded-lg p-6 bg-card hover:bg-card/80 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-purple-accent/20 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-purple-accent" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Transparency & Redress</h3>
            <p className="text-muted-foreground">
              Full audit trails and victim reporting. Moderators ensure compliance and resolve disputes quickly.
            </p>
          </div>
        </div>
      </section>

      {/* Three Flows Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Three Interconnected Flows</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Flow 1 */}
          <div className="space-y-4">
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-3">
                1
              </div>
              <h3 className="font-bold text-lg mb-2">Consent & Provenance</h3>
              <p className="text-sm text-muted-foreground">Landing → Role Selection → Generation Request → Risk Scanning → Approval/Block → Audit Log</p>
            </div>
          </div>

          {/* Flow 2 */}
          <div className="space-y-4">
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-6">
              <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold mb-3">
                2
              </div>
              <h3 className="font-bold text-lg mb-2">Transparency & Traceability</h3>
              <p className="text-sm text-muted-foreground">Consent Vault → Rules → Approved Generations → AI Labeling with provenance metadata</p>
            </div>
          </div>

          {/* Flow 3 */}
          <div className="space-y-4">
            <div className="bg-purple-accent/10 border border-purple-accent/20 rounded-lg p-6">
              <div className="w-10 h-10 rounded-full bg-purple-accent text-white flex items-center justify-center font-bold mb-3">
                3
              </div>
              <h3 className="font-bold text-lg mb-2">Report, Review & Redress</h3>
              <p className="text-sm text-muted-foreground">Victim Report → Moderator Dashboard → Case Review → Resolution with documentation</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to start?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Choose your role to explore SafeGen&apos;s consent-first approach to generative AI.
          </p>
          <Button
            onClick={() => onNavigate('role-selection')}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Get Started Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background/50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-sm text-muted-foreground">
          <p>SafeGen • Built for a safer generation of AI © 2026</p>
        </div>
      </footer>
    </main>
  )
}

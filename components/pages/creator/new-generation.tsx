'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { mockConsentRules, mockUsers } from '@/lib/mock-data'
import { ChevronLeft, Upload } from 'lucide-react'

interface NewGenerationPageProps {
  onNavigate: (page: string) => void
  onSelectRequest: (id: string) => void
}

export default function NewGenerationPage({ onNavigate, onSelectRequest }: NewGenerationPageProps) {
  const [contentType, setContentType] = useState<'image' | 'video'>('image')
  const [description, setDescription] = useState('')
  const [prompt, setPrompt] = useState('')
  const [identityOwnerId, setIdentityOwnerId] = useState('user-2')
  const [consentRuleId, setConsentRuleId] = useState('')

  const handleSubmit = () => {
    if (description && prompt) {
      onSelectRequest('req-3')
      onNavigate('scanning')
    }
  }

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
          <button className="w-full text-left px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium">
            New Generation
          </button>
          <button
            onClick={() => onNavigate('audit-log')}
            className="w-full text-left px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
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
            <h2 className="text-2xl font-bold text-foreground">New Generation Request</h2>
          </div>
        </header>

        <div className="p-8 max-w-2xl">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleSubmit() }}>
            {/* Content Type Selection */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-foreground">Content Type</label>
              <div className="grid grid-cols-2 gap-3">
                {(['image', 'video'] as const).map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setContentType(type)}
                    className={`p-4 rounded-lg border-2 transition-colors text-center font-medium capitalize ${
                      contentType === type
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-3">
              <label htmlFor="description" className="block text-sm font-semibold text-foreground">
                Description
              </label>
              <input
                id="description"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., Professional headshot for LinkedIn"
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* Prompt */}
            <div className="space-y-3">
              <label htmlFor="prompt" className="block text-sm font-semibold text-foreground">
                Prompt / Instructions
              </label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe what you want to generate..."
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-foreground placeholder:text-muted-foreground resize-none"
              />
            </div>

            {/* Identity Owner Selection */}
            <div className="space-y-3">
              <label htmlFor="identity-owner" className="block text-sm font-semibold text-foreground">
                Identity Owner (if using someone&apos;s likeness)
              </label>
              <select
                id="identity-owner"
                value={identityOwnerId}
                onChange={(e) => setIdentityOwnerId(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-foreground"
              >
                <option value="">Select an identity owner...</option>
                <option value="user-2">Jordan Smith (user-2)</option>
              </select>
            </div>

            {/* Consent Rule Selection */}
            {identityOwnerId && (
              <div className="space-y-3">
                <label htmlFor="consent-rule" className="block text-sm font-semibold text-foreground">
                  Consent Rule (optional)
                </label>
                <select
                  id="consent-rule"
                  value={consentRuleId}
                  onChange={(e) => setConsentRuleId(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-foreground"
                >
                  <option value="">Select a consent rule...</option>
                  {mockConsentRules.map(rule => (
                    <option key={rule.id} value={rule.id}>
                      {rule.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Info Banner */}
            <div className="bg-info/10 border border-info/20 rounded-lg p-4">
              <p className="text-sm text-foreground">
                <span className="font-semibold">Upload Image / Video:</span> Click to add or drag and drop
              </p>
            </div>

            {/* Upload Area */}
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm font-medium text-foreground">Click to upload or drag and drop</p>
              <p className="text-xs text-muted-foreground mt-1">PNG, JPG, MP4 up to 100MB</p>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-6">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => onNavigate('creator-dashboard')}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!description || !prompt}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              >
                Submit for Scan
              </Button>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}

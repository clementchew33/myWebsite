'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { mockGenerationRequests } from '@/lib/mock-data'
import { ChevronLeft, AlertTriangle } from 'lucide-react'

interface BlockedPageProps {
  requestId: string
  onNavigate: (page: string) => void
}

export default function BlockedPage({ requestId, onNavigate }: BlockedPageProps) {
  const request = mockGenerationRequests.find(r => r.id === requestId)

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
            <h2 className="text-2xl font-bold text-foreground">Request Blocked</h2>
          </div>
        </header>

        <div className="p-8 max-w-2xl mx-auto">
          {/* Alert Banner */}
          <div className="border-l-4 border-destructive bg-destructive/10 rounded-lg p-6 mb-8 flex gap-4">
            <AlertTriangle className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-destructive mb-2">Request Blocked (High Risk)</h3>
              <p className="text-sm text-foreground">
                This request exceeds acceptable risk parameters and cannot be approved at this time.
              </p>
            </div>
          </div>

          {/* Request Details */}
          <div className="border border-border rounded-lg bg-card p-6 mb-6">
            <h3 className="font-semibold text-foreground mb-4">Request Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between pb-3 border-b border-border">
                <span className="text-muted-foreground">Request ID:</span>
                <span className="font-mono text-foreground">{requestId}</span>
              </div>
              <div className="flex justify-between pb-3 border-b border-border">
                <span className="text-muted-foreground">Risk Score:</span>
                <span className="font-bold text-destructive text-lg">{request?.riskScore}%</span>
              </div>
              <div className="flex justify-between pb-3 border-b border-border">
                <span className="text-muted-foreground">Description:</span>
                <span className="text-foreground">{request?.description}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Blocked Reason:</span>
                <span className="text-foreground text-right">{request?.blockedReason}</span>
              </div>
            </div>
          </div>

          {/* Risk Factors */}
          <div className="border border-border rounded-lg bg-card p-6 mb-6">
            <h3 className="font-semibold text-foreground mb-4">Risk Factors</h3>
            <ul className="space-y-2">
              {request?.riskFactors?.map((factor, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <span className="w-2 h-2 rounded-full bg-destructive"></span>
                  <span className="text-foreground">{factor}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Why It Was Blocked */}
          <div className="border border-border rounded-lg bg-card p-6 mb-6">
            <h3 className="font-semibold text-foreground mb-3">Why This Request Was Blocked</h3>
            <div className="space-y-3 text-sm">
              <p className="text-foreground">
                SafeGen&apos;s automated risk assessment detected issues that prevent approval:
              </p>
              <ul className="space-y-2 ml-4">
                <li className="text-foreground">• Inadequate consent documentation from identity owner</li>
                <li className="text-foreground">• Commercial use potential without explicit permission</li>
                <li className="text-foreground">• Identity verification requirements not met</li>
              </ul>
            </div>
          </div>

          {/* Next Steps */}
          <div className="border border-info/20 bg-info/10 rounded-lg p-6 mb-8">
            <h3 className="font-semibold text-foreground mb-3">What You Can Do</h3>
            <ol className="space-y-2 text-sm">
              <li className="text-foreground">
                <span className="font-semibold">1. Review Consent:</span> Ensure you have explicit consent from the identity owner
              </li>
              <li className="text-foreground">
                <span className="font-semibold">2. Adjust Prompt:</span> Modify your request to address the identified risk factors
              </li>
              <li className="text-foreground">
                <span className="font-semibold">3. Verify Identity:</span> Confirm identity owner details and consent rules
              </li>
              <li className="text-foreground">
                <span className="font-semibold">4. Resubmit:</span> Create a new generation request with the necessary adjustments
              </li>
            </ol>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => onNavigate('creator-dashboard')}
            >
              Back to Dashboard
            </Button>
            <Button
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => onNavigate('new-generation')}
            >
              Try Again
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}

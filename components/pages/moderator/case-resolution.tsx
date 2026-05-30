'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { mockReports, mockCaseReviews } from '@/lib/mock-data'
import { ChevronLeft, CheckCircle } from 'lucide-react'

interface CaseResolutionPageProps {
  reportId: string
  onNavigate: (page: string) => void
}

export default function CaseResolutionPage({ reportId, onNavigate }: CaseResolutionPageProps) {
  const report = mockReports.find(r => r.id === reportId)
  const caseReview = mockCaseReviews.find(c => c.reportId === reportId)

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
              onClick={() => onNavigate('case-review')}
              className="p-2 hover:bg-background rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-primary" />
            </button>
            <h2 className="text-2xl font-bold text-foreground">Case Resolved</h2>
          </div>
        </header>

        <div className="p-8 max-w-2xl mx-auto space-y-6">
          {/* Success Banner */}
          <div className="border-l-4 border-accent bg-accent/10 rounded-lg p-6 flex gap-4">
            <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-accent mb-2">Case Resolved</h3>
              <p className="text-sm text-foreground">
                Action taken: {caseReview?.action === 'remove' ? 'Content Removed' : caseReview?.action === 'keep' ? 'Content Approved' : 'Pending Review'}
              </p>
            </div>
          </div>

          {/* Resolution Details */}
          <div className="border border-border rounded-lg bg-card p-6">
            <h3 className="font-semibold text-foreground mb-4">Resolution Summary</h3>
            <div className="space-y-4 text-sm">
              <div className="pb-3 border-b border-border">
                <div className="text-muted-foreground mb-1">Case ID</div>
                <div className="font-mono text-foreground">{reportId}</div>
              </div>
              <div className="pb-3 border-b border-border">
                <div className="text-muted-foreground mb-1">Decision</div>
                <div className="capitalize font-semibold">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    caseReview?.action === 'remove' ? 'bg-destructive/20 text-destructive' :
                    caseReview?.action === 'keep' ? 'bg-accent/20 text-accent' :
                    'bg-warning/20 text-warning'
                  }`}>
                    {caseReview?.action === 'remove' ? 'Content Removed' : caseReview?.action === 'keep' ? 'No Violation' : 'Pending'}
                  </span>
                </div>
              </div>
              <div>
                <div className="text-muted-foreground mb-1">Reasoning</div>
                <div className="text-foreground">{caseReview?.reasoning}</div>
              </div>
            </div>
          </div>

          {/* Actions Taken */}
          <div className="border border-border rounded-lg bg-card p-6">
            <h3 className="font-semibold text-foreground mb-4">Actions Taken</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-3">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span className="text-foreground">Case reviewed and documented</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span className="text-foreground">Reporter notified of decision</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span className="text-foreground">Audit log created</span>
              </li>
            </ul>
          </div>

          {/* Next Steps */}
          <div className="border border-info/20 bg-info/10 rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-3">Next Steps</h3>
            <p className="text-sm text-foreground">
              The report has been processed and all relevant parties have been notified. This case is now closed in the system and available in historical records.
            </p>
          </div>

          {/* Button */}
          <Button
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => onNavigate('moderator-dashboard')}
          >
            Back to Dashboard
          </Button>
        </div>
      </div>
    </main>
  )
}

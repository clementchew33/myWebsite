'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { mockReports, mockCaseReviews } from '@/lib/mock-data'
import { ChevronLeft } from 'lucide-react'

interface CaseReviewPageProps {
  reportId: string
  onNavigate: (page: string) => void
}

export default function CaseReviewPage({ reportId, onNavigate }: CaseReviewPageProps) {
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
              onClick={() => onNavigate('moderator-dashboard')}
              className="p-2 hover:bg-background rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-primary" />
            </button>
            <h2 className="text-2xl font-bold text-foreground">Case Review</h2>
          </div>
        </header>

        <div className="p-8 max-w-2xl space-y-6">
          {/* Report Details */}
          <div className="border border-border rounded-lg bg-card p-6">
            <h3 className="font-semibold text-foreground mb-4">Report Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between pb-3 border-b border-border">
                <span className="text-muted-foreground">Report ID:</span>
                <span className="text-foreground font-mono">{reportId}</span>
              </div>
              <div className="flex justify-between pb-3 border-b border-border">
                <span className="text-muted-foreground">Reported Content:</span>
                <span className="text-foreground">{report?.contentType}</span>
              </div>
              <div className="flex justify-between pb-3 border-b border-border">
                <span className="text-muted-foreground">Reason:</span>
                <span className="text-foreground">{report?.reason}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Submitted:</span>
                <span className="text-foreground">{report?.createdAt.toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Content Preview */}
          <div className="border border-border rounded-lg bg-card p-8 text-center">
            <div className="text-6xl mb-4">{report?.contentType === 'image' ? '🖼️' : '🎬'}</div>
            <p className="text-muted-foreground">{report?.description}</p>
          </div>

          {/* Case Review Findings */}
          {caseReview && (
            <div className="border border-border rounded-lg bg-card p-6">
              <h3 className="font-semibold text-foreground mb-4">Moderator Findings</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Risk Assessment</div>
                  <div className="w-full bg-background rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full ${
                        caseReview.riskScore > 70 ? 'bg-destructive' : caseReview.riskScore > 40 ? 'bg-warning' : 'bg-accent'
                      }`}
                      style={{ width: `${caseReview.riskScore}%` }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{caseReview.riskScore}% Risk</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground mb-1">Reasoning</div>
                  <p className="text-sm text-foreground">{caseReview.reasoning}</p>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => onNavigate('moderator-dashboard')}
            >
              Back to Dashboard
            </Button>
            <Button
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => onNavigate('case-resolution')}
            >
              Take Action
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}

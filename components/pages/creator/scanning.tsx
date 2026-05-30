'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { mockGenerationRequests } from '@/lib/mock-data'
import { ChevronLeft, Zap } from 'lucide-react'

interface ScanningPageProps {
  requestId: string
  onNavigate: (page: string) => void
}

export default function ScanningPage({ requestId, onNavigate }: ScanningPageProps) {
  const request = mockGenerationRequests.find(r => r.id === requestId)
  const [riskScore, setRiskScore] = useState(0)
  const [isScanning, setIsScanning] = useState(true)
  const [scanComplete, setScanComplete] = useState(false)

  useEffect(() => {
    if (!isScanning) return

    const interval = setInterval(() => {
      setRiskScore(prev => {
        const next = prev + Math.random() * 15
        if (next >= 75) {
          setIsScanning(false)
          setScanComplete(true)
          return 75 + Math.random() * 25
        }
        return next
      })
    }, 300)

    return () => clearInterval(interval)
  }, [isScanning])

  const finalScore = request?.riskScore || Math.round(riskScore)
  const isBlocked = finalScore > 70
  const scanFactors = request?.riskFactors || [
    'Identity verification pending',
    'Consent documentation incomplete',
    'Commercial use potential detected'
  ]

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
            <h2 className="text-2xl font-bold text-foreground">
              {isScanning ? 'Scanning Request...' : 'Scan Complete'}
            </h2>
          </div>
        </header>

        <div className="p-8 max-w-2xl mx-auto">
          {/* Request Details */}
          <div className="border border-border rounded-lg bg-card p-6 mb-8">
            <h3 className="font-semibold text-foreground mb-4">Request Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Request ID:</span>
                <span className="font-mono text-foreground">{requestId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Content Type:</span>
                <span className="capitalize text-foreground">{request?.contentType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Description:</span>
                <span className="text-foreground">{request?.description}</span>
              </div>
            </div>
          </div>

          {/* Scanning Animation */}
          <div className="border border-border rounded-lg bg-card p-8 text-center mb-8">
            <div className="flex justify-center mb-8">
              {isScanning ? (
                <div className="relative w-24 h-24">
                  <div className="absolute inset-0 rounded-full border-4 border-border animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Zap className="w-10 h-10 text-primary animate-pulse" />
                  </div>
                </div>
              ) : (
                <div className="relative w-24 h-24 flex items-center justify-center">
                  {isBlocked ? (
                    <div className="text-5xl">❌</div>
                  ) : (
                    <div className="text-5xl">✅</div>
                  )}
                </div>
              )}
            </div>

            {/* Risk Score */}
            <div className="mb-6">
              <div className="text-5xl font-bold mb-2">
                <span className={`${
                  isBlocked ? 'text-destructive' : 'text-accent'
                }`}>
                  {Math.round(finalScore)}%
                </span>
              </div>
              <p className="text-muted-foreground">Risk Score</p>
            </div>

            {/* Risk Indicator */}
            <div className="w-full bg-background rounded-full h-3 overflow-hidden mb-4">
              <div
                className={`h-full transition-all ${
                  finalScore > 70 ? 'bg-destructive' : finalScore > 40 ? 'bg-warning' : 'bg-accent'
                }`}
                style={{ width: `${Math.min(finalScore, 100)}%` }}
              />
            </div>

            <p className={`text-sm font-semibold ${
              isBlocked ? 'text-destructive' : 'text-accent'
            }`}>
              {isBlocked ? 'HIGH RISK - REQUEST BLOCKED' : 'LOW RISK - REQUEST APPROVED'}
            </p>
          </div>

          {/* Scan Factors */}
          <div className="border border-border rounded-lg bg-card p-6 mb-8">
            <h3 className="font-semibold text-foreground mb-4">Risk Factors Analyzed</h3>
            <ul className="space-y-2">
              {scanFactors.map((factor, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <span className="text-muted-foreground mt-0.5">•</span>
                  <span className="text-foreground">{factor}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          {scanComplete && (
            <div className="flex gap-4">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => onNavigate('creator-dashboard')}
              >
                Back to Dashboard
              </Button>
              {isBlocked ? (
                <Button
                  className="flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  onClick={() => onNavigate('blocked')}
                >
                  View Details
                </Button>
              ) : (
                <Button
                  className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => onNavigate('creator-dashboard')}
                >
                  Request Approved!
                </Button>
              )}
            </div>
          )}

          {isScanning && (
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Analyzing consent, identity, and content compliance...</p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

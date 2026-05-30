'use client'

import React, { useState } from 'react'
import { Role } from '@/lib/types'
import { mockUsers } from '@/lib/mock-data'

// Import all page components
import LandingPage from '@/components/pages/landing'
import RoleSelectionPage from '@/components/pages/role-selection'
import CreatorDashboard from '@/components/pages/creator/dashboard'
import NewGenerationPage from '@/components/pages/creator/new-generation'
import ScanningPage from '@/components/pages/creator/scanning'
import BlockedPage from '@/components/pages/creator/blocked'
import AuditLogPage from '@/components/pages/creator/audit-log'
import IdentityOwnerDashboard from '@/components/pages/identity-owner/dashboard'
import ConsentVaultPage from '@/components/pages/identity-owner/consent-vault'
import ConsentRuleDetailPage from '@/components/pages/identity-owner/consent-rule-detail'
import ApprovedGenerationsPage from '@/components/pages/identity-owner/approved-generations'
import AILabelPage from '@/components/pages/identity-owner/ai-label'
import ModeratorDashboard from '@/components/pages/moderator/dashboard'
import VictimReportPage from '@/components/pages/moderator/victim-report'
import CaseReviewPage from '@/components/pages/moderator/case-review'
import CaseResolutionPage from '@/components/pages/moderator/case-resolution'

type PageType = 
  | 'landing'
  | 'role-selection'
  | 'creator-dashboard'
  | 'new-generation'
  | 'scanning'
  | 'blocked'
  | 'audit-log'
  | 'identity-dashboard'
  | 'consent-vault'
  | 'consent-rule-detail'
  | 'approved-generations'
  | 'ai-label'
  | 'moderator-dashboard'
  | 'victim-report'
  | 'case-review'
  | 'case-resolution'

interface SafeGenState {
  currentPage: PageType
  currentRole: Role
  currentUser: string
  selectedRequestId?: string
  selectedReportId?: string
  selectedRuleId?: string
}

export default function SafeGenContainer() {
  const [state, setState] = useState<SafeGenState>({
    currentPage: 'landing',
    currentRole: 'unauthenticated',
    currentUser: '',
  })

  const navigate = (page: PageType, role?: Role, userId?: string) => {
    setState(prev => ({
      ...prev,
      currentPage: page,
      currentRole: role || prev.currentRole,
      currentUser: userId || prev.currentUser,
    }))
  }

  const setSelectedRequestId = (id: string) => {
    setState(prev => ({ ...prev, selectedRequestId: id }))
  }

  const setSelectedReportId = (id: string) => {
    setState(prev => ({ ...prev, selectedReportId: id }))
  }

  const setSelectedRuleId = (id: string) => {
    setState(prev => ({ ...prev, selectedRuleId: id }))
  }

  const goBack = () => {
    // Navigate back to dashboard based on role
    const dashboardMap: Record<Role, PageType> = {
      'creator': 'creator-dashboard',
      'identity-owner': 'identity-dashboard',
      'moderator': 'moderator-dashboard',
      'unauthenticated': 'landing'
    }
    navigate(dashboardMap[state.currentRole])
  }

  const renderPage = () => {
    switch (state.currentPage) {
      // Public pages
      case 'landing':
        return <LandingPage onNavigate={navigate} />
      case 'role-selection':
        return <RoleSelectionPage onNavigate={navigate} />

      // Creator Flow (Flow 1)
      case 'creator-dashboard':
        return (
          <CreatorDashboard
            userId={state.currentUser}
            onNavigate={navigate}
            onSelectRequest={setSelectedRequestId}
          />
        )
      case 'new-generation':
        return <NewGenerationPage onNavigate={navigate} onSelectRequest={setSelectedRequestId} />
      case 'scanning':
        return (
          <ScanningPage
            requestId={state.selectedRequestId || ''}
            onNavigate={navigate}
          />
        )
      case 'blocked':
        return (
          <BlockedPage
            requestId={state.selectedRequestId || ''}
            onNavigate={navigate}
          />
        )
      case 'audit-log':
        return <AuditLogPage userId={state.currentUser} onNavigate={navigate} />

      // Identity Owner Flow (Flow 2)
      case 'identity-dashboard':
        return (
          <IdentityOwnerDashboard
            userId={state.currentUser}
            onNavigate={navigate}
          />
        )
      case 'consent-vault':
        return <ConsentVaultPage onNavigate={navigate} onSelectRule={setSelectedRuleId} />
      case 'consent-rule-detail':
        return (
          <ConsentRuleDetailPage
            ruleId={state.selectedRuleId || ''}
            onNavigate={navigate}
          />
        )
      case 'approved-generations':
        return <ApprovedGenerationsPage onNavigate={navigate} />
      case 'ai-label':
        return <AILabelPage onNavigate={navigate} />

      // Moderator Flow (Flow 3)
      case 'moderator-dashboard':
        return (
          <ModeratorDashboard
            userId={state.currentUser}
            onNavigate={navigate}
            onSelectReport={setSelectedReportId}
          />
        )
      case 'victim-report':
        return <VictimReportPage onNavigate={navigate} />
      case 'case-review':
        return (
          <CaseReviewPage
            reportId={state.selectedReportId || ''}
            onNavigate={navigate}
          />
        )
      case 'case-resolution':
        return (
          <CaseResolutionPage
            reportId={state.selectedReportId || ''}
            onNavigate={navigate}
          />
        )

      default:
        return <LandingPage onNavigate={navigate} />
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {renderPage()}
    </div>
  )
}

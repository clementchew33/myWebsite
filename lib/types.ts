// SafeGen Type Definitions

export type Role = 'creator' | 'identity-owner' | 'moderator' | 'unauthenticated'

export type GenerationStatus = 'pending' | 'scanning' | 'approved' | 'blocked'
export type RequestStatus = 'draft' | 'submitted' | 'under-review' | 'approved' | 'rejected'
export type ReportStatus = 'new' | 'under-review' | 'in-progress' | 'resolved' | 'dismissed'

export interface User {
  id: string
  name: string
  role: Role
  email: string
  avatar?: string
}

export interface ConsentRule {
  id: string
  createdBy: string
  title: string
  description: string
  restrictions: string[]
  permitUse: string[]
  createdAt: Date
  updatedAt: Date
}

export interface GenerationRequest {
  id: string
  creatorId: string
  contentType: 'image' | 'video'
  description: string
  prompt: string
  identityOwnerId?: string
  consentRuleId?: string
  status: GenerationStatus
  riskScore?: number
  riskFactors?: string[]
  blockedReason?: string
  submittedAt: Date
  scannedAt?: Date
  approvedAt?: Date
}

export interface ApprovedGeneration {
  id: string
  requestId: string
  creatorId: string
  identityOwnerId: string
  contentPreview?: string
  aiModel: string
  permittedUse: string[]
  duration: string
  restrictions: string[]
  createdAt: Date
}

export interface ConsentVault {
  id: string
  identityOwnerId: string
  rules: ConsentRule[]
  approvedGenerations: ApprovedGeneration[]
  totalConsents: number
  activeConsents: number
  expiredConsents: number
}

export interface VictimReport {
  id: string
  reporterId: string
  generationId: string
  contentType: 'image' | 'video'
  reason: string
  description: string
  evidence?: string[]
  status: ReportStatus
  createdAt: Date
  updatedAt: Date
}

export interface CaseReview {
  id: string
  reportId: string
  moderatorId: string
  findingsContent?: string
  riskScore: number
  action: 'remove' | 'keep' | 'pending'
  reasoning: string
  createdAt: Date
  updatedAt: Date
}

export interface AuditLog {
  id: string
  userId: string
  action: string
  resourceId: string
  resourceType: string
  metadata: Record<string, any>
  timestamp: Date
}

export interface ScanResult {
  score: number
  factors: string[]
  blocked: boolean
  confidence: number
}

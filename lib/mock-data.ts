import { GenerationRequest, ApprovedGeneration, ConsentRule, VictimReport, CaseReview, User } from './types'

export const mockUsers: Record<string, User> = {
  'user-1': {
    id: 'user-1',
    name: 'Alex Chen',
    role: 'creator',
    email: 'alex@example.com',
    avatar: '👤'
  },
  'user-2': {
    id: 'user-2',
    name: 'Jordan Smith',
    role: 'identity-owner',
    email: 'jordan@example.com',
    avatar: '👤'
  },
  'user-3': {
    id: 'user-3',
    name: 'Morgan Lee',
    role: 'moderator',
    email: 'morgan@example.com',
    avatar: '👤'
  }
}

export const mockConsentRules: ConsentRule[] = [
  {
    id: 'rule-1',
    createdBy: 'user-2',
    title: 'Personal Use Only',
    description: 'Content can only be used for personal, non-commercial purposes',
    restrictions: ['No commercial use', 'No political content', 'No harmful depiction'],
    permitUse: ['Personal gallery', 'Private messaging', 'Educational purposes'],
    createdAt: new Date('2026-04-15'),
    updatedAt: new Date('2026-04-15')
  },
  {
    id: 'rule-2',
    createdBy: 'user-2',
    title: 'Attribution Required',
    description: 'All uses must properly attribute and link to original',
    restrictions: ['Must credit creator', 'No derivative works without permission'],
    permitUse: ['Social media sharing', 'Blog posts', 'News articles'],
    createdAt: new Date('2026-03-20'),
    updatedAt: new Date('2026-03-20')
  }
]

export const mockGenerationRequests: GenerationRequest[] = [
  {
    id: 'req-1',
    creatorId: 'user-1',
    contentType: 'image',
    description: 'Professional headshot for LinkedIn',
    prompt: 'Professional business headshot, neutral background',
    identityOwnerId: 'user-2',
    consentRuleId: 'rule-1',
    status: 'approved',
    riskScore: 15,
    submittedAt: new Date('2026-05-20'),
    scannedAt: new Date('2026-05-20'),
    approvedAt: new Date('2026-05-20')
  },
  {
    id: 'req-2',
    creatorId: 'user-1',
    contentType: 'video',
    description: 'Tutorial video with person visible',
    prompt: 'Person explaining technology, clear lighting',
    identityOwnerId: 'user-2',
    consentRuleId: 'rule-2',
    status: 'blocked',
    riskScore: 82,
    riskFactors: ['Inadequate consent documentation', 'Commercial potential detected'],
    blockedReason: 'Request exceeds acceptable risk parameters. Identity ownership verification required.',
    submittedAt: new Date('2026-05-19'),
    scannedAt: new Date('2026-05-19')
  },
  {
    id: 'req-3',
    creatorId: 'user-1',
    contentType: 'image',
    description: 'Concept art illustration',
    prompt: 'Abstract digital illustration, no recognizable faces',
    status: 'pending',
    submittedAt: new Date('2026-05-21')
  }
]

export const mockApprovedGenerations: ApprovedGeneration[] = [
  {
    id: 'gen-1',
    requestId: 'req-1',
    creatorId: 'user-1',
    identityOwnerId: 'user-2',
    contentPreview: '🖼️ Professional Headshot',
    aiModel: 'SafeGen v2.1',
    permittedUse: ['Personal gallery', 'Private messaging'],
    duration: 'Apr 28, 2025 – Apr 28, 2027',
    restrictions: ['No commercial use', 'No political content'],
    createdAt: new Date('2026-04-28')
  },
  {
    id: 'gen-2',
    requestId: 'req-1',
    creatorId: 'user-1',
    identityOwnerId: 'user-2',
    contentPreview: '🖼️ Event Photo',
    aiModel: 'SafeGen v2.0',
    permittedUse: ['Social media sharing', 'Blog posts'],
    duration: 'Apr 15, 2025 – Apr 15, 2027',
    restrictions: ['Must credit creator'],
    createdAt: new Date('2026-04-15')
  },
  {
    id: 'gen-3',
    requestId: 'req-1',
    creatorId: 'user-1',
    identityOwnerId: 'user-2',
    contentPreview: '🖼️ Portfolio Image',
    aiModel: 'SafeGen v2.1',
    permittedUse: ['Educational purposes'],
    duration: 'Mar 10, 2025 – Mar 10, 2027',
    restrictions: ['No commercial use', 'Attribution required'],
    createdAt: new Date('2026-03-10')
  }
]

export const mockReports: VictimReport[] = [
  {
    id: 'report-1',
    reporterId: 'user-2',
    generationId: 'gen-1',
    contentType: 'image',
    reason: 'Unauthorized use of likeness',
    description: 'My face was used to create promotional content without my consent',
    status: 'resolved',
    createdAt: new Date('2026-05-10'),
    updatedAt: new Date('2026-05-15')
  },
  {
    id: 'report-2',
    reporterId: 'user-2',
    generationId: 'gen-2',
    contentType: 'video',
    reason: 'Misuse of identity',
    description: 'Content violates my personal consent rules - commercial use detected',
    status: 'under-review',
    createdAt: new Date('2026-05-18'),
    updatedAt: new Date('2026-05-21')
  },
  {
    id: 'report-3',
    reporterId: 'user-2',
    generationId: 'gen-3',
    contentType: 'image',
    reason: 'Consent rule violation',
    description: 'Content used in way that violates stated restrictions',
    status: 'new',
    createdAt: new Date('2026-05-25'),
    updatedAt: new Date('2026-05-25')
  }
]

export const mockCaseReviews: CaseReview[] = [
  {
    id: 'case-1',
    reportId: 'report-1',
    moderatorId: 'user-3',
    findingsContent: '🖼️ Content Review (Case #3051)',
    riskScore: 92,
    action: 'remove',
    reasoning: 'Clear violation of identity consent rules. Content removed from platform.',
    createdAt: new Date('2026-05-15'),
    updatedAt: new Date('2026-05-15')
  },
  {
    id: 'case-2',
    reportId: 'report-2',
    moderatorId: 'user-3',
    findingsContent: '🖼️ Content Review (Case #3050)',
    riskScore: 78,
    action: 'pending',
    reasoning: 'Investigating commercial use claims. Awaiting creator response.',
    createdAt: new Date('2026-05-21'),
    updatedAt: new Date('2026-05-21')
  },
  {
    id: 'case-3',
    reportId: 'report-3',
    moderatorId: 'user-3',
    riskScore: 45,
    action: 'keep',
    reasoning: 'No violation found. Content complies with consent rules.',
    createdAt: new Date('2026-05-25'),
    updatedAt: new Date('2026-05-25')
  }
]

export function getRandomRiskScore(): number {
  return Math.floor(Math.random() * 100)
}

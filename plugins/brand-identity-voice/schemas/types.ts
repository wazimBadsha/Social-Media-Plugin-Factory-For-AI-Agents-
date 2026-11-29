export type ClaimVerdict =
  | "supported"
  | "partially_supported"
  | "misleading"
  | "unsupported"
  | "false"
  | "unverified";

export type Provider = "humanwrite-x" | "local_fallback";
export type ExperienceStatus = "pending" | "approved" | "rejected";
export type ReviewStatus = "pass" | "warning" | "fail";
export type ExternalAction =
  | "publish"
  | "comment"
  | "reply"
  | "dm"
  | "schedule"
  | "add-approved-experience";

export interface VoiceRule {
  ruleId: string;
  instruction: string;
  severity: "must" | "should" | "contextual";
  platform?: string;
}

export interface BannedPhrase {
  phrase: string;
  matchMode: "exact" | "case_insensitive_phrase";
  quoteException: boolean;
  rationale?: string;
}

export interface VoiceProfile {
  voiceProfileId: string;
  version: string;
  displayName: string;
  status: "configured" | "draft" | "local_fallback";
  basePrinciples: string[];
  platformRules: Record<string, VoiceRule[]>;
  bannedPhrases: BannedPhrase[];
  approvedExperienceIds: string[];
  approvedExperiencesLedgerRef: string;
  updatedAt?: string;
}

export interface EvidenceSource {
  sourceId: string;
  title: string;
  sourceType: "user_supplied" | "official_record" | "public_source" | "measurement" | "other";
  url?: string;
  documentRef?: string;
  publisher?: string;
  publishedAt?: string;
  retrievedAt?: string;
  supportsStatement: string;
  limitations: string[];
}

export interface ApprovedExperience {
  experienceId: string;
  statement: string;
  status: ExperienceStatus;
  evidenceSourceIds: string[];
  evidenceSummary: string;
  contentHash: string;
  approvedBy?: string;
  approvedAt?: string;
  rejectedReason?: string;
}

export interface ClaimFinding {
  claimId: string;
  exactText: string;
  verdict: ClaimVerdict;
  evidenceSourceIds: string[];
  evidenceReport: string;
  publicationBlocked: boolean;
}

export interface VoiceFinding {
  ruleId: string;
  status: ReviewStatus;
  location?: string;
  observedText: string;
  rationale: string;
  recommendation: string;
}

export interface DraftReview {
  contentId: string;
  voiceProfileId: string;
  voiceProfileVersion: string;
  provider: Provider;
  providerVersion: string;
  draft: string;
  approvedExperienceIdsUsed: string[];
  claimFindings: ClaimFinding[];
  voiceCheck: { status: ReviewStatus; findings: VoiceFinding[] };
  ticlCritique: Array<{
    issue: string;
    location?: string;
    evidence: string;
    severity: "info" | "warning" | "blocking";
    recommendation: string;
    source: "humanwrite-x" | "local_fallback";
  }>;
  warnings: string[];
  publicationBlocked: boolean;
}

export interface ActionApproval {
  contentHash: string;
  accountId?: string;
  destination: string;
  action: ExternalAction;
  scheduledAt?: string;
  approvedBy?: string;
  approvedAt?: string;
}

export type ItemStatus = "idea" | "draft" | "approved" | "scheduled" | "published";
export type ClaimVerdict = "supported" | "partially_supported" | "misleading" | "unsupported" | "false" | "unverified";
export type Platform = "reddit" | "instagram" | "linkedin" | "x" | "medium" | "devto" | "hacker_news";
export type HandoffTarget = Platform | "repurposing_studio";
export type RepurposingStatus = "not_started" | "prepared" | "sent" | "received" | "complete" | "blocked";
export type ConflictCode = "same_day_overload" | "multiple_primary_ideas_per_day" | "seven_day_duplicate" | "evidence_missing" | "repurposing_incomplete" | "capacity_exceeded" | "rain_first_missing";
export type ExternalAction = "publish" | "comment" | "reply" | "dm" | "schedule" | "repost";

export interface EvidenceReference {
  sourceId: string;
  title: string;
  url?: string;
  publisher?: string;
  publishedAt?: string;
  retrievedAt?: string;
  claimIds: string[];
  limitations: string[];
}

export interface CalendarClaim {
  claimId: string;
  text: string;
  verdict: ClaimVerdict;
  evidenceSourceIds: string[];
  rationale: string;
  publicationBlocked: boolean;
}

export interface Idea {
  ideaId: string;
  thesis: string;
  audience: string;
  objective: string;
  status: ItemStatus;
  claims: CalendarClaim[];
  evidence: EvidenceReference[];
}

export interface CalendarSlot {
  slotId: string;
  ideaId: string;
  date: string;
  platform: Platform;
  handoffTarget: HandoffTarget;
  contentType: string;
  status: ItemStatus;
  facts: string[];
  citationIds: string[];
  repurposingStatus: RepurposingStatus;
  rainFirst?: boolean;
  firstCreativeSlot?: "rain-first" | "other";
  contentHash?: string;
  blockers: string[];
}

export interface CalendarConflict {
  code: ConflictCode;
  date?: string;
  ideaId?: string;
  slotIds: string[];
  reason: string;
  proposedResolution: string;
  requiresApproval: true;
}

export interface EditorialCalendarPlan {
  planId: string;
  timezone: string;
  horizon: "weekly" | "monthly";
  maxPrimaryIdeasPerDay: 1;
  maxPlatformPostsPerDay: number;
  slots: CalendarSlot[];
  conflicts: CalendarConflict[];
  proposedChanges: CalendarSlot[];
  approvalQueue: ActionApproval[];
}

export interface ActionApproval {
  contentHash: string;
  accountId: string;
  destination: string;
  action: ExternalAction;
  scheduledAt?: string;
  approvedBy?: string;
  approved: boolean;
}

export interface ActionPreview {
  slotId: string;
  preview: string;
  approvalRequest: ActionApproval;
  integrationStatus: "not_configured" | "unverified" | "verified";
  executionState: "held" | "ready_for_approval" | "blocked";
  providerCalled: false;
}

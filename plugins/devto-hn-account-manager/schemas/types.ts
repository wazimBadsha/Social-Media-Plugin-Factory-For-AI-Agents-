export type Platform = "devto" | "hacker_news";

export type ContentType =
  | "devto_article"
  | "devto_comment"
  | "show_hn"
  | "ask_hn"
  | "hn_comment"
  | "technical_explanation_review"
  | "code_example_review";

export type ClaimVerdict =
  | "supported"
  | "partially_supported"
  | "misleading"
  | "unsupported"
  | "false"
  | "unverified";

export type ContentState =
  | "draft"
  | "recommended"
  | "previewed"
  | "awaiting_approval"
  | "approved"
  | "scheduled"
  | "published"
  | "failed"
  | "unknown";

export type ExternalAction = "publish" | "comment" | "reply" | "schedule";

export interface EvidenceSource {
  sourceId: string;
  title: string;
  url?: string;
  publisher?: string;
  publishedAt?: string;
  retrievedAt?: string;
  sourceType: "official_docs" | "source_code" | "research" | "benchmark" | "user_supplied" | "other";
  limitations: string[];
}

export interface ClaimRecord {
  claimId: string;
  text: string;
  verdict: ClaimVerdict;
  evidenceSourceIds: string[];
  rationale: string;
  publicationBlocked: boolean;
}

export interface SourceRecord {
  sourceId: string;
  platform?: Platform;
  url?: string;
  title: string;
  capturedAt: string;
  claims: ClaimRecord[];
  evidence: EvidenceSource[];
  status: "captured" | "in_review" | "verified" | "rejected";
}

export interface ContentDraft {
  contentId: string;
  platform: Platform;
  contentType: ContentType;
  title?: string;
  body: string;
  disclosure?: string;
  sourceIds: string[];
  claimIds: string[];
  codeExampleStatus: "not_applicable" | "included_not_executed" | "executed" | "missing";
  evidenceStatus: "clear" | "needs_evidence" | "blocked";
  state: ContentState;
  contentHash?: string;
}

export interface ActionApproval {
  contentId: string;
  contentHash: string;
  accountId: string;
  destination: string;
  action: ExternalAction;
  scheduledAt?: string;
  approved: boolean;
  approvedBy?: string;
  approvedAt?: string;
  revokedAt?: string;
}

export interface ActionPreview {
  content: ContentDraft;
  accountId: string | null;
  destination: string;
  action: ExternalAction;
  scheduledAt?: string;
  approvalRequired: true;
  approvalStatus: "missing" | "valid" | "invalidated";
  integrationStatus: "not_configured" | "unverified" | "verified";
  executionState: "held" | "ready_for_approval" | "blocked";
  blockers: string[];
}

export interface HumanWriteXFallback {
  provider: "local_fallback";
  providerVersion: "none";
  warning: "HumanWrite-X was not connected; local fallback checks were used.";
}

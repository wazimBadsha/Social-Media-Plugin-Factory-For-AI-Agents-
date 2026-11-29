/** LinkedIn Account Manager v1.0 domain types. */

export type Platform = "linkedin";
export type ContentType = "insight_post" | "document_post" | "comment" | "reply" | "profile_about" | "profile_experience";
export type ContentLifecycle = "drafting" | "recommending" | "previewed" | "approved" | "scheduling" | "scheduled" | "publishing" | "published" | "failed" | "unknown" | "held" | "blocked";
export type ClaimStatus = "supported" | "partially_supported" | "unsupported" | "false" | "unverified";
export type ProviderKind = "humanwrite-x" | "local_fallback";
export type ExternalAction = "publish" | "comment" | "reply" | "dm" | "schedule";

export interface SourceRecord {
  sourceId: string;
  title: string;
  url: string;
  publisher?: string;
  author?: string;
  publishedAt?: string;
  retrievedAt: string;
  sourceKind: "user_supplied" | "public_primary" | "public_secondary" | "other";
  relevantText?: string;
  limitations: string[];
}

export interface ClaimRecord {
  claimId: string;
  text: string;
  status: ClaimStatus;
  sourceIds: string[];
  authorConfirmationRequired: boolean;
  qualification?: string;
}

export interface LinkedInContentDraft {
  contentId: string;
  platform: Platform;
  contentType: ContentType;
  lifecycle: ContentLifecycle;
  centralInsight: string;
  body: string;
  claims: ClaimRecord[];
  sourceIds: string[];
  hook?: string;
  saveTrigger?: { value: string; placement?: string };
  closing?: string;
  provider: ProviderKind;
  providerVersion: string;
  warnings: string[];
}

export interface DocumentSlide {
  index: number;
  title: string;
  body: string;
  sourceIds: string[];
}

export interface CredibilityFinding {
  severity: "info" | "warning" | "blocking";
  claimId?: string;
  finding: string;
  disposition: "retain" | "qualify" | "author_confirm" | "remove" | "block";
}

export interface ActionApproval {
  contentId: string;
  contentHash: string;
  accountId: string;
  destination: string;
  action: ExternalAction;
  scheduledAt?: string;
  approvedBy: string;
  approvedAt: string;
  revokedAt?: string;
}

export interface ExternalActionRequest {
  requestId: string;
  contentId: string;
  contentHash: string;
  accountId: string;
  destination: string;
  action: ExternalAction;
  scheduledAt?: string;
  approval?: ActionApproval;
}

export interface ExternalActionResult {
  status: "held" | "confirmed" | "failed" | "unknown";
  provider: string;
  providerReceiptId?: string;
  message: string;
}

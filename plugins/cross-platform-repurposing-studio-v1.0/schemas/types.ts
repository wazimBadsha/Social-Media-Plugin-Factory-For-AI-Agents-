export type Platform = "reddit" | "instagram" | "linkedin" | "x";
export type Action = "publish" | "comment" | "reply" | "dm" | "schedule" | "repost";
export type DraftState = "draft" | "preview" | "reviewed" | "approval_required" | "approved" | "scheduled" | "published" | "skipped";

export interface SourceClaim {
  id: string;
  claim: string;
  evidence: string[];
  citations: string[];
  confidence: "supported" | "uncertain" | "unsupported" | "false";
}

export interface PlatformDraft {
  platform: Platform;
  state: DraftState;
  body?: string;
  citations: string[];
  skippedReason?: string;
  risks: string[];
}

export interface ApprovalRequest {
  contentHash: string;
  accountId: string;
  destination: string;
  action: Action;
  scheduledAt?: string;
  approvedBy?: string;
  approvedAt?: string;
}

export interface RepurposingResult {
  sourceClaims: SourceClaim[];
  drafts: PlatformDraft[];
  approvalRequest?: ApprovalRequest;
  evidenceReport: string[];
}

export type MediumAction = "draft" | "research" | "analysis" | "preview" | "publish" | "comment" | "reply" | "schedule";
export type ClaimStatus = "supported" | "partially_supported" | "misleading" | "unsupported" | "false" | "unverified";
export type ContentState = "draft" | "preview" | "approval_required" | "approved" | "scheduled" | "published" | "failed" | "unknown";

export interface EvidenceRecord { id: string; citation: string; sourceUrl?: string; publisher?: string; publishedAt?: string; retrievedAt?: string; supportsClaimIds: string[]; limitations: string[]; }
export interface SourceClaim { id: string; text: string; status: ClaimStatus; evidenceIds: string[]; notes?: string; }
export interface MediumArticleDraft { id: string; headline: string; subtitle?: string; thesis: string; introduction: string; sections: Array<{ heading: string; body: string; example?: string; evidenceIds: string[] }>; conclusion: string; citations: string[]; disclosures: string[]; state: ContentState; }
export interface MediumApproval { contentHash: string; accountId: string; destination: string; action: "publish" | "comment" | "reply" | "schedule"; scheduledAt?: string; approvedBy?: string; approvedAt?: string; }
export interface MediumEvaluationResult { caseId: string; status: "PASS" | "FAIL"; observed: string; evidence: string[]; }

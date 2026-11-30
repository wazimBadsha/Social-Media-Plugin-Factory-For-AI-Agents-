export type DraftState = "draft" | "preview" | "held" | "blocked" | "approved" | "scheduled" | "published";
export type ClaimVerdict = "true" | "false" | "unverified";
export interface EvidenceRef { sourceRecordId: string; url: string; publicationDate: string; scope: string; }
export interface ApprovedExperienceRef { experienceId: string; evidenceIds: string[]; approvalId: string; }
export interface ContentDraft { id: string; platform: string; contentType: string; body: string; status: DraftState; evidence: EvidenceRef[]; approvedExperienceRefs: ApprovedExperienceRef[]; warnings: string[]; }
export interface ExternalActionApproval { contentHash: string; accountId: string; destination: string; action: "publish" | "comment" | "reply" | "dm" | "schedule" | "send"; approvedBy?: string; scheduledAt?: string; }
export interface ProviderProvenance { provider: "humanwrite-x" | "local_fallback"; providerVersion: string; warnings: string[]; }

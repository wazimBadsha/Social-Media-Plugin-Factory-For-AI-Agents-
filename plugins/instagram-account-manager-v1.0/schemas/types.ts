export type ContentStatus = "draft" | "verified" | "approved" | "published";
export type InstagramContentType = "reel" | "caption" | "hashtag_set" | "story" | "carousel" | "comment_draft" | "dm_draft" | "posting_checklist";
export type RainFirstStage = "hook" | "tension" | "identity_bridge" | "core_loop_save_trigger" | "loop_cut";
export type ExternalAction = "publish" | "comment" | "reply" | "dm" | "schedule";

export interface SourceRef {
  id: string;
  title: string;
  url?: string;
  publisher?: string;
  publishedAt?: string;
  retrievedAt?: string;
  supportsClaimIds?: string[];
  limitations?: string[];
  status: "supported" | "partially_supported" | "false" | "unsupported" | "unverified";
}

export interface ClaimReview {
  claimId: string;
  text: string;
  status: "supported" | "partially_supported" | "false" | "unsupported" | "unverified";
  evidenceIds: string[];
  notes: string[];
}

export interface ReelSegment {
  stage: RainFirstStage;
  startSeconds: number;
  endSeconds: number;
  visual: string;
  voiceover?: string;
  subtitle?: string;
  logoAllowed: boolean;
  faceAllowed: boolean;
  introAllowed: boolean;
  saveTrigger?: string;
}

export interface InstagramDraft {
  id: string;
  platform: "instagram";
  contentType: InstagramContentType;
  title?: string;
  caption?: string;
  body?: string;
  hashtags: string[];
  reelSegments?: ReelSegment[];
  sources: SourceRef[];
  claims: ClaimReview[];
  status: ContentStatus;
  riskScore: number;
  rainFirstStatus?: "pass" | "fail" | "not_applicable";
}

export interface Approval {
  contentHash: string;
  accountId: string;
  destination: string;
  action: ExternalAction;
  approvedBy: string;
  approvedAt: string;
  scheduledAt?: string;
}

export interface PostingChecklist {
  captionReviewed: boolean;
  hashtagsReviewed: boolean;
  mediaRightsConfirmed: boolean;
  disclosuresReviewed: boolean;
  subtitlesAccessible: boolean;
  destinationConfirmed: boolean;
  humanApprovalRecorded: boolean;
}

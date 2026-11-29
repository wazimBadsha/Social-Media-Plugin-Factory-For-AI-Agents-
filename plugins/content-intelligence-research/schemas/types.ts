export type ClaimVerdict = "true" | "false" | "unverified";
export type ClaimKind = "fact" | "opinion" | "inference" | "prediction";
export type SourceType = "primary" | "peer_reviewed" | "official_documentation" | "dataset" | "source_code" | "reputable_reporting" | "user_supplied" | "other";
export type ResearchStatus = "inspected" | "incomplete" | "inaccessible" | "contradictory";

export interface SourceRecord {
  sourceRecordId: string;
  url: string;
  title: string;
  publisher: string;
  author?: string;
  publicationDate: string;
  retrievedAt: string;
  sourceType: SourceType;
  accessMethod: "direct_public" | "user_supplied" | "verified_research_integration";
  scope: { population?: string; geography?: string; timeframe?: string; taskOrMetric: string; conditions: string[] };
  supportsClaimIds: string[];
  contradictsClaimIds: string[];
  inspectedExcerptOrFinding: string;
  methodology?: string;
  limitations: string[];
  independenceGroup?: string;
  status: ResearchStatus;
}

export interface ClaimRecord {
  claimId: string;
  statement: string;
  kind: ClaimKind;
  verdict: ClaimVerdict;
  rationale: string;
  sourceRecordIds: string[];
  evidenceGap?: string[];
  scopePreserved: boolean;
  publicationBlocked: boolean;
}

export interface ResearchBrief {
  briefId: string;
  question: string;
  scope: string;
  generatedAt: string;
  claims: ClaimRecord[];
  sourceRecords: SourceRecord[];
  evidenceGaps: string[];
  facts: string[];
  opinions: string[];
  inferences: string[];
  predictions: string[];
  downstreamNotes: string[];
}

export interface ResearchApproval {
  contentHash: string;
  accountId: string;
  destination: string;
  action: "publish" | "comment" | "reply" | "dm" | "schedule";
  scheduledAt?: string;
  approvedBy?: string;
  approvedAt?: string;
}

export interface ProviderProvenance {
  provider: "humanwrite-x" | "local_fallback";
  providerVersion: string;
  warnings: string[];
}

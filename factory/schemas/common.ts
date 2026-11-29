export type ApprovalAction = 'schedule' | 'publish' | 'reply' | 'comment';
export interface EvidenceRef { id: string; url?: string; title?: string; retrievedAt?: string; }
export interface ApprovalBinding { contentHash: string; accountId: string; destination: string; action: ApprovalAction; approvedBy: string; approvedAt: string; scheduledAt?: string; }

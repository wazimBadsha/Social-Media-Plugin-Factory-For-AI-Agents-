export type RedditAction = 'skip' | 'reply' | 'contribute';
export type ExternalAction = 'schedule' | 'publish' | 'reply' | 'comment';
export interface SourceRef { id: string; title: string; url?: string; retrievedAt?: string; claim?: string; confidence: 'high' | 'medium' | 'low'; }
export interface RedditDraft { title?: string; body: string; subreddit: string; disclosure?: string; sources: SourceRef[]; riskScore: number; decision: RedditAction; }
export interface Approval { contentHash: string; accountId: string; destination: string; action: ExternalAction; approvedBy: string; approvedAt: string; scheduledAt?: string; }

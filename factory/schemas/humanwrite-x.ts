export interface HumanWriteXRequest { contractVersion: '1.0.0'; requestId: string; input: { text: string }; platformAdapter: string; intent: string; }
export interface HumanWriteXResponse { status: 'ok' | 'rejected' | 'error'; provider: 'humanwrite-x' | 'local_fallback'; providerVersion: string; refinedText?: string; warnings: string[]; }

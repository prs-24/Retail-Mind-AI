import type {
  StatCardData,
  ActivityItem,
  SystemHealthMetric,
  KnowledgeDocument,
  ChatMessage,
  Conversation,
  SuggestedQuestion,
  QueryVolumePoint,
  DocumentTypeSlice,
  EmbeddingBucket,
  TopSource,
  LatencyPoint,
  AccuracyPoint,
  LlmOption,
  EmbeddingModelOption,
} from '@/types';

export const DASHBOARD_STATS: StatCardData[] = [
  { id: 'docs-indexed', label: 'Documents Indexed', value: '48,213', delta: '+3.2%', deltaDirection: 'up', icon: 'FileText' },
  { id: 'queries-today', label: 'Queries Today', value: '6,904', delta: '+12.4%', deltaDirection: 'up', icon: 'MessageSquare' },
  { id: 'avg-response', label: 'Avg. Response Time', value: '1.82s', delta: '-0.14s', deltaDirection: 'up', icon: 'Timer' },
  { id: 'knowledge-sources', label: 'Knowledge Sources', value: '27', delta: '+2', deltaDirection: 'up', icon: 'Database' },
  { id: 'active-sessions', label: 'Active Sessions', value: '312', delta: '-4.1%', deltaDirection: 'down', icon: 'Users' },
];

export const RECENT_ACTIVITY: ActivityItem[] = [
  { id: 'a1', actor: 'Priya Nair', action: 'queried', target: 'Return policy for electronics category', timestamp: '2026-07-05T09:42:00Z', type: 'query' },
  { id: 'a2', actor: 'Arjun Mehta', action: 'uploaded', target: 'Q2_Vendor_Compliance_Report.pdf', timestamp: '2026-07-05T09:21:00Z', type: 'upload' },
  { id: 'a3', actor: 'System', action: 'completed indexing for', target: 'Warehouse_SOP_v4.docx', timestamp: '2026-07-05T08:58:00Z', type: 'system' },
  { id: 'a4', actor: 'Sneha Kulkarni', action: 'queried', target: 'SLA breach escalation matrix', timestamp: '2026-07-05T08:40:00Z', type: 'query' },
  { id: 'a5', actor: 'Rahul Verma', action: 'invited', target: 'Kavya Reddy to workspace', timestamp: '2026-07-05T08:12:00Z', type: 'user' },
  { id: 'a6', actor: 'System', action: 'flagged indexing failure for', target: 'Legacy_Catalog_Export.csv', timestamp: '2026-07-05T07:55:00Z', type: 'system' },
];

export const SYSTEM_HEALTH: SystemHealthMetric[] = [
  { id: 'h1', name: 'Retrieval API', status: 'operational', uptime: '99.98%' },
  { id: 'h2', name: 'Embedding Service', status: 'operational', uptime: '99.95%' },
  { id: 'h3', name: 'Vector Store', status: 'operational', uptime: '99.99%' },
  { id: 'h4', name: 'Document Ingestion Pipeline', status: 'degraded', uptime: '98.41%' },
  { id: 'h5', name: 'LLM Gateway', status: 'operational', uptime: '99.92%' },
];

export const LATEST_SEARCHES: { id: string; query: string; user: string; timestamp: string }[] = [
  { id: 's1', query: 'Refund turnaround time for COD orders', user: 'Priya Nair', timestamp: '2026-07-05T09:44:00Z' },
  { id: 's2', query: 'Vendor onboarding checklist v3', user: 'Rahul Verma', timestamp: '2026-07-05T09:38:00Z' },
  { id: 's3', query: 'Peak season staffing plan — warehouse east', user: 'Kavya Reddy', timestamp: '2026-07-05T09:30:00Z' },
  { id: 's4', query: 'Chargeback dispute SOP', user: 'Arjun Mehta', timestamp: '2026-07-05T09:12:00Z' },
  { id: 's5', query: 'Category-wise return rate Q2 2026', user: 'Sneha Kulkarni', timestamp: '2026-07-05T08:57:00Z' },
];

export const KNOWLEDGE_DOCUMENTS: KnowledgeDocument[] = [
  { id: 'd1', name: 'Warehouse_SOP_v4.docx', type: 'docx', sizeKb: 842, status: 'indexed', source: 'Ops Wiki', uploadedBy: 'Arjun Mehta', uploadedAt: '2026-07-05T08:40:00Z', chunkCount: 214 },
  { id: 'd2', name: 'Q2_Vendor_Compliance_Report.pdf', type: 'pdf', sizeKb: 3120, status: 'processing', source: 'Manual Upload', uploadedBy: 'Arjun Mehta', uploadedAt: '2026-07-05T09:21:00Z' },
  { id: 'd3', name: 'Return_Policy_Electronics.pdf', type: 'pdf', sizeKb: 512, status: 'indexed', source: 'Policy Repository', uploadedBy: 'Sneha Kulkarni', uploadedAt: '2026-07-04T14:12:00Z', chunkCount: 96 },
  { id: 'd4', name: 'Legacy_Catalog_Export.csv', type: 'csv', sizeKb: 15400, status: 'failed', source: 'Manual Upload', uploadedBy: 'Rahul Verma', uploadedAt: '2026-07-05T07:50:00Z', errorMessage: 'Unsupported delimiter detected in row 12,004' },
  { id: 'd5', name: 'SLA_Escalation_Matrix.xlsx', type: 'xlsx', sizeKb: 88, status: 'indexed', source: 'Ops Wiki', uploadedBy: 'Sneha Kulkarni', uploadedAt: '2026-07-03T11:02:00Z', chunkCount: 41 },
  { id: 'd6', name: 'Vendor_Onboarding_Checklist_v3.docx', type: 'docx', sizeKb: 276, status: 'indexed', source: 'Vendor Portal', uploadedBy: 'Kavya Reddy', uploadedAt: '2026-07-02T16:22:00Z', chunkCount: 58 },
  { id: 'd7', name: 'Chargeback_Dispute_SOP.pdf', type: 'pdf', sizeKb: 640, status: 'pending', source: 'Manual Upload', uploadedBy: 'Arjun Mehta', uploadedAt: '2026-07-05T10:02:00Z' },
  { id: 'd8', name: 'Peak_Season_Staffing_Plan.pdf', type: 'pdf', sizeKb: 1120, status: 'indexed', source: 'Ops Wiki', uploadedBy: 'Kavya Reddy', uploadedAt: '2026-06-30T09:15:00Z', chunkCount: 172 },
  { id: 'd9', name: 'Fraud_Detection_Rules.json', type: 'json', sizeKb: 44, status: 'indexed', source: 'Trust & Safety', uploadedBy: 'Rahul Verma', uploadedAt: '2026-06-28T13:44:00Z', chunkCount: 12 },
  { id: 'd10', name: 'Customer_Escalation_FAQ.html', type: 'html', sizeKb: 96, status: 'indexed', source: 'Support Portal', uploadedBy: 'Priya Nair', uploadedAt: '2026-06-27T10:30:00Z', chunkCount: 33 },
];

export const SUGGESTED_QUESTIONS: SuggestedQuestion[] = [
  { id: 'q1', text: 'What is the current SLA for warehouse-to-dispatch time?', category: 'Operations' },
  { id: 'q2', text: 'Summarize the return policy for electronics under ₹5,000', category: 'Policy' },
  { id: 'q3', text: 'What triggered the chargeback spike in Q2?', category: 'Trust & Safety' },
  { id: 'q4', text: 'List vendor onboarding steps for new sellers', category: 'Vendor Management' },
];

export const SAMPLE_CONVERSATIONS: Conversation[] = [
  { id: 'c1', title: 'Return policy — electronics category', updatedAt: '2026-07-05T09:44:00Z', messageCount: 6, pinned: true },
  { id: 'c2', title: 'Vendor onboarding checklist v3', updatedAt: '2026-07-05T09:10:00Z', messageCount: 4 },
  { id: 'c3', title: 'Peak season staffing — warehouse east', updatedAt: '2026-07-04T17:22:00Z', messageCount: 9 },
  { id: 'c4', title: 'Chargeback dispute SOP walkthrough', updatedAt: '2026-07-04T11:05:00Z', messageCount: 3 },
  { id: 'c5', title: 'Category-wise return rate, Q2 2026', updatedAt: '2026-07-03T15:38:00Z', messageCount: 5 },
];

export const SAMPLE_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    role: 'user',
    content: 'What is our refund turnaround time for cash-on-delivery orders?',
    timestamp: '2026-07-05T09:41:20Z',
  },
  {
    id: 'm2',
    role: 'assistant',
    content:
      'For cash-on-delivery orders, refunds are processed to the customer\u2019s bank account within 5\u20137 business days after the returned item passes warehouse quality check. If the QC step fails, the refund is held and routed to the Trust & Safety queue for manual review. Store-credit refunds are issued instantly upon QC approval.',
    timestamp: '2026-07-05T09:41:26Z',
    latencyMs: 1840,
    confidence: 94,
    feedback: null,
    citations: [
      {
        id: 'cit1',
        sourceTitle: 'Return_Policy_Electronics.pdf',
        sourceType: 'document',
        snippet: 'COD refunds are settled within 5-7 business days post successful QC at the return warehouse.',
        confidence: 96,
        page: 4,
      },
      {
        id: 'cit2',
        sourceTitle: 'Warehouse_SOP_v4.docx',
        sourceType: 'document',
        snippet: 'Failed QC items are auto-routed to the Trust & Safety review queue within 2 hours.',
        confidence: 89,
        page: 12,
      },
    ],
  },
];

export const QUERY_VOLUME: QueryVolumePoint[] = [
  { date: 'Jun 29', queries: 5820, uniqueUsers: 412 },
  { date: 'Jun 30', queries: 6104, uniqueUsers: 438 },
  { date: 'Jul 1', queries: 5760, uniqueUsers: 401 },
  { date: 'Jul 2', queries: 6320, uniqueUsers: 452 },
  { date: 'Jul 3', queries: 6890, uniqueUsers: 470 },
  { date: 'Jul 4', queries: 6510, uniqueUsers: 447 },
  { date: 'Jul 5', queries: 6904, uniqueUsers: 481 },
];

export const DOCUMENT_TYPE_DISTRIBUTION: DocumentTypeSlice[] = [
  { type: 'PDF', count: 21400, color: '#2563EB' },
  { type: 'DOCX', count: 12300, color: '#16A34A' },
  { type: 'CSV', count: 7900, color: '#F59E0B' },
  { type: 'HTML', count: 4200, color: '#0EA5E9' },
  { type: 'JSON', count: 2413, color: '#64748B' },
];

export const EMBEDDING_DISTRIBUTION: EmbeddingBucket[] = [
  { bucket: '0.0\u20130.2', count: 820 },
  { bucket: '0.2\u20130.4', count: 2140 },
  { bucket: '0.4\u20130.6', count: 6320 },
  { bucket: '0.6\u20130.8', count: 15840 },
  { bucket: '0.8\u20131.0', count: 23093 },
];

export const TOP_SOURCES: TopSource[] = [
  { name: 'Warehouse_SOP_v4.docx', hits: 3120, accuracy: 96.2 },
  { name: 'Return_Policy_Electronics.pdf', hits: 2840, accuracy: 94.8 },
  { name: 'Vendor_Onboarding_Checklist_v3.docx', hits: 1990, accuracy: 91.4 },
  { name: 'SLA_Escalation_Matrix.xlsx', hits: 1704, accuracy: 93.1 },
  { name: 'Chargeback_Dispute_SOP.pdf', hits: 1382, accuracy: 88.6 },
];

export const LATENCY_TREND: LatencyPoint[] = [
  { date: 'Jun 29', p50: 1620, p95: 3040 },
  { date: 'Jun 30', p50: 1580, p95: 2980 },
  { date: 'Jul 1', p50: 1710, p95: 3120 },
  { date: 'Jul 2', p50: 1690, p95: 3050 },
  { date: 'Jul 3', p50: 1540, p95: 2870 },
  { date: 'Jul 4', p50: 1820, p95: 3210 },
  { date: 'Jul 5', p50: 1590, p95: 2940 },
];

export const ACCURACY_TREND: AccuracyPoint[] = [
  { date: 'Jun 29', accuracy: 91.2 },
  { date: 'Jun 30', accuracy: 91.8 },
  { date: 'Jul 1', accuracy: 92.4 },
  { date: 'Jul 2', accuracy: 92.1 },
  { date: 'Jul 3', accuracy: 93.0 },
  { date: 'Jul 4', accuracy: 93.6 },
  { date: 'Jul 5', accuracy: 94.1 },
];

export const LLM_OPTIONS: LlmOption[] = [
  { id: 'claude-sonnet-5', name: 'Claude Sonnet 5', provider: 'Anthropic', contextWindow: '200K tokens' },
  { id: 'claude-opus-4-8', name: 'Claude Opus 4.8', provider: 'Anthropic', contextWindow: '200K tokens' },
  { id: 'claude-haiku-4-5', name: 'Claude Haiku 4.5', provider: 'Anthropic', contextWindow: '200K tokens' },
  { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', provider: 'OpenAI', contextWindow: '128K tokens' },
];

export const EMBEDDING_MODEL_OPTIONS: EmbeddingModelOption[] = [
  { id: 'voyage-3-large', name: 'Voyage 3 Large', dimensions: 1536 },
  { id: 'text-embedding-3-large', name: 'OpenAI text-embedding-3-large', dimensions: 3072 },
  { id: 'bge-large-en', name: 'BGE Large EN v1.5', dimensions: 1024 },
];

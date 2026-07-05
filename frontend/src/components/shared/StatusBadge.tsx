import { CheckCircle2, Clock, Loader2, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { DocumentStatus } from '@/types';

const STATUS_CONFIG: Record<DocumentStatus, { label: string; variant: 'success' | 'warning' | 'info' | 'danger'; icon: typeof CheckCircle2 }> = {
  indexed: { label: 'Indexed', variant: 'success', icon: CheckCircle2 },
  pending: { label: 'Pending', variant: 'warning', icon: Clock },
  processing: { label: 'Processing', variant: 'info', icon: Loader2 },
  failed: { label: 'Failed', variant: 'danger', icon: XCircle },
};

export function StatusBadge({ status }: { status: DocumentStatus }) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;
  return (
    <Badge variant={config.variant}>
      <Icon className={`h-3 w-3 ${status === 'processing' ? 'animate-spin' : ''}`} />
      {config.label}
    </Badge>
  );
}

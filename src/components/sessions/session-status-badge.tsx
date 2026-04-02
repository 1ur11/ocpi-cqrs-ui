import { Badge, type badgeVariants } from '@/components/ui/badge';
import { SessionStatus } from '@/lib/types/session';
import type { VariantProps } from 'class-variance-authority';

type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];

const STATUS_CONFIG: Record<
  SessionStatus,
  { variant: BadgeVariant; label: string }
> = {
  [SessionStatus.ACTIVE]: { variant: 'success', label: 'Active' },
  [SessionStatus.COMPLETED]: { variant: 'secondary', label: 'Completed' },
  [SessionStatus.PENDING]: { variant: 'warning', label: 'Pending' },
  [SessionStatus.INVALID]: { variant: 'destructive', label: 'Invalid' },
};

export function SessionStatusBadge({ status }: { status: SessionStatus }) {
  const config = STATUS_CONFIG[status] ?? {
    variant: 'outline' as const,
    label: status,
  };
  return <Badge variant={config.variant}>{config.label}</Badge>;
}

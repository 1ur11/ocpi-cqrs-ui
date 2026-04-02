import { Badge } from '@/components/ui/badge';
import type { EvseStatus } from '@/lib/types/location';

const variantMap: Record<
  EvseStatus,
  {
    variant: 'success' | 'warning' | 'destructive' | 'secondary' | 'outline';
    pulse: boolean;
  }
> = {
  AVAILABLE: { variant: 'success', pulse: false },
  CHARGING: { variant: 'warning', pulse: true },
  BLOCKED: { variant: 'destructive', pulse: false },
  OUT_OF_ORDER: { variant: 'destructive', pulse: false },
  REMOVED: { variant: 'outline', pulse: false },
};

interface EvseStatusBadgeProps {
  status: EvseStatus;
}

export function EvseStatusBadge({ status }: EvseStatusBadgeProps) {
  const { variant, pulse } = variantMap[status] ?? {
    variant: 'secondary',
    pulse: false,
  };
  return (
    <Badge variant={variant} className={pulse ? 'animate-pulse' : undefined}>
      {status}
    </Badge>
  );
}

import { Badge } from '@/components/ui/badge';

const eventColorMap: Record<string, string> = {
  SessionStartedEvent:
    'border-transparent bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
  SessionUpdatedEvent:
    'border-transparent bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
  SessionCompletedEvent:
    'border-transparent bg-secondary text-secondary-foreground',
};

interface EventTypeBadgeProps {
  eventType: string;
}

export function EventTypeBadge({ eventType }: EventTypeBadgeProps) {
  const colorClass =
    eventColorMap[eventType] ??
    'border-transparent bg-muted text-muted-foreground';
  return (
    <Badge className={colorClass}>
      {eventType.replace('Session', '').replace('Event', '')}
    </Badge>
  );
}

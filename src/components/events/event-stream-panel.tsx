'use client';

import { GitBranch } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { EventTypeBadge } from './event-type-badge';
import { useEvents } from '@/hooks/use-events';
import type {
  EventStoreResponse,
  SessionEventType,
  StoredEvent,
} from '@/lib/types/event';
import { MAX_RECENT_EVENTS } from '@/lib/constants';
import { cn } from '@/lib/utils';

function formatRelativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  return `${Math.floor(diffMin / 60)}h ago`;
}

function formatCurrency(cost: unknown, currency: unknown): string {
  if (typeof cost !== 'number' || typeof currency !== 'string') return '';
  return new Intl.NumberFormat('en-NL', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(cost);
}

function eventDetail(event: StoredEvent): string {
  switch (event.event_type) {
    case 'SessionStartedEvent': {
      const { location_id, evse_uid, auth_method, currency } = event.data;
      return [`${location_id}/${evse_uid}`, auth_method, currency]
        .filter(Boolean)
        .join(' · ');
    }
    case 'SessionUpdatedEvent': {
      const { kwh, total_cost, currency } = event.data;
      return [
        `${kwh.toFixed(2)} kWh`,
        formatCurrency(total_cost, currency ?? 'EUR'),
      ]
        .filter(Boolean)
        .join(' · ');
    }
    case 'SessionCompletedEvent': {
      const { kwh, total_cost, currency, start_date_time, end_date_time } =
        event.data;
      const mins = Math.round(
        (new Date(end_date_time).getTime() -
          new Date(start_date_time).getTime()) /
          60_000,
      );
      return [
        `${kwh.toFixed(2)} kWh`,
        formatCurrency(total_cost, currency ?? 'EUR'),
        `${mins}m`,
      ]
        .filter(Boolean)
        .join(' · ');
    }
  }
}

const rowBorderMap: Record<SessionEventType, string> = {
  SessionStartedEvent: 'border-l-emerald-500',
  SessionUpdatedEvent: 'border-l-blue-500',
  SessionCompletedEvent: 'border-l-muted-foreground',
};

interface EventStreamPanelProps {
  initialData?: EventStoreResponse;
}

export function EventStreamPanel({ initialData }: EventStreamPanelProps) {
  const { data, isError } = useEvents(initialData);

  const recentEvents = data?.events
    ? [...data.events].reverse().slice(0, MAX_RECENT_EVENTS)
    : [];

  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <GitBranch className="size-4" />
            Event Stream
          </CardTitle>
          {data && (
            <span className="text-muted-foreground text-xs">
              {data.total} events · {data.aggregates} sessions
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-72 px-4 pb-4">
          {isError && (
            <p className="text-muted-foreground text-sm">
              Failed to load events.
            </p>
          )}
          {recentEvents.length === 0 && !isError && (
            <p className="text-muted-foreground text-sm">
              No events yet. Start a simulation.
            </p>
          )}
          <div className="flex flex-col gap-1.5">
            {recentEvents.map((event) => {
              const detail = eventDetail(event);
              return (
                <div
                  key={event.id}
                  className={cn(
                    'bg-muted/30 flex items-center gap-2 rounded-md border border-l-2 px-3 py-2',
                    rowBorderMap[event.event_type],
                  )}
                >
                  <EventTypeBadge eventType={event.event_type} />
                  {detail && (
                    <span className="text-muted-foreground min-w-0 flex-1 truncate text-xs">
                      {detail}
                    </span>
                  )}
                  <span className="text-muted-foreground shrink-0 font-mono text-xs">
                    {event.aggregate_id.slice(0, 8)}
                  </span>
                  <span className="text-muted-foreground shrink-0 text-xs">
                    {formatRelativeTime(event.created_at)}
                  </span>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

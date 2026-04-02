'use client';

import { Zap, Activity, Database, Bot } from 'lucide-react';
import { StatCard } from './stat-card';
import { useSessions } from '@/hooks/use-sessions';
import { useEvents } from '@/hooks/use-events';
import { useActiveSimulations } from '@/hooks/use-simulator';
import type { SessionReadModel } from '@/lib/types/session';
import type { EventStoreResponse } from '@/lib/types/event';

interface StatsBarProps {
  initialSessions?: SessionReadModel[];
  initialEvents?: EventStoreResponse;
}

export function StatsBar({ initialSessions, initialEvents }: StatsBarProps) {
  const { data: sessions = [] } = useSessions(initialSessions);
  const { data: eventsData } = useEvents(initialEvents);
  const { data: simulations = [] } = useActiveSimulations();

  const activeSessions = sessions.filter((s) => s.status === 'ACTIVE').length;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <StatCard
        icon={Database}
        value={eventsData?.total ?? 0}
        label="Total Events"
      />
      <StatCard icon={Zap} value={sessions.length} label="Total Sessions" />
      <StatCard
        icon={Activity}
        value={activeSessions}
        label="Active Charging"
        accent={activeSessions > 0}
      />
      <StatCard
        icon={Bot}
        value={simulations.length}
        label="Active Simulations"
        accent={simulations.length > 0}
      />
    </div>
  );
}

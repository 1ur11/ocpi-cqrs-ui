'use client';

import { useState } from 'react';
import { StatsBar } from './stats-bar';
import { LocationsPanel } from '@/components/locations/locations-panel';
import { SimulatorPanel } from '@/components/simulator/simulator-panel';
import { EventStreamPanel } from '@/components/events/event-stream-panel';
import { SessionsTable } from '@/components/sessions/sessions-table';
import { Separator } from '@/components/ui/separator';
import type { SessionReadModel } from '@/lib/types/session';
import type { Location, Evse } from '@/lib/types/location';
import type { EventStoreResponse } from '@/lib/types/event';

interface DashboardProps {
  initialSessions?: SessionReadModel[];
  initialLocations?: Location[];
  initialEvents?: EventStoreResponse;
}

export function Dashboard({
  initialSessions,
  initialLocations,
  initialEvents,
}: DashboardProps) {
  const [dialogPrefill, setDialogPrefill] = useState<
    { location: Location; evse: Evse; connectorId: string } | undefined
  >();

  return (
    <main className="flex flex-col gap-6 p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            OCPI CQRS Dashboard
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Live view — sessions, locations, and event stream refresh every 5s
          </p>
        </div>
      </div>

      {/* Stats */}
      <StatsBar
        initialSessions={initialSessions}
        initialEvents={initialEvents}
      />

      <Separator />

      {/* Middle columns: Locations | Simulator | Events */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <LocationsPanel
          initialData={initialLocations}
          onStartCharging={(location, evse, connectorId) =>
            setDialogPrefill({ location, evse, connectorId })
          }
        />
        <SimulatorPanel
          dialogPrefill={dialogPrefill}
          onDialogPrefillClear={() => setDialogPrefill(undefined)}
        />
        <EventStreamPanel initialData={initialEvents} />
      </div>

      <Separator />

      {/* Sessions table */}
      <div>
        <h2 className="mb-3 text-base font-medium">Charging Sessions</h2>
        <SessionsTable initialData={initialSessions} />
      </div>
    </main>
  );
}

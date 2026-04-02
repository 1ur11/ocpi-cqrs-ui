'use client';

import { type ColumnDef } from '@tanstack/react-table';
import { SessionStatusBadge } from './session-status-badge';
import { SessionStatus, type SessionReadModel } from '@/lib/types/session';

function formatRelativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const s = Math.floor(diffMs / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(
    new Date(iso),
  );
}

function formatDuration(startIso: string, endIso?: string): string {
  const ms =
    (endIso ? new Date(endIso) : new Date()).getTime() -
    new Date(startIso).getTime();
  const totalMin = Math.floor(ms / 60_000);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export const sessionsColumns: ColumnDef<SessionReadModel>[] = [
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ getValue }) => (
      <SessionStatusBadge status={getValue() as SessionStatus} />
    ),
    enableSorting: true,
  },
  {
    accessorKey: 'id',
    header: 'Session ID',
    cell: ({ getValue }) => {
      const id = getValue() as string;
      return (
        <span className="text-muted-foreground font-mono text-xs" title={id}>
          {id.slice(0, 8)}…
        </span>
      );
    },
    enableSorting: false,
  },
  {
    id: 'location',
    header: 'Location / EVSE',
    accessorFn: (row) => `${row.location_id} / ${row.evse_uid}`,
    cell: ({ getValue }) => (
      <span className="font-mono text-xs">{getValue() as string}</span>
    ),
    enableSorting: true,
  },
  {
    accessorKey: 'token_uid',
    header: 'Token',
    cell: ({ getValue }) => (
      <span className="text-muted-foreground font-mono text-xs">
        {getValue() as string}
      </span>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'kwh',
    header: 'kWh',
    cell: ({ getValue }) => (
      <span className="tabular-nums">{(getValue() as number).toFixed(2)}</span>
    ),
    enableSorting: true,
  },
  {
    accessorKey: 'total_cost',
    header: 'Cost',
    cell: ({ row }) => {
      const { total_cost, currency } = row.original;
      return (
        <span className="tabular-nums">
          {new Intl.NumberFormat('en', {
            style: 'currency',
            currency,
            minimumFractionDigits: 2,
          }).format(total_cost)}
        </span>
      );
    },
    enableSorting: true,
  },
  {
    accessorKey: 'start_date_time',
    header: 'Started',
    cell: ({ getValue }) => {
      const iso = getValue() as string;
      return (
        <span className="text-muted-foreground" title={iso}>
          {formatRelativeTime(iso)}
        </span>
      );
    },
    enableSorting: true,
  },
  {
    id: 'duration',
    header: 'Duration',
    cell: ({ row }) => (
      <span className="text-muted-foreground tabular-nums">
        {formatDuration(
          row.original.start_date_time,
          row.original.end_date_time,
        )}
      </span>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'last_updated',
    header: 'Last Updated',
    cell: ({ getValue }) => {
      const iso = getValue() as string;
      return (
        <span className="text-muted-foreground" title={iso}>
          {formatRelativeTime(iso)}
        </span>
      );
    },
    enableSorting: true,
  },
];

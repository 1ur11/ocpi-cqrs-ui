import type { OcpiResponse, SessionReadModel } from '@/lib/types/session';

// Server-only — never exposed to the browser bundle.
const API_BASE = process.env.API_URL ?? 'http://localhost:3000';

export async function fetchSessions(): Promise<SessionReadModel[]> {
  const res = await fetch(`${API_BASE}/cpo/sessions`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`Sessions API responded with ${res.status}`);
  }

  const body: OcpiResponse<SessionReadModel[]> = await res.json();

  if (body.status_code !== 1000) {
    throw new Error(body.status_message ?? `OCPI error ${body.status_code}`);
  }

  return body.data ?? [];
}

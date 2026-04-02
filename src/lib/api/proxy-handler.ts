import { NextResponse } from 'next/server';

/** Shared error-to-response handler for API proxy routes. */
export function proxyError(err: unknown, fallbackMessage: string) {
  const message = err instanceof Error ? err.message : fallbackMessage;
  return NextResponse.json({ error: message }, { status: 502 });
}

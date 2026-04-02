import { NextResponse } from 'next/server';
import { fetchSessions } from '@/lib/api/sessions';
import { proxyError } from '@/lib/api/proxy-handler';

// Proxy for the browser — hides the backend URL and is the future home of auth headers.
// Server Components call fetchSessions() directly (skip this route to avoid a useless hop).
export async function GET() {
  try {
    const sessions = await fetchSessions();
    return NextResponse.json(sessions);
  } catch (err) {
    return proxyError(err, 'Failed to fetch sessions');
  }
}

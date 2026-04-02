import { SessionsTable } from '@/components/sessions/sessions-table';
import { fetchSessions } from '@/lib/api/sessions';

export const metadata = {
  title: 'Sessions — OCPI CQRS',
};

export default async function SessionsPage() {
  // Fetch on the server for a fast first paint.
  // The client (SessionsTable → useSessions) takes over with polling from here.
  let initialData;
  try {
    initialData = await fetchSessions();
  } catch {
    // Backend may be unavailable during dev. The client will retry on mount.
    initialData = undefined;
  }

  return (
    <main className="flex flex-col gap-6 p-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Charging Sessions
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Live projection — refreshes every 5 seconds
        </p>
      </div>
      <SessionsTable initialData={initialData} />
    </main>
  );
}

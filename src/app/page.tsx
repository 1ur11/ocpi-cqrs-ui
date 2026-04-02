import { Dashboard } from '@/components/dashboard/dashboard';
import { fetchSessions } from '@/lib/api/sessions';
import { fetchLocations } from '@/lib/api/locations';
import { fetchEvents } from '@/lib/api/events';

export const metadata = {
  title: 'Dashboard — OCPI CQRS',
};

export default async function Home() {
  const [sessions, locations, events] = await Promise.allSettled([
    fetchSessions(),
    fetchLocations(),
    fetchEvents(),
  ]);

  return (
    <Dashboard
      initialSessions={
        sessions.status === 'fulfilled' ? sessions.value : undefined
      }
      initialLocations={
        locations.status === 'fulfilled' ? locations.value : undefined
      }
      initialEvents={events.status === 'fulfilled' ? events.value : undefined}
    />
  );
}

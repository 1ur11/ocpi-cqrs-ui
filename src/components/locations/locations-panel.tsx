'use client';

import { MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { EvseTile } from './evse-tile';
import { useLocations } from '@/hooks/use-locations';
import type { Location, Evse } from '@/lib/types/location';

interface LocationsPanelProps {
  initialData?: Location[];
  onStartCharging: (
    location: Location,
    evse: Evse,
    connectorId: string,
  ) => void;
}

export function LocationsPanel({
  initialData,
  onStartCharging,
}: LocationsPanelProps) {
  const { data: locations = [], isError } = useLocations(initialData);

  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <MapPin className="size-4" />
          Charging Infrastructure
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-72 px-4 pb-4">
          {isError && (
            <p className="text-muted-foreground text-sm">
              Failed to load locations.
            </p>
          )}
          {locations.length === 0 && !isError && (
            <p className="text-muted-foreground text-sm">No locations found.</p>
          )}
          <div className="flex flex-col gap-4">
            {locations.map((location, idx) => (
              <div
                key={`${location.country_code}-${location.party_id}-${location.id}`}
              >
                {idx > 0 && <Separator className="mb-4" />}
                <div className="mb-2">
                  <p className="text-sm font-medium">{location.name}</p>
                  <p className="text-muted-foreground text-xs">
                    {location.address}, {location.city}
                  </p>
                </div>
                <div className="flex flex-col gap-1.5">
                  {location.evses.map((evse) => (
                    <EvseTile
                      key={evse.uid}
                      evse={evse}
                      location={location}
                      onStartCharging={onStartCharging}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

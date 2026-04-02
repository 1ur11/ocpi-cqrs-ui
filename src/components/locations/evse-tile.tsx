import { Plug, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EvseStatusBadge } from './evse-status-badge';
import type { Evse, Location } from '@/lib/types/location';

const connectorLabels: Record<string, string> = {
  IEC_62196_T2: 'Type 2',
  IEC_62196_T2_COMBO: 'CCS2',
  CHADEMO: 'CHAdeMO',
  DOMESTIC_E: 'Schuko',
};

interface EvseTileProps {
  evse: Evse;
  location: Location;
  onStartCharging: (
    location: Location,
    evse: Evse,
    connectorId: string,
  ) => void;
}

export function EvseTile({ evse, location, onStartCharging }: EvseTileProps) {
  const isAvailable = evse.status === 'AVAILABLE';
  const primaryConnector = evse.connectors[0];

  return (
    <div className="bg-card flex items-start justify-between rounded-lg border p-3 text-sm">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Plug className="text-muted-foreground size-3.5" />
          <span className="text-muted-foreground font-mono text-xs">
            {evse.uid}
          </span>
          <EvseStatusBadge status={evse.status} />
        </div>
        {primaryConnector && (
          <div className="text-muted-foreground flex items-center gap-1 text-xs">
            <Zap className="size-3" />
            <span>
              {connectorLabels[primaryConnector.standard] ??
                primaryConnector.standard}
              {' · '}
              {primaryConnector.max_electric_power >= 1000
                ? `${(primaryConnector.max_electric_power / 1000).toFixed(0)} kW`
                : `${primaryConnector.max_electric_power} W`}
            </span>
          </div>
        )}
      </div>
      {isAvailable && primaryConnector && (
        <Button
          size="sm"
          variant="outline"
          className="h-7 text-xs"
          onClick={() => onStartCharging(location, evse, primaryConnector.id)}
        >
          Start
        </Button>
      )}
    </div>
  );
}

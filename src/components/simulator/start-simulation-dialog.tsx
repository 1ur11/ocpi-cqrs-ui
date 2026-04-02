'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { useCarModels, useStartSimulation } from '@/hooks/use-simulator';
import { useLocations } from '@/hooks/use-locations';
import type { Location, Evse } from '@/lib/types/location';
import type { SimulateChargingDto } from '@/lib/types/simulator';
import { SIMULATION_DEFAULTS } from '@/lib/constants';

interface Prefill {
  location: Location;
  evse: Evse;
  connectorId: string;
}

interface StartSimulationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pre-fill when launched from an EVSE tile */
  prefill?: Prefill;
}

export function StartSimulationDialog({
  open,
  onOpenChange,
  prefill,
}: StartSimulationDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Start Charging Simulation</DialogTitle>
        </DialogHeader>
        {/* Key forces remount on open/prefill change — no useEffect needed for reset */}
        {open && (
          <SimulationForm
            key={
              prefill ? `${prefill.location.id}-${prefill.evse.uid}` : 'empty'
            }
            prefill={prefill}
            onClose={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

function SimulationForm({
  prefill,
  onClose,
}: {
  prefill?: Prefill;
  onClose: () => void;
}) {
  const { data: locations = [] } = useLocations();
  const { data: models = [] } = useCarModels();
  const startMutation = useStartSimulation();

  const [locationId, setLocationId] = useState(prefill?.location.id ?? '');
  const [evseUid, setEvseUid] = useState(prefill?.evse.uid ?? '');
  const [connectorId, setConnectorId] = useState(prefill?.connectorId ?? '');
  const [carModel, setCarModel] = useState('');
  const [batteryLevel, setBatteryLevel] = useState<number[]>([
    SIMULATION_DEFAULTS.BATTERY_LEVEL,
  ]);
  const [targetSoc, setTargetSoc] = useState<number[]>([
    SIMULATION_DEFAULTS.TARGET_SOC,
  ]);

  const selectedLocation = locations.find((l) => l.id === locationId);
  const availableEvses =
    selectedLocation?.evses.filter((e) => e.status === 'AVAILABLE') ?? [];
  const selectedEvse = selectedLocation?.evses.find((e) => e.uid === evseUid);

  const handleLocationChange = (val: string) => {
    setLocationId(val);
    setEvseUid('');
    setConnectorId('');
  };

  const handleEvseChange = (val: string) => {
    setEvseUid(val);
    setConnectorId('');
  };

  const handleSubmit = async () => {
    if (!locationId || !evseUid || !connectorId || !selectedLocation) return;

    const dto: SimulateChargingDto = {
      country_code: selectedLocation.country_code,
      party_id: selectedLocation.party_id,
      location_id: locationId,
      evse_uid: evseUid,
      connector_id: connectorId,
      car_model: carModel || undefined,
      battery_level: batteryLevel[0],
      target_soc: targetSoc[0],
    };

    await startMutation.mutateAsync(dto);
    onClose();
  };

  const canSubmit =
    locationId && evseUid && connectorId && !startMutation.isPending;

  return (
    <>
      <div className="flex flex-col gap-4 py-2">
        <div className="flex flex-col gap-1.5">
          <Label>Location</Label>
          <Select value={locationId} onValueChange={handleLocationChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select location…" />
            </SelectTrigger>
            <SelectContent>
              {locations.map((l) => (
                <SelectItem key={l.id} value={l.id}>
                  {l.name} — {l.city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>EVSE</Label>
          <Select
            value={evseUid}
            onValueChange={handleEvseChange}
            disabled={!locationId}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select EVSE…" />
            </SelectTrigger>
            <SelectContent>
              {availableEvses.map((e) => (
                <SelectItem key={e.uid} value={e.uid}>
                  {e.uid}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Connector</Label>
          <Select
            value={connectorId}
            onValueChange={setConnectorId}
            disabled={!evseUid}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select connector…" />
            </SelectTrigger>
            <SelectContent>
              {selectedEvse?.connectors.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.id} — {c.standard} (
                  {c.max_electric_power >= 1000
                    ? `${(c.max_electric_power / 1000).toFixed(0)} kW`
                    : `${c.max_electric_power} W`}
                  )
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>
            Car Model <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Select value={carModel} onValueChange={setCarModel}>
            <SelectTrigger>
              <SelectValue placeholder="Random" />
            </SelectTrigger>
            <SelectContent>
              {models.map((m) => (
                <SelectItem key={m.model} value={m.model}>
                  {m.model} — {m.battery_kwh} kWh
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between">
            <Label>Starting Battery Level</Label>
            <span className="text-muted-foreground text-sm">
              {batteryLevel[0]}%
            </span>
          </div>
          <Slider
            min={5}
            max={90}
            step={5}
            value={batteryLevel}
            onValueChange={setBatteryLevel}
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between">
            <Label>Target SoC</Label>
            <span className="text-muted-foreground text-sm">
              {targetSoc[0]}%
            </span>
          </div>
          <Slider
            min={50}
            max={100}
            step={5}
            value={targetSoc}
            onValueChange={setTargetSoc}
          />
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={() => void handleSubmit()} disabled={!canSubmit}>
          {startMutation.isPending ? 'Starting…' : 'Start Simulation'}
        </Button>
      </DialogFooter>
    </>
  );
}

import { Car, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import type { ActiveSimulation } from '@/lib/types/simulator';

interface ActiveSimulationCardProps {
  simulation: ActiveSimulation;
  onStop: (transactionId: string) => void;
  isStopping: boolean;
}

export function ActiveSimulationCard({
  simulation,
  onStop,
  isStopping,
}: ActiveSimulationCardProps) {
  const socProgress = Math.min(
    100,
    (simulation.current_soc_pct / simulation.target_soc) * 100,
  );

  return (
    <div className="bg-card rounded-lg border p-3 text-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Car className="text-muted-foreground size-4 shrink-0" />
          <span className="text-xs font-medium">{simulation.car_model}</span>
        </div>
        <Button
          size="sm"
          variant="outline"
          className="h-6 shrink-0 px-2 text-xs"
          onClick={() => onStop(simulation.transaction_id)}
          disabled={isStopping}
        >
          <Square className="mr-1 size-3" />
          Stop
        </Button>
      </div>
      <div className="mt-2 space-y-1">
        <div className="text-muted-foreground flex justify-between text-xs">
          <span>
            SoC: {simulation.current_soc_pct.toFixed(1)}% →{' '}
            {simulation.target_soc}%
          </span>
          <span>{simulation.current_kwh.toFixed(2)} kWh</span>
        </div>
        <Progress value={socProgress} className="h-1.5" />
      </div>
    </div>
  );
}

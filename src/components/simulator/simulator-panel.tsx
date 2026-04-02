'use client';

import { useState } from 'react';
import { Plus, Bot } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ActiveSimulationCard } from './active-simulation-card';
import { StartSimulationDialog } from './start-simulation-dialog';
import { useActiveSimulations, useStopSimulation } from '@/hooks/use-simulator';
import type { Location, Evse } from '@/lib/types/location';

interface SimulatorPanelProps {
  dialogPrefill?: { location: Location; evse: Evse; connectorId: string };
  onDialogPrefillClear: () => void;
}

export function SimulatorPanel({
  dialogPrefill,
  onDialogPrefillClear,
}: SimulatorPanelProps) {
  const { data: simulations = [], isError } = useActiveSimulations();
  const stopMutation = useStopSimulation();
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleDialogOpenChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open) onDialogPrefillClear();
  };

  // If a prefill arrives from the locations panel, open the dialog
  const effectivePrefill = dialogPrefill;
  const isDialogOpen = dialogOpen || !!dialogPrefill;

  return (
    <>
      <Card className="flex flex-col">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Bot className="size-4" />
            Simulator
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-3 pt-0">
          {isError && (
            <p className="text-muted-foreground text-sm">
              Simulator unavailable.
            </p>
          )}
          <div className="min-h-0 flex-1">
            <ScrollArea className="h-full">
              <div className="flex flex-col gap-2 pr-3">
                {simulations.length === 0 && !isError && (
                  <p className="text-muted-foreground text-sm">
                    No active simulations.
                  </p>
                )}
                {simulations.map((sim) => (
                  <ActiveSimulationCard
                    key={sim.transaction_id}
                    simulation={sim}
                    onStop={(id) => stopMutation.mutate(id)}
                    isStopping={
                      stopMutation.isPending &&
                      stopMutation.variables === sim.transaction_id
                    }
                  />
                ))}
              </div>
            </ScrollArea>
          </div>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => setDialogOpen(true)}
          >
            <Plus className="mr-2 size-4" />
            Start New Simulation
          </Button>
        </CardContent>
      </Card>

      <StartSimulationDialog
        open={isDialogOpen}
        onOpenChange={handleDialogOpenChange}
        prefill={effectivePrefill}
      />
    </>
  );
}

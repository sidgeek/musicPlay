'use client';

import { Slider } from '@/components/ui/slider';
import { usePlayer } from '@/hooks/usePlayer';
import { formatTime } from '@/lib/utils';

export function ProgressBar() {
  const { state, actions } = usePlayer();

  const handleValueChange = (value: number[]) => {
    actions.seek(value[0]);
  };

  return (
    <div className="w-full space-y-2">
      <Slider
        value={[state.currentTime]}
        max={state.duration || 100}
        step={0.1}
        onValueChange={handleValueChange}
        className="w-full"
      />
      <div className="flex justify-between text-sm text-gray-500">
        <span>{formatTime(state.currentTime)}</span>
        <span>{formatTime(state.duration)}</span>
      </div>
    </div>
  );
}

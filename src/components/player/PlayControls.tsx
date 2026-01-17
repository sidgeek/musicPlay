'use client';

import { Button } from '@/components/ui/button';
import { Play, Pause, SkipBack, SkipForward, Repeat, Repeat1, Shuffle, List } from 'lucide-react';
import { usePlayer } from '@/hooks/usePlayer';
import { PlayMode } from '@/types/player';

export function PlayControls() {
  const { state, actions } = usePlayer();

  const PlayModeIcon = () => {
    switch (state.playMode) {
      case PlayMode.SINGLE:
        return <Repeat1 className="w-5 h-5" />;
      case PlayMode.SHUFFLE:
        return <Shuffle className="w-5 h-5" />;
      case PlayMode.LOOP:
      case PlayMode.SEQUENCE:
      default:
        return <Repeat className="w-5 h-5" />;
    }
  };

  return (
    <div className="flex items-center justify-center gap-4">
      <Button
        variant="ghost"
        size="icon"
        onClick={actions.togglePlayMode}
        className="text-gray-600 hover:text-warm-pink"
      >
        <PlayModeIcon />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={actions.playPrevious}
        className="text-gray-600 hover:text-warm-pink"
      >
        <SkipBack className="w-6 h-6" />
      </Button>

      <Button
        variant="default"
        size="icon"
        onClick={actions.togglePlay}
        className="w-14 h-14 shadow-xl"
      >
        {state.isPlaying ? (
          <Pause className="w-7 h-7" fill="white" />
        ) : (
          <Play className="w-7 h-7" fill="white" />
        )}
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={actions.playNext}
        className="text-gray-600 hover:text-warm-pink"
      >
        <SkipForward className="w-6 h-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={actions.togglePlaylist}
        className="text-gray-600 hover:text-warm-pink"
      >
        <List className="w-5 h-5" />
      </Button>
    </div>
  );
}

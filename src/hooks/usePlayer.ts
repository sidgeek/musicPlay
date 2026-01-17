import { useContext } from 'react';
import { PlayerContext } from '@/components/player/PlayerProvider';
import { PlayerContextValue } from '@/types/player';

export function usePlayer(): PlayerContextValue {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error('usePlayer must be used within PlayerProvider');
  }

  return context;
}

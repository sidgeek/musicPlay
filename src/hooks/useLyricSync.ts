import { useState, useEffect, useRef } from 'react';
import { LyricLine } from '@/types/player';
import { getCurrentLineIndex } from '@/lib/lyricParser';

export function useLyricSync(lyrics: LyricLine[], currentTime: number) {
  const [currentLineIndex, setCurrentLineIndex] = useState(-1);
  const lyricContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lineIndex = getCurrentLineIndex(lyrics, currentTime);
    setCurrentLineIndex(lineIndex);
  }, [lyrics, currentTime]);

  useEffect(() => {
    if (
      currentLineIndex >= 0 &&
      lyricContainerRef.current
    ) {
      const lineElement = lyricContainerRef.current.children[currentLineIndex] as HTMLElement;
      if (lineElement) {
        lineElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }
    }
  }, [currentLineIndex]);

  return {
    currentLineIndex,
    lyricContainerRef
  };
}

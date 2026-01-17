'use client';

import { usePlayer } from '@/hooks/usePlayer';
import { useLyricSync } from '@/hooks/useLyricSync';
import { parseLRC } from '@/lib/lyricParser';
import { cn } from '@/lib/utils';

export function LyricDisplay() {
  const { state } = usePlayer();

  const lyrics = state.currentSong?.lyric
    ? parseLRC(state.currentSong.lyric)
    : [];

  const { currentLineIndex, lyricContainerRef } = useLyricSync(
    lyrics,
    state.currentTime
  );

  if (lyrics.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        <p>暂无歌词</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto custom-scrollbar px-4">
      <div ref={lyricContainerRef} className="space-y-4 py-20">
        {lyrics.map((line, index) => (
          <div
            key={index}
            className={cn(
              'lyric-line text-center transition-all duration-300',
              index === currentLineIndex
                ? 'lyric-line-active'
                : 'lyric-line-inactive'
            )}
          >
            {line.text}
          </div>
        ))}
      </div>
    </div>
  );
}

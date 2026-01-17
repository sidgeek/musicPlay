'use client';

import { usePlayer } from '@/hooks/usePlayer';
import { cn } from '@/lib/utils';
import { Music, Play, Pause } from 'lucide-react';
import { formatTime } from '@/lib/utils';

export function SongList() {
  const { state, actions } = usePlayer();

  if (state.playlist.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-400">
        <Music className="w-16 h-16 mb-4 opacity-50" />
        <p>暂无歌曲</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto custom-scrollbar">
      <div className="space-y-2">
        {state.playlist.map((song, index) => {
          const isPlaying = state.currentIndex === index;

          return (
            <div
              key={song.id}
              onClick={() => actions.playSongAtIndex(index)}
              className={cn(
                'flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all',
                isPlaying
                  ? 'bg-warm-pink/20 border-2 border-warm-pink'
                  : 'bg-white/50 hover:bg-white/70 border-2 border-transparent'
              )}
            >
              {/* 序号或播放图标 */}
              <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                {isPlaying && state.isPlaying ? (
                  <Pause className="w-5 h-5 text-warm-pink" fill="currentColor" />
                ) : isPlaying ? (
                  <Play className="w-5 h-5 text-warm-pink" fill="currentColor" />
                ) : (
                  <span className="text-sm text-gray-500">{index + 1}</span>
                )}
              </div>

              {/* 歌曲信息 */}
              <div className="flex-1 min-w-0">
                <h3
                  className={cn(
                    'font-medium truncate',
                    isPlaying ? 'text-warm-pink' : 'text-gray-800'
                  )}
                >
                  {song.title}
                </h3>
                <p className="text-sm text-gray-500 truncate">
                  {song.artist}
                </p>
              </div>

              {/* 时长 */}
              {song.duration > 0 && (
                <div className="flex-shrink-0 text-sm text-gray-500">
                  {formatTime(song.duration)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 底部统计 */}
      <div className="sticky bottom-0 bg-white/90 backdrop-blur-sm border-t-2 border-warm-pink/30 mt-4 p-3 text-center text-sm text-gray-600">
        共 {state.playlist.length} 首歌曲
      </div>
    </div>
  );
}

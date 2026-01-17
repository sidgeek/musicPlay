'use client';

import { useState } from 'react';
import { BaiduPlaylist } from '@/types/player';
import { cn } from '@/lib/utils';
import { Folder, Music, ChevronDown, Loader2 } from 'lucide-react';

interface PlaylistSelectorProps {
  playlists: BaiduPlaylist[];
  currentPlaylist: BaiduPlaylist | null;
  onSelectPlaylist: (playlist: BaiduPlaylist) => void;
  isLoading?: boolean;
}

export function PlaylistSelector({
  playlists,
  currentPlaylist,
  onSelectPlaylist,
  isLoading = false
}: PlaylistSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (playlists.length === 0) {
    return null;
  }

  return (
    <div className="relative">
      {/* 当前歌单显示 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg',
          'bg-white/80 hover:bg-white transition-all',
          'border-2 border-warm-pink/30 hover:border-warm-pink',
          isOpen && 'border-warm-pink'
        )}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {currentPlaylist?.isDefault ? (
            <Music className="w-5 h-5 text-warm-pink flex-shrink-0" />
          ) : (
            <Folder className="w-5 h-5 text-warm-pink flex-shrink-0" />
          )}
          <div className="flex-1 min-w-0 text-left">
            <p className="font-medium text-gray-800 truncate">
              {currentPlaylist?.name || '选择歌单'}
            </p>
            {currentPlaylist && (
              <p className="text-xs text-gray-500">
                {isLoading
                  ? '加载中...'
                  : currentPlaylist.songCount > 0
                  ? `${currentPlaylist.songCount} 首歌曲`
                  : '暂无歌曲'}
              </p>
            )}
          </div>
        </div>
        <ChevronDown
          className={cn(
            'w-5 h-5 text-gray-500 transition-transform',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      {/* 歌单下拉列表 */}
      {isOpen && (
        <>
          {/* 遮罩层 */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          {/* 下拉菜单 */}
          <div className="absolute top-full left-0 right-0 mt-2 z-20 max-h-80 overflow-y-auto custom-scrollbar bg-white/95 backdrop-blur-sm rounded-lg border-2 border-warm-pink/30 shadow-lg">
            {playlists.map((playlist) => (
              <button
                key={playlist.id}
                onClick={() => {
                  onSelectPlaylist(playlist);
                  setIsOpen(false);
                }}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 transition-colors text-left',
                  'hover:bg-warm-pink/10',
                  currentPlaylist?.id === playlist.id && 'bg-warm-pink/20'
                )}
              >
                {playlist.isDefault ? (
                  <Music className="w-5 h-5 text-warm-pink flex-shrink-0" />
                ) : (
                  <Folder className="w-5 h-5 text-warm-pink flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    'font-medium truncate',
                    currentPlaylist?.id === playlist.id ? 'text-warm-pink' : 'text-gray-800'
                  )}>
                    {playlist.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {playlist.path}
                  </p>
                </div>
                {isLoading && currentPlaylist?.id === playlist.id && (
                  <Loader2 className="w-4 h-4 text-warm-pink animate-spin" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

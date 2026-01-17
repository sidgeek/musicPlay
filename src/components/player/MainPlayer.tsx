'use client';

import { useState } from 'react';
import { AlbumCover } from './AlbumCover';
import { PlayControls } from './PlayControls';
import { ProgressBar } from './ProgressBar';
import { LyricDisplay } from './LyricDisplay';
import { SongList } from './SongList';
import { BaiduPanConnect } from './BaiduPanConnect';
import { PlaylistSelector } from './PlaylistSelector';
import { usePlayer } from '@/hooks/usePlayer';
import { Music, List } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BaiduPlaylist } from '@/types/player';

export function MainPlayer() {
  const { state, actions, baiduPanState } = usePlayer();
  const [activeTab, setActiveTab] = useState<'lyric' | 'playlist'>('lyric');
  const [isLoadingPlaylist, setIsLoadingPlaylist] = useState(false);

  const handleSelectPlaylist = async (playlist: BaiduPlaylist) => {
    setIsLoadingPlaylist(true);
    actions.setBaiduCurrentPlaylist(playlist);
    await actions.loadBaiduPlaylistSongs(playlist);
    setIsLoadingPlaylist(false);
  };

  if (!state.currentSong) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="max-w-md w-full">
          <BaiduPanConnect />
          <div className="mt-6 text-center text-gray-400 text-sm">
            <p>或者使用 Mock 数据测试播放器</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 沉浸式背景 */}
      <div
        className="immersive-background"
        style={{
          backgroundImage: `url(${state.currentSong.coverUrl})`
        }}
      />

      {/* 主内容 */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* 歌单切换器 */}
          {baiduPanState.playlists.length > 0 && (
            <div className="mb-6">
              <PlaylistSelector
                playlists={baiduPanState.playlists}
                currentPlaylist={baiduPanState.currentPlaylist}
                onSelectPlaylist={handleSelectPlaylist}
                isLoading={isLoadingPlaylist}
              />
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* 左侧 - 专辑封面 */}
            <div className="flex flex-col items-center space-y-6">
              <AlbumCover
                coverUrl={state.currentSong.coverUrl}
                isPlaying={state.isPlaying}
              />

              {/* 歌曲信息 */}
              <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold text-white">
                  {state.currentSong.title}
                </h1>
                <p className="text-lg text-white/80">
                  {state.currentSong.artist}
                </p>
                <p className="text-sm text-white/60">
                  {state.currentSong.album}
                </p>
              </div>
            </div>

            {/* 右侧 - 歌词/歌曲列表 */}
            <div className="h-[600px] player-card overflow-hidden flex flex-col">
              {/* Tab 切换 */}
              <div className="flex border-b-2 border-warm-pink/30">
                <button
                  onClick={() => setActiveTab('lyric')}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-2 py-3 font-medium transition-all',
                    activeTab === 'lyric'
                      ? 'text-warm-pink border-b-2 border-warm-pink -mb-0.5'
                      : 'text-gray-500 hover:text-gray-700'
                  )}
                >
                  <Music className="w-5 h-5" />
                  歌词
                </button>
                <button
                  onClick={() => setActiveTab('playlist')}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-2 py-3 font-medium transition-all',
                    activeTab === 'playlist'
                      ? 'text-warm-pink border-b-2 border-warm-pink -mb-0.5'
                      : 'text-gray-500 hover:text-gray-700'
                  )}
                >
                  <List className="w-5 h-5" />
                  歌曲列表 ({state.playlist.length})
                </button>
              </div>

              {/* Tab 内容 */}
              <div className="flex-1 overflow-hidden p-6">
                {activeTab === 'lyric' ? (
                  <LyricDisplay />
                ) : (
                  <SongList />
                )}
              </div>
            </div>
          </div>

          {/* 底部控制栏 */}
          <div className="mt-8 player-card p-6 space-y-4">
            <ProgressBar />
            <PlayControls />
          </div>
        </div>
      </div>
    </div>
  );
}

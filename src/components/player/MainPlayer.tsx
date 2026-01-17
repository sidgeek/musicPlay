'use client';

import { AlbumCover } from './AlbumCover';
import { PlayControls } from './PlayControls';
import { ProgressBar } from './ProgressBar';
import { LyricDisplay } from './LyricDisplay';
import { BaiduPanConnect } from './BaiduPanConnect';
import { usePlayer } from '@/hooks/usePlayer';

export function MainPlayer() {
  const { state } = usePlayer();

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

            {/* 右侧 - 歌词 */}
            <div className="h-[600px] player-card p-6">
              <LyricDisplay />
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

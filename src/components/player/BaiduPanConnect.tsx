'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Cloud, FolderOpen, Music, RefreshCw } from 'lucide-react';
import { usePlayer } from '@/hooks/usePlayer';
import { BaiduPlaylist } from '@/types/player';
import { PlaylistSelector } from './PlaylistSelector';

export function BaiduPanConnect() {
  const [loading, setLoading] = useState(false);
  const [loadingPlaylists, setLoadingPlaylists] = useState(false);
  const [directory, setDirectory] = useState('/music');
  const { actions, baiduPanState } = usePlayer();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('access_token');
    const name = params.get('user_name');

    if (token) {
      actions.setBaiduCredentials(token, name || '');
      localStorage.setItem('baidu_access_token', token);

      if (name) {
        localStorage.setItem('baidu_user_name', name);
      }

      window.history.replaceState({}, '', window.location.pathname);
    } else {
      const savedToken = localStorage.getItem('baidu_access_token');
      const savedName = localStorage.getItem('baidu_user_name');

      if (savedToken) {
        actions.setBaiduCredentials(savedToken, savedName || '');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 只在组件挂载时执行一次

  const handleConnect = () => {
    window.location.href = '/baidu/auth';
  };

  const handleLoadPlaylists = async () => {
    if (!baiduPanState.accessToken) {
      alert('请先连接百度网盘');
      return;
    }

    setLoadingPlaylists(true);

    try {
      const response = await fetch(
        `/api/baidu/playlists?access_token=${baiduPanState.accessToken}&dir=${encodeURIComponent(directory)}`
      );

      if (!response.ok) {
        throw new Error('Failed to load playlists');
      }

      const data = await response.json();

      if (data.playlists && data.playlists.length > 0) {
        actions.setBaiduPlaylists(data.playlists);

        // 自动选择默认歌单
        const defaultPlaylist = data.playlists.find((p: BaiduPlaylist) => p.isDefault);
        if (defaultPlaylist) {
          actions.setBaiduCurrentPlaylist(defaultPlaylist);
          // 自动加载默认歌单的歌曲
          setLoading(true);
          await actions.loadBaiduPlaylistSongs(defaultPlaylist);
          setLoading(false);
        }
      } else {
        alert('该目录下没有找到歌单');
      }
    } catch (error) {
      console.error('Failed to load playlists:', error);
      alert('加载歌单列表失败,请重新连接百度网盘');
      localStorage.removeItem('baidu_access_token');
      actions.setBaiduCredentials('', '');
    } finally {
      setLoadingPlaylists(false);
    }
  };

  const handleSelectPlaylist = async (playlist: BaiduPlaylist) => {
    setLoading(true);
    actions.setBaiduCurrentPlaylist(playlist);
    await actions.loadBaiduPlaylistSongs(playlist);
    setLoading(false);
  };

  const handleDisconnect = () => {
    localStorage.removeItem('baidu_access_token');
    localStorage.removeItem('baidu_user_name');
    actions.setBaiduCredentials('', '');
    actions.setBaiduPlaylists([]);
    actions.setBaiduCurrentPlaylist(null);
  };

  return (
    <div className="player-card p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gradient">百度网盘音乐</h2>

      {!baiduPanState.accessToken ? (
        <div className="space-y-4">
          <p className="text-gray-600">连接百度网盘,播放你的音乐收藏</p>
          <Button onClick={handleConnect} className="w-full">
            <Cloud className="w-5 h-5 mr-2" />
            连接百度网盘
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Cloud className="w-5 h-5 text-warm-pink" />
              <span className="text-sm text-gray-600">
                已连接: {baiduPanState.userName || '百度网盘用户'}
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDisconnect}
            >
              断开连接
            </Button>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              <FolderOpen className="w-4 h-4 inline mr-1" />
              音乐目录
            </label>
            <input
              type="text"
              value={directory}
              onChange={(e) => setDirectory(e.target.value)}
              placeholder="/music"
              className="w-full px-3 py-2 border-2 border-warm-pink/30 rounded-lg focus:outline-none focus:border-warm-pink"
            />
          </div>

          {baiduPanState.playlists.length === 0 ? (
            <Button
              onClick={handleLoadPlaylists}
              disabled={loadingPlaylists}
              className="w-full"
            >
              <Music className="w-5 h-5 mr-2" />
              {loadingPlaylists ? '加载中...' : '加载歌单列表'}
            </Button>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  找到 {baiduPanState.playlists.length} 个歌单
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLoadPlaylists}
                  disabled={loadingPlaylists}
                >
                  <RefreshCw className={`w-4 h-4 ${loadingPlaylists ? 'animate-spin' : ''}`} />
                </Button>
              </div>

              <PlaylistSelector
                playlists={baiduPanState.playlists}
                currentPlaylist={baiduPanState.currentPlaylist}
                onSelectPlaylist={handleSelectPlaylist}
                isLoading={loading}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
}

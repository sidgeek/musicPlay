'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Cloud, FolderOpen, Music } from 'lucide-react';
import { usePlayer } from '@/hooks/usePlayer';
import { Song } from '@/types/player';

export function BaiduPanConnect() {
  const [accessToken, setAccessToken] = useState<string>('');
  const [userName, setUserName] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [directory, setDirectory] = useState('/音乐');
  const { actions } = usePlayer();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('access_token');
    const name = params.get('user_name');

    if (token) {
      setAccessToken(token);
      localStorage.setItem('baidu_access_token', token);

      if (name) {
        setUserName(name);
        localStorage.setItem('baidu_user_name', name);
      }

      window.history.replaceState({}, '', window.location.pathname);
    } else {
      const savedToken = localStorage.getItem('baidu_access_token');
      const savedName = localStorage.getItem('baidu_user_name');

      if (savedToken) {
        setAccessToken(savedToken);
      }
      if (savedName) {
        setUserName(savedName);
      }
    }
  }, []);

  const handleConnect = () => {
    window.location.href = '/baidu/auth';
  };

  const handleLoadFiles = async () => {
    if (!accessToken) {
      alert('请先连接百度网盘');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `/api/baidu/files?access_token=${accessToken}&dir=${encodeURIComponent(directory)}`
      );

      if (!response.ok) {
        throw new Error('Failed to load files');
      }

      const data = await response.json();

      if (data.songs && data.songs.length > 0) {
        // 直接设置播放列表并播放第一首
        actions.setPlaylistAndPlay(data.songs);
        alert(`成功加载 ${data.songs.length} 首歌曲`);
      } else {
        alert('该目录下没有找到音频文件');
      }
    } catch (error) {
      console.error('Failed to load files:', error);
      alert('加载文件失败,请重新连接百度网盘');
      localStorage.removeItem('baidu_access_token');
      setAccessToken('');
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = () => {
    localStorage.removeItem('baidu_access_token');
    localStorage.removeItem('baidu_user_name');
    setAccessToken('');
    setUserName('');
  };

  return (
    <div className="player-card p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gradient">百度网盘音乐</h2>

      {!accessToken ? (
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
                已连接: {userName || '百度网盘用户'}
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
              placeholder="/音乐"
              className="w-full px-3 py-2 border-2 border-warm-pink/30 rounded-lg focus:outline-none focus:border-warm-pink"
            />
          </div>

          <Button
            onClick={handleLoadFiles}
            disabled={loading}
            className="w-full"
          >
            <Music className="w-5 h-5 mr-2" />
            {loading ? '加载中...' : '加载音乐文件'}
          </Button>
        </div>
      )}
    </div>
  );
}

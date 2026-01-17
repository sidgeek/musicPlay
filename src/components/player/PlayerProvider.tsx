'use client';

import { createContext, ReactNode, useState, useRef, useEffect, useCallback } from 'react';
import { PlayerContextValue, PlayerState, PlayerActions, Song, PlayMode, BaiduPlaylist } from '@/types/player';
import { PlayModeManager } from '@/lib/playModeManager';
import { mockSongs } from '@/data/mockSongs';

export const PlayerContext = createContext<PlayerContextValue | null>(null);

const initialState: PlayerState = {
  isPlaying: false,
  currentSong: null,
  playlist: [],
  currentIndex: -1,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
  isMuted: false,
  playMode: PlayMode.SEQUENCE,
  isExpanded: false,
  showLyric: true,
  showPlaylist: false,
};

// 全局歌单状态
interface BaiduPanState {
  playlists: BaiduPlaylist[];
  currentPlaylist: BaiduPlaylist | null;
  accessToken: string;
  userName: string;
}

const initialBaiduPanState: BaiduPanState = {
  playlists: [],
  currentPlaylist: null,
  accessToken: '',
  userName: '',
};

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlayerState>(initialState);
  const [baiduPanState, setBaiduPanState] = useState<BaiduPanState>(initialBaiduPanState);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playModeManagerRef = useRef(new PlayModeManager());

  useEffect(() => {
    const audio = new Audio();
    audio.volume = state.volume;
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      setState(prev => ({
        ...prev,
        currentTime: audio.currentTime,
      }));
    };

    const handleLoadedMetadata = () => {
      setState(prev => ({
        ...prev,
        duration: audio.duration,
      }));
    };

    const handleEnded = () => {
      actions.playNext();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audio.src = '';
    };
  }, []);

  const loadSong = useCallback((song: Song) => {
    if (audioRef.current) {
      audioRef.current.src = song.audioUrl;
      audioRef.current.load();
    }
  }, []);

  const actions: PlayerActions = {
    play: useCallback(() => {
      audioRef.current?.play();
      setState(prev => ({ ...prev, isPlaying: true }));
    }, []),

    pause: useCallback(() => {
      audioRef.current?.pause();
      setState(prev => ({ ...prev, isPlaying: false }));
    }, []),

    togglePlay: useCallback(() => {
      if (state.isPlaying) {
        actions.pause();
      } else {
        actions.play();
      }
    }, [state.isPlaying]),

    playNext: useCallback(() => {
      const nextIndex = playModeManagerRef.current.getNextIndex(
        state.currentIndex,
        state.playlist.length,
        state.playMode
      );
      actions.playSongAtIndex(nextIndex);
    }, [state.currentIndex, state.playlist.length, state.playMode]),

    playPrevious: useCallback(() => {
      const prevIndex = playModeManagerRef.current.getPreviousIndex(
        state.currentIndex,
        state.playlist.length,
        state.playMode
      );
      actions.playSongAtIndex(prevIndex);
    }, [state.currentIndex, state.playlist.length, state.playMode]),

    playSongById: useCallback((id: string) => {
      const index = state.playlist.findIndex(song => song.id === id);
      if (index !== -1) {
        actions.playSongAtIndex(index);
      }
    }, [state.playlist]),

    playSongAtIndex: useCallback((index: number) => {
      if (index < 0 || index >= state.playlist.length) return;

      const song = state.playlist[index];
      loadSong(song);
      setState(prev => ({
        ...prev,
        currentSong: song,
        currentIndex: index,
        currentTime: 0,
      }));

      setTimeout(() => {
        audioRef.current?.play();
        setState(prev => ({ ...prev, isPlaying: true }));
      }, 100);
    }, [state.playlist, loadSong]),

    seek: useCallback((time: number) => {
      if (audioRef.current) {
        audioRef.current.currentTime = time;
        setState(prev => ({ ...prev, currentTime: time }));
      }
    }, []),

    setVolume: useCallback((volume: number) => {
      const clampedVolume = Math.max(0, Math.min(1, volume));
      if (audioRef.current) {
        audioRef.current.volume = clampedVolume;
      }
      setState(prev => ({ ...prev, volume: clampedVolume }));
    }, []),

    toggleMute: useCallback(() => {
      if (audioRef.current) {
        audioRef.current.muted = !state.isMuted;
      }
      setState(prev => ({ ...prev, isMuted: !prev.isMuted }));
    }, [state.isMuted]),

    setPlayMode: useCallback((mode: PlayMode) => {
      setState(prev => ({ ...prev, playMode: mode }));
    }, []),

    togglePlayMode: useCallback(() => {
      const modes = [PlayMode.SEQUENCE, PlayMode.LOOP, PlayMode.SINGLE, PlayMode.SHUFFLE];
      const currentModeIndex = modes.indexOf(state.playMode);
      const nextMode = modes[(currentModeIndex + 1) % modes.length];
      setState(prev => ({ ...prev, playMode: nextMode }));
    }, [state.playMode]),

    addToPlaylist: useCallback((song: Song) => {
      setState(prev => ({
        ...prev,
        playlist: [...prev.playlist, song],
      }));
    }, []),

    removeFromPlaylist: useCallback((id: string) => {
      setState(prev => ({
        ...prev,
        playlist: prev.playlist.filter(song => song.id !== id),
      }));
    }, []),

    clearPlaylist: useCallback(() => {
      setState(prev => ({
        ...prev,
        playlist: [],
        currentSong: null,
        currentIndex: -1,
      }));
      audioRef.current?.pause();
    }, []),

    setPlaylistAndPlay: useCallback((songs: Song[]) => {
      if (songs.length === 0) return;

      const firstSong = songs[0];
      loadSong(firstSong);

      setState(prev => ({
        ...prev,
        playlist: songs,
        currentSong: firstSong,
        currentIndex: 0,
        currentTime: 0,
      }));

      setTimeout(() => {
        audioRef.current?.play();
        setState(prev => ({ ...prev, isPlaying: true }));
      }, 100);
    }, [loadSong]),

    toggleExpand: useCallback(() => {
      setState(prev => ({ ...prev, isExpanded: !prev.isExpanded }));
    }, []),

    toggleLyric: useCallback(() => {
      setState(prev => ({ ...prev, showLyric: !prev.showLyric }));
    }, []),

    togglePlaylist: useCallback(() => {
      setState(prev => ({ ...prev, showPlaylist: !prev.showPlaylist }));
    }, []),

    // Baidu Pan 歌单管理
    setBaiduPlaylists: useCallback((playlists: BaiduPlaylist[]) => {
      setBaiduPanState(prev => ({ ...prev, playlists }));
    }, []),

    setBaiduCurrentPlaylist: useCallback((playlist: BaiduPlaylist | null) => {
      setBaiduPanState(prev => ({ ...prev, currentPlaylist: playlist }));
    }, []),

    setBaiduCredentials: useCallback((accessToken: string, userName: string) => {
      setBaiduPanState(prev => ({ ...prev, accessToken, userName }));
    }, []),

    loadBaiduPlaylistSongs: useCallback(async (playlist: BaiduPlaylist) => {
      const token = baiduPanState.accessToken;
      if (!token) return;

      try {
        const response = await fetch(
          `/api/baidu/files?access_token=${token}&dir=${encodeURIComponent(playlist.path)}`
        );

        if (!response.ok) {
          throw new Error('Failed to load songs');
        }

        const data = await response.json();

        if (data.songs && data.songs.length > 0) {
          // 直接设置播放列表并播放第一首
          actions.setPlaylistAndPlay(data.songs);

          // 更新歌单的歌曲数量
          setBaiduPanState(prev => ({
            ...prev,
            currentPlaylist: { ...playlist, songCount: data.songs.length },
            playlists: prev.playlists.map(p =>
              p.id === playlist.id
                ? { ...p, songCount: data.songs.length }
                : p
            ),
          }));
        } else {
          // 空歌单，清空播放列表
          setState(prev => ({
            ...prev,
            playlist: [],
            currentSong: null,
            currentIndex: -1,
            isPlaying: false,
          }));
          audioRef.current?.pause();

          setBaiduPanState(prev => ({
            ...prev,
            currentPlaylist: { ...playlist, songCount: 0 },
          }));
        }
      } catch (error) {
        console.error('Failed to load songs:', error);
      }
    }, [baiduPanState.accessToken, loadSong]),
  };

  return (
    <PlayerContext.Provider value={{ state, actions, baiduPanState }}>
      {children}
    </PlayerContext.Provider>
  );
}

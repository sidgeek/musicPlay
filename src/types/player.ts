export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  audioUrl: string;
  duration: number;
  lyric?: string;
}

export interface Playlist {
  id: string;
  name: string;
  songs: Song[];
  coverUrl?: string;
}

export interface BaiduPlaylist {
  id: string;
  name: string;
  path: string;
  songCount: number;
  isDefault: boolean;
}

export enum PlayMode {
  SEQUENCE = 'sequence',
  LOOP = 'loop',
  SINGLE = 'single',
  SHUFFLE = 'shuffle'
}

export interface PlayerState {
  isPlaying: boolean;
  currentSong: Song | null;
  playlist: Song[];
  currentIndex: number;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  playMode: PlayMode;
  isExpanded: boolean;
  showLyric: boolean;
  showPlaylist: boolean;
}

export interface PlayerActions {
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrevious: () => void;
  playSongById: (id: string) => void;
  playSongAtIndex: (index: number) => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  setPlayMode: (mode: PlayMode) => void;
  togglePlayMode: () => void;
  addToPlaylist: (song: Song) => void;
  removeFromPlaylist: (id: string) => void;
  clearPlaylist: () => void;
  setPlaylistAndPlay: (songs: Song[]) => void;
  toggleExpand: () => void;
  toggleLyric: () => void;
  togglePlaylist: () => void;
  // Baidu Pan 歌单管理
  setBaiduPlaylists: (playlists: BaiduPlaylist[]) => void;
  setBaiduCurrentPlaylist: (playlist: BaiduPlaylist | null) => void;
  setBaiduCredentials: (accessToken: string, userName: string) => void;
  loadBaiduPlaylistSongs: (playlist: BaiduPlaylist) => Promise<void>;
}

export interface BaiduPanState {
  playlists: BaiduPlaylist[];
  currentPlaylist: BaiduPlaylist | null;
  accessToken: string;
  userName: string;
}

export interface PlayerContextValue {
  state: PlayerState;
  actions: PlayerActions;
  baiduPanState: BaiduPanState;
}

export interface LyricLine {
  time: number;
  text: string;
}

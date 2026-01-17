export class AudioController {
  private audio: HTMLAudioElement | null = null;
  private onTimeUpdateCallback: ((time: number) => void) | null = null;
  private onEndedCallback: (() => void) | null = null;
  private onErrorCallback: ((error: Error) => void) | null = null;
  private onLoadedCallback: ((duration: number) => void) | null = null;

  constructor(audioElement?: HTMLAudioElement) {
    if (audioElement) {
      this.audio = audioElement;
      this.setupEventListeners();
    }
  }

  setAudioElement(audioElement: HTMLAudioElement): void {
    if (this.audio) {
      this.removeEventListeners();
    }
    this.audio = audioElement;
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    if (!this.audio) return;

    this.audio.addEventListener('timeupdate', this.handleTimeUpdate);
    this.audio.addEventListener('ended', this.handleEnded);
    this.audio.addEventListener('error', this.handleError);
    this.audio.addEventListener('loadedmetadata', this.handleLoaded);
  }

  private removeEventListeners(): void {
    if (!this.audio) return;

    this.audio.removeEventListener('timeupdate', this.handleTimeUpdate);
    this.audio.removeEventListener('ended', this.handleEnded);
    this.audio.removeEventListener('error', this.handleError);
    this.audio.removeEventListener('loadedmetadata', this.handleLoaded);
  }

  private handleTimeUpdate = (): void => {
    if (this.audio && this.onTimeUpdateCallback) {
      this.onTimeUpdateCallback(this.audio.currentTime);
    }
  };

  private handleEnded = (): void => {
    if (this.onEndedCallback) {
      this.onEndedCallback();
    }
  };

  private handleError = (): void => {
    if (this.onErrorCallback && this.audio?.error) {
      this.onErrorCallback(new Error(this.audio.error.message));
    }
  };

  private handleLoaded = (): void => {
    if (this.audio && this.onLoadedCallback) {
      this.onLoadedCallback(this.audio.duration);
    }
  };

  async play(): Promise<void> {
    if (!this.audio) return;
    try {
      await this.audio.play();
    } catch (error) {
      console.error('Failed to play audio:', error);
      throw error;
    }
  }

  pause(): void {
    if (!this.audio) return;
    this.audio.pause();
  }

  seek(time: number): void {
    if (!this.audio) return;
    this.audio.currentTime = time;
  }

  setVolume(volume: number): void {
    if (!this.audio) return;
    this.audio.volume = Math.max(0, Math.min(1, volume));
  }

  setMuted(muted: boolean): void {
    if (!this.audio) return;
    this.audio.muted = muted;
  }

  async load(url: string): Promise<void> {
    if (!this.audio) return;

    this.audio.src = url;
    this.audio.load();

    return new Promise((resolve, reject) => {
      if (!this.audio) {
        reject(new Error('Audio element not available'));
        return;
      }

      const handleCanPlay = () => {
        if (this.audio) {
          this.audio.removeEventListener('canplay', handleCanPlay);
          this.audio.removeEventListener('error', handleError);
        }
        resolve();
      };

      const handleError = () => {
        if (this.audio) {
          this.audio.removeEventListener('canplay', handleCanPlay);
          this.audio.removeEventListener('error', handleError);
        }
        reject(new Error('Failed to load audio'));
      };

      this.audio.addEventListener('canplay', handleCanPlay);
      this.audio.addEventListener('error', handleError);
    });
  }

  onTimeUpdate(callback: (time: number) => void): void {
    this.onTimeUpdateCallback = callback;
  }

  onEnded(callback: () => void): void {
    this.onEndedCallback = callback;
  }

  onError(callback: (error: Error) => void): void {
    this.onErrorCallback = callback;
  }

  onLoaded(callback: (duration: number) => void): void {
    this.onLoadedCallback = callback;
  }

  getCurrentTime(): number {
    return this.audio?.currentTime ?? 0;
  }

  getDuration(): number {
    return this.audio?.duration ?? 0;
  }

  getVolume(): number {
    return this.audio?.volume ?? 1;
  }

  isMuted(): boolean {
    return this.audio?.muted ?? false;
  }

  destroy(): void {
    this.removeEventListeners();
    this.audio = null;
    this.onTimeUpdateCallback = null;
    this.onEndedCallback = null;
    this.onErrorCallback = null;
    this.onLoadedCallback = null;
  }
}

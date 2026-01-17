import { PlayMode } from '@/types/player';

export class PlayModeManager {
  private shuffleHistory: number[] = [];

  getNextIndex(current: number, total: number, mode: PlayMode): number {
    if (total === 0) return -1;

    switch (mode) {
      case PlayMode.SINGLE:
        return current;

      case PlayMode.SHUFFLE:
        return this.getShuffleIndex(current, total);

      case PlayMode.LOOP:
      case PlayMode.SEQUENCE:
      default:
        return (current + 1) % total;
    }
  }

  getPreviousIndex(current: number, total: number, mode: PlayMode): number {
    if (total === 0) return -1;

    switch (mode) {
      case PlayMode.SINGLE:
        return current;

      case PlayMode.SHUFFLE:
        if (this.shuffleHistory.length > 1) {
          this.shuffleHistory.pop();
          return this.shuffleHistory[this.shuffleHistory.length - 1];
        }
        return current;

      case PlayMode.LOOP:
      case PlayMode.SEQUENCE:
      default:
        return current === 0 ? total - 1 : current - 1;
    }
  }

  private getShuffleIndex(current: number, total: number): number {
    const available = Array.from({ length: total }, (_, i) => i)
      .filter(i => i !== current && !this.shuffleHistory.includes(i));

    if (available.length === 0) {
      this.shuffleHistory = [current];
      const remaining = Array.from({ length: total }, (_, i) => i).filter(i => i !== current);
      if (remaining.length > 0) {
        const next = remaining[Math.floor(Math.random() * remaining.length)];
        this.shuffleHistory.push(next);
        return next;
      }
      return current;
    }

    const next = available[Math.floor(Math.random() * available.length)];
    this.shuffleHistory.push(next);

    if (this.shuffleHistory.length > Math.floor(total / 2)) {
      this.shuffleHistory = this.shuffleHistory.slice(-Math.floor(total / 2));
    }

    return next;
  }

  resetHistory(): void {
    this.shuffleHistory = [];
  }
}

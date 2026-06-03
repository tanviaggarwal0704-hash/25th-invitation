/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class YouTubeAudio {
  private isMuted: boolean = true;
  private listeners: Set<(muted: boolean) => void> = new Set();

  public setMute(mute: boolean) {
    this.isMuted = mute;
    this.notifyListeners();
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public subscribe(listener: (muted: boolean) => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(l => l(this.isMuted));
  }
}

export const youtubeAudio = new YouTubeAudio();

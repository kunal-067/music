// ─────────────────────────────────────────────
//  All shared TypeScript types for the app
// ─────────────────────────────────────────────

/** A single song */
export interface Track {
  id: string;        // YouTube video ID  e.g. "dQw4w9WgXcQ"
  title: string;
  artist: string;
  thumbnail: string; // YouTube thumbnail URL
  duration?: string; // Display string like "4:32"
}

/** A named collection of songs */
export interface Playlist {
  id: string;
  name: string;
  description?: string;
  coverEmoji?: string; // simple emoji cover art for now
  tracks: Track[];
}

/** What the player context exposes */
export interface PlayerContextType {
  // ── State ──────────────────────────────────
  currentTrack: Track | null;
  isPlaying: boolean;
  queue: Track[];
  history: Track[];
  volume: number;       // 0 – 100
  progress: number;     // 0 – 100  (updated by YouTube player)
  duration: number;     // seconds

  // ── Controls ───────────────────────────────
  playTrack: (track: Track) => void;
  playPlaylist: (tracks: Track[], startIndex?: number) => void;
  togglePlay: () => void;
  next: () => void;
  previous: () => void;
  addToQueue: (track: Track) => void;
  removeFromQueue: (index: number) => void;
  clearQueue: () => void;
  setVolume: (v: number) => void;
  seekTo: (percent: number) => void;

  playlists: Playlist[];
  setPlaylists: ( playlist: Playlist[] ) => void;
  addToPlaylist: ( trak:Track, playlistId:string) => void;
}

"use client";

// ─────────────────────────────────────────────
//  PlayerContext
//  Manages: currentTrack, queue, playback state
//  The YouTube player ref lives here so controls
//  can call .playVideo(), .pauseVideo() etc.
// ─────────────────────────────────────────────
import { playlists as initialPlaylists } from "@/data/playlists";
import React, {
  createContext,
  useContext,
  useRef,
  useState,
  useCallback,
  useEffect,
} from "react";
import { Track, PlayerContextType, Playlist } from "@/types";
import { loadState, saveState } from "@/lib/presist";

// ── Create context with a default of null ──────
const PlayerContext = createContext<PlayerContextType | null>(null);

// ── Provider ───────────────────────────────────
export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  // Current song being played / paused
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Queue: songs waiting to be played after current
  const [queue, setQueue] = useState<Track[]>([]);

  // History: songs that were played before current
  const [history, setHistory] = useState<Track[]>([]);

  // Volume 0–100
  const [volume, setVolumeState] = useState(80);

  // Progress & duration — updated by YouTubeEmbed via interval
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  // ── Ref to the actual YouTube player instance ──
  // YouTubeEmbed component will attach the YT player here
  const playerRef = useRef<any>(null);

  // ── Expose playerRef so YouTubeEmbed can register ──
  // (we attach it directly to context so YouTubeEmbed can call playerRef.current = ytPlayer)

  // ─────────────────────────────────────────────
  //  Play a single track immediately
  // ─────────────────────────────────────────────
  const playTrack = useCallback((track: Track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    setProgress(0);
    setDuration(0);
  }, []);

  // ─────────────────────────────────────────────
  //  Play a full playlist, optionally from an index
  // ─────────────────────────────────────────────
  const playPlaylist = useCallback(
    (tracks: Track[], startIndex: number = 0) => {
      if (!tracks.length) return;
      const first = tracks[startIndex];
      const rest = [
        ...tracks.slice(startIndex + 1),
        ...tracks.slice(0, startIndex),
      ];
      const nextTracks = tracks.slice(startIndex + 1);
      const previousTracks = tracks.slice(0, startIndex);

      setCurrentTrack(first);
      setQueue(rest);
      setHistory([]);
      setIsPlaying(true);
      setProgress(0);
      setDuration(0);
    },
    []
  );

  // ─────────────────────────────────────────────
  //  Toggle play / pause
  // ─────────────────────────────────────────────
  const togglePlay = useCallback(() => {
    if (!currentTrack) return;
    if (isPlaying) {
      playerRef.current?.pauseVideo();
      setIsPlaying(false);
    } else {
      playerRef.current?.playVideo();
      setIsPlaying(true);
    }
  }, [currentTrack, isPlaying]);

  // ─────────────────────────────────────────────
  //  Skip to next track in queue
  // ─────────────────────────────────────────────
  const next = useCallback(() => {
    if (!queue.length) {
      // Nothing left — just stop
      setIsPlaying(false);
      return;
    }
    // Push current to history
    if (currentTrack) {
      setHistory((h) => [currentTrack, ...h]);
    }
    const [nextTrack, ...remaining] = queue;
    setCurrentTrack(nextTrack);
    setQueue(remaining);
    setIsPlaying(true);
    setProgress(0);
  }, [currentTrack, queue]);

  // ─────────────────────────────────────────────
  //  Go back to previous track
  // ─────────────────────────────────────────────
  const previous = useCallback(() => {
    // If more than 3 seconds in — restart current track
    if (progress > 3 && playerRef.current) {
      playerRef.current.seekTo(0);
      setProgress(0);
      return;
    }
    if (!history.length) return;
    const [prevTrack, ...remainingHistory] = history;
    // Push current back to front of queue
    if (currentTrack) {
      setQueue((q) => [currentTrack, ...q]);
    }
    setCurrentTrack(prevTrack);
    setHistory(remainingHistory);
    setIsPlaying(true);
    setProgress(0);
  }, [currentTrack, history, progress]);

  // ─────────────────────────────────────────────
  //  Queue management
  // ─────────────────────────────────────────────
  const addToQueue = useCallback((track: Track) => {
    setQueue((q) => [...q, track]);
  }, []);

  const removeFromQueue = useCallback((index: number) => {
    setQueue((q) => q.filter((_, i) => i !== index));
  }, []);

  const clearQueue = useCallback(() => setQueue([]), []);

  // ─────────────────────────────────────────────
  //  Volume
  // ─────────────────────────────────────────────
  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    playerRef.current?.setVolume(v);
  }, []);

  // ─────────────────────────────────────────────
  //  Seek (progress is 0–100)
  // ─────────────────────────────────────────────
  const seekTo = useCallback(
    (percent: number) => {
      if (!playerRef.current || !duration) return;
      const seconds = (percent / 100) * duration;
      playerRef.current.seekTo(seconds, true);
      setProgress(percent);
    },
    [duration]
  );

  const addToPlaylist = (track: Track, playlistId: string) => {
    
    setPlaylists(prev => {
      return prev.map(p => {
        if (p.id == playlistId) {
          p.tracks.push(track)
          return p
        } else {
          return p
        }
      });

    })
  }

  useEffect(() => {
    if (playlists.length !== 0) {
      localStorage.setItem("playlists", JSON.stringify(playlists))
    }
  }, [playlists])

  // load presisted state on reload
  useEffect(() => {
    const pPlaylists = localStorage.getItem("playlists");
    if (pPlaylists && JSON.parse(pPlaylists).length !== 0) {
      setPlaylists(JSON.parse(pPlaylists))
    } else {
      setPlaylists(initialPlaylists);
    }

    const saved = loadState();
    if (!saved) return;

    setCurrentTrack(saved.currentTrack || null);
    setQueue(saved.queue || []);
    setHistory(saved.history || []);
    // setIsPlaying(saved.isPlaying || false);
    setVolumeState(saved.volume ?? 80);
    setProgress(saved.progress || 0);
    setDuration(saved.duration || 0);
  }, []);

  // save state on every change
  useEffect(() => {
    saveState({
      currentTrack,
      queue,
      history,
      isPlaying,
      volume,
      progress,
      duration,
    });
  }, [currentTrack, queue, history, isPlaying, volume, progress, duration]);



  // ─────────────────────────────────────────────
  //  Value exposed to the entire app
  // ─────────────────────────────────────────────
  const value: PlayerContextType & {
    playerRef: React.MutableRefObject<any>;
    setProgress: (p: number) => void;
    setDuration: (d: number) => void;
    setIsPlaying: (b: boolean) => void;
  } = {
    currentTrack,
    isPlaying,
    queue,
    history,
    volume,
    progress,
    duration,
    playerRef,
    playTrack,
    playPlaylist,
    togglePlay,
    next,
    previous,
    addToQueue,
    removeFromQueue,
    clearQueue,
    setVolume,
    seekTo,
    setProgress,
    setDuration,
    setIsPlaying,

    playlists,
    setPlaylists,
    addToPlaylist
  };

  return (
    <PlayerContext.Provider value={value as any}>
      {children}
    </PlayerContext.Provider>
  );
}

// ── Custom hook — use this everywhere ─────────
export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be inside <PlayerProvider>");
  return ctx as PlayerContextType & {
    playerRef: React.MutableRefObject<any>;
    setProgress: (p: number) => void;
    setDuration: (d: number) => void;
    setIsPlaying: (b: boolean) => void;
  };
}

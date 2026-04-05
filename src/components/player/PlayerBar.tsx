"use client";

// ─────────────────────────────────────────────
//  PlayerBar
//  The sticky bar at the bottom of the screen.
//  Shows: album art, track info, play controls,
//         progress bar, volume, queue toggle.
// ─────────────────────────────────────────────

import { useState } from "react";
import {
  Play, Pause, SkipBack, SkipForward,
  Volume2, VolumeX, ListMusic,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";
// import { Button } from "@/components/ui/button";
import { usePlayer } from "@/context/PlayerContext";
import QueueDrawer from "../QueueDrawer";

export default function PlayerBar() {
  const {
    currentTrack,
    isPlaying,
    progress,
    duration,
    volume,
    togglePlay,
    next,
    previous,
    setVolume,
    seekTo,
  } = usePlayer();

  const [queueOpen, setQueueOpen] = useState(false);
  const [prevVolume, setPrevVolume] = useState(80);

  // ── Format seconds → "m:ss" ───────────────────
  const fmt = (pct: number) => {
    const secs = Math.floor((pct / 100) * duration);
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  // ── Mute toggle ───────────────────────────────
  const toggleMute = () => {
    if (volume > 0) {
      setPrevVolume(volume);
      setVolume(0);
    } else {
      setVolume(prevVolume);
    }
  };

  return (
    <>
      {/* Queue Drawer (slides in from right) */}
      <QueueDrawer open={queueOpen} onClose={() => setQueueOpen(false)} />

      {/* ── Player Bar ────────────────────────── */}
      <div className="player-bar">
        {/* ── Left: track info ──────────────────── */}
        <div className="player-track-info">
          {currentTrack ? (
            <>
              <div className="player-thumbnail">
                <img
                  src={currentTrack.thumbnail}
                  alt={currentTrack.title}
                />
              </div>
              <div className="player-meta">
                <span className="player-title">{currentTrack.title}</span>
                <span className="player-artist">{currentTrack.artist}</span>
              </div>
            </>
          ) : (
            <div className="player-meta">
              <span className="player-title" style={{ opacity: 0.4 }}>
                Nothing playing…
              </span>
              <span className="player-artist" style={{ opacity: 0.3 }}>
                Pick a song 🎶
              </span>
            </div>
          )}
        </div>

        {/* ── Centre: controls + progress ───────── */}
        <div className="player-centre">
          {/* Controls row */}
          <div className="player-controls">
            <button className="ctrl-btn" onClick={previous} title="Previous">
              <SkipBack size={18} />
            </button>

            <button
              className="ctrl-btn ctrl-play"
              onClick={togglePlay}
              disabled={!currentTrack}
              title={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>

            <button className="ctrl-btn" onClick={next} title="Next">
              <SkipForward size={18} />
            </button>

            <button
              className="ctrl-btn mb-queue-btn"
              onClick={() => setQueueOpen(true)}
              title="Queue"
            >
              <ListMusic size={17} />
            </button>
          </div>

          {/* Progress bar */}
          <div className="player-progress">
            <span className="progress-time">{currentTrack ? fmt(progress) : "0:00"}</span>
            <Slider
              value={[progress]}
              min={0}
              max={100}
              step={0.1}
              onValueChange={([v]) => seekTo(v)}
              className="progress-slider"
            />
            <span className="progress-time">{currentTrack?.duration ?? "0:00"}</span>
          </div>
        </div>

        {/* ── Right: volume + queue ─────────────── */}
        <div className="player-right">
          <button className="ctrl-btn" onClick={toggleMute} title="Mute">
            {volume === 0 ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
          <Slider
            value={[volume]}
            min={0}
            max={100}
            onValueChange={([v]) => setVolume(v)}
            className="volume-slider"
          />
          <button
            className="ctrl-btn"
            onClick={() => setQueueOpen(true)}
            title="Queue"
          >
            <ListMusic size={17} />
          </button>
        </div>
      </div>
    </>
  );
}

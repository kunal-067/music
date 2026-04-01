"use client";

// ─────────────────────────────────────────────
//  TrackItem
//  A single song row.  Shows: number, thumbnail,
//  title/artist, duration, add-to-queue button.
//  Clicking plays the song immediately.
// ─────────────────────────────────────────────

import { Play, Plus, Music } from "lucide-react";
import { Track } from "@/types";
import { usePlayer } from "@/context/PlayerContext";

interface Props {
  track: Track;
  index: number;
  isActive?: boolean;  // true if this is the currently playing track
}

export default function TrackItem({ track, index, isActive = false }: Props) {
  const { playTrack, addToQueue, isPlaying } = usePlayer();

  return (
    <div
      className={`track-item ${isActive ? "track-item--active" : ""}`}
      onClick={() => playTrack(track)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && playTrack(track)}
    >
      {/* Index / play icon */}
      <div className="track-index">
        {isActive && isPlaying ? (
          // Animated equalizer bars when this track is playing
          <span className="eq-bars">
            <span /><span /><span />
          </span>
        ) : (
          <>
            <span className="track-number">{index + 1}</span>
            <Play size={13} className="track-play-icon" />
          </>
        )}
      </div>

      {/* Thumbnail */}
      <img
        src={track.thumbnail}
        alt={track.title}
        className="track-thumb"
      />

      {/* Title + artist */}
      <div className="track-meta">
        <span className="track-title">{track.title}</span>
        <span className="track-artist">{track.artist}</span>
      </div>

      {/* Duration */}
      <span className="track-duration">{track.duration ?? "—"}</span>

      {/* Add to queue button (stops propagation so it doesn't trigger play) */}
      <button
        className="track-queue-btn"
        title="Add to queue"
        onClick={(e) => {
          e.stopPropagation();
          addToQueue(track);
        }}
      >
        <Plus size={15} />
      </button>
    </div>
  );
}

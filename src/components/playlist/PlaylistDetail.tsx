"use client";

// ─────────────────────────────────────────────
//  PlaylistDetail
//  Shows the full track list for a selected
//  playlist, with a header and "Play All" button.
// ─────────────────────────────────────────────

import { ArrowLeft, Play, Shuffle } from "lucide-react";
import { Playlist } from "@/types/index";
import { usePlayer } from "@/context/PlayerContext";
import TrackItem from "@/components/track/TrackItem";

interface Props {
  playlist: Playlist;
  onBack: () => void;  // return to home grid
}

export default function PlaylistDetail({ playlist, onBack }: Props) {
  const { currentTrack, playPlaylist } = usePlayer();

  // Shuffle helper
  const shufflePlay = () => {
    const shuffled = [...playlist.tracks].sort(() => Math.random() - 0.5);
    playPlaylist(shuffled, 0);
  };

  return (
    <div className="playlist-detail">
      {/* ── Header ──────────────────────────────── */}
      <div className="pd-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={18} />
          <span>All Playlists</span>
        </button>
      </div>

      {/* ── Hero ────────────────────────────────── */}
      <div className="pd-hero">
        <div className="pd-cover">
          <span className="pd-emoji">{playlist.coverEmoji ?? "🎵"}</span>
        </div>
        <div className="pd-info">
          <p className="pd-label">Playlist</p>
          <h1 className="pd-title">{playlist.name}</h1>
          {playlist.description && (
            <p className="pd-desc">{playlist.description}</p>
          )}
          <p className="pd-count">{playlist.tracks.length} songs</p>

          {/* Action buttons */}
          <div className="pd-actions">
            <button
              className="pd-play-btn"
              onClick={() => playPlaylist(playlist.tracks, 0)}
            >
              <Play size={18} fill="currentColor" />
              Play All
            </button>
            <button className="pd-shuffle-btn" onClick={shufflePlay}>
              <Shuffle size={16} />
              Shuffle
            </button>
          </div>
        </div>
      </div>

      {/* ── Track list ──────────────────────────── */}
      <div className="pd-tracklist">
        {playlist.tracks.map((track, i) => (
          <TrackItem
            key={track.id}
            track={track}
            index={i}
            isActive={currentTrack?.id === track.id}
          />
        ))}
      </div>
    </div>
  );
}

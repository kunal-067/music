"use client";

// ─────────────────────────────────────────────
//  PlaylistCard
//  Shown on the home page in the grid.
//  Clicking opens the playlist; the play button
//  starts playing from track 0.
// ─────────────────────────────────────────────

import { Play } from "lucide-react";
import { Playlist } from "@/types/index";
import { usePlayer } from "@/context/PlayerContext";

interface Props {
  playlist: Playlist;
  onSelect: (playlist: Playlist) => void;  // callback to show playlist detail
}

export default function PlaylistCard({ playlist, onSelect }: Props) {
  const { playPlaylist } = usePlayer();

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();   // don't bubble to card click
    playPlaylist(playlist.tracks, 0);
  };

  return (
    <div
      className="playlist-card"
      onClick={() => onSelect(playlist)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onSelect(playlist)}
    >
      {/* Cover */}
      <div className="playlist-cover">
        <span className="playlist-emoji">{playlist.coverEmoji ?? "🎵"}</span>
        {/* Play button overlay */}
        <button
          className="playlist-play-overlay"
          onClick={handlePlayClick}
          title={`Play ${playlist.name}`}
        >
          <Play size={22} fill="currentColor" />
        </button>
      </div>

      {/* Info */}
      <div className="playlist-info">
        <span className="playlist-name">{playlist.name}</span>
        <span className="playlist-count">
          {playlist.tracks.length} songs
        </span>
        {playlist.description && (
          <span className="playlist-desc">{playlist.description}</span>
        )}
      </div>
    </div>
  );
}

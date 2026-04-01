"use client";

// ─────────────────────────────────────────────
//  SearchResults
//  Renders the grid of tracks returned by the
//  YouTube search.  Each card lets you:
//    • Click  → play immediately
//    • +      → add to queue
// ─────────────────────────────────────────────

import { Play, Plus, Music } from "lucide-react";
import { Track } from "@/types";
import { usePlayer } from "@/context/PlayerContext";

interface Props {
  results: Track[];
  query: string;   // the query that produced these results (for the heading)
}

export default function SearchResults({ results, query }: Props) {
  const { playTrack, playPlaylist, addToQueue, currentTrack, isPlaying } =
    usePlayer();

  if (results.length === 0) {
    return (
      <div className="search-empty">
        <Music size={32} className="search-empty-icon" />
        <p>No results found for <strong>"{query}"</strong></p>
        <span>Try a different song or artist name</span>
      </div>
    );
  }

  return (
    <div className="search-results">
      {/* Header row */}
      <div className="search-results-header">
        <h2 className="section-title">
          Results for <em>"{query}"</em>
        </h2>
        {/* Play all button — queues every result in order */}
        <button
          className="search-play-all"
          onClick={() => playPlaylist(results, 0)}
        >
          <Play size={13} fill="currentColor" />
          Play all
        </button>
      </div>

      {/* Track list */}
      <div className="search-track-list">
        {results.map((track, i) => {
          const isActive = currentTrack?.id === track.id;
          return (
            <div
              key={`${track.id}-${i}`}
              className={`search-track-item ${isActive ? "search-track-item--active" : ""}`}
              onClick={() => playTrack(track)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && playTrack(track)}
            >
              {/* Thumbnail with play overlay */}
              <div className="search-thumb-wrap">
                <img
                  src={track.thumbnail}
                  alt={track.title}
                  className="search-thumb"
                />
                {/* Play icon overlay on hover */}
                <div className="search-thumb-overlay">
                  {isActive && isPlaying ? (
                    // Animated bars when active
                    <span className="eq-bars">
                      <span /><span /><span />
                    </span>
                  ) : (
                    <Play size={18} fill="white" color="white" />
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="search-track-meta">
                <span className="search-track-title">{track.title}</span>
                <span className="search-track-artist">{track.artist}</span>
              </div>

              {/* Add to queue button */}
              <button
                className="search-track-queue-btn"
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
        })}
      </div>
    </div>
  );
}

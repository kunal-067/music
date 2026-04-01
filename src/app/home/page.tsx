"use client";

// ─────────────────────────────────────────────
//  Home Page  (single-page app — all views here)
//  Views:
//    "home"   → playlist grid
//    "detail" → track list for a playlist
// ─────────────────────────────────────────────

import { useState } from "react";
import { Music2, Heart } from "lucide-react";
import { Playlist } from "@/types";
import { playlists } from "@/data/playlists";
import PlaylistCard from "@/components/playlist/PlaylistCard";
import PlaylistDetail from "@/components/playlist/PlaylistDetail";

type View = "home" | "detail";

export default function HomePage() {
  const [view, setView] = useState<View>("home");
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);

  // ── Open a playlist ─────────────────────────
  const openPlaylist = (playlist: Playlist) => {
    setSelectedPlaylist(playlist);
    setView("detail");
  };

  // ── Back to grid ────────────────────────────
  const goHome = () => {
    setView("home");
    setSelectedPlaylist(null);
  };

  return (
    <div className="page">

      {/* ── App Header ──────────────────────────── */}
      <header className="app-header">
        <div className="app-logo">
          <Music2 size={22} />
        </div>
        <div className="app-branding">
          <h1 className="app-name">Sidhanshi <Heart size={16} fill="currentColor" className="heart-icon" /></h1>
          <p className="app-tagline">your little music corner ✨</p>
        </div>
      </header>

      {/* ── View Router ─────────────────────────── */}
      {view === "home" && (
        <section className="home-section">
          <h2 className="section-title">Playlists</h2>
          <div className="playlist-grid">
            {playlists.map((pl) => (
              <PlaylistCard
                key={pl.id}
                playlist={pl}
                onSelect={openPlaylist}
              />
            ))}
          </div>
        </section>
      )}

      {view === "detail" && selectedPlaylist && (
        <PlaylistDetail
          playlist={selectedPlaylist}
          onBack={goHome}
        />
      )}

    </div>
  );
}

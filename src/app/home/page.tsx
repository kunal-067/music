"use client";

// ─────────────────────────────────────────────
//  Home Page  (single-page app — all views here)
//  Views:
//    "home"   → playlist grid
//    "search" → track list for a searchlist
// ─────────────────────────────────────────────

import { Music2, Heart } from "lucide-react";
import { Playlist, Track } from "@/types";
import { playlists } from "@/data/playlists";
import PlaylistCard from "@/components/playlist/PlaylistCard";
import { searchYouTube } from "@/lib/youtube";

import { useRouter } from "next/navigation";
import { useState } from "react";
import SearchBar from "@/components/search/SearchBar";
import SearchResults from "@/components/search/SearchResults";


type View = "home" | "detail" | "search";
export default function HomePage() {
  const route = useRouter()

  const [view, setView] = useState<View>("home");
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);

  // ── Search state ────────────────────────────
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Track[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const goHome = () => {
    setView("home");
    setSelectedPlaylist(null);
  };

  // ── Open a playlist ─────────────────────────
  const openPlaylist = (playlist: Playlist) => {
    const playlistId = playlist.id;
    route.push(`/playlist/${playlistId}`);
  };

  // ── Handle search submission ─────────────────
  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    setIsSearching(true);
    setSearchError(null);
    setView("search");

    try {
      const results = await searchYouTube(query, 15);
      setSearchResults(results);
    } catch (err: any) {
      setSearchError(err.message ?? "Something went wrong");
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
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

      {/* ── Search Bar — always visible ─────────── */}
      <div className="search-section">
        <SearchBar onSearch={handleSearch} isLoading={isSearching} />
      </div>
      {/* ── View Router  ─────────────────────────── */}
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

      {/* search displays */}
      {view === "search" && (
        <section className="home-section">

          {/* Back link */}
          <button className="back-btn" onClick={goHome} style={{ marginBottom: "20px" }}>
            ← Back to Playlists
          </button>

          {/* Loading skeleton */}
          {isSearching && (
            <div className="search-loading">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="search-skeleton" />
              ))}
            </div>
          )}

          {/* Error state */}
          {searchError && !isSearching && (
            <div className="search-error">
              <span>⚠️</span>
              <p>{searchError}</p>
            </div>
          )}

          {/* Results */}
          {!isSearching && !searchError && (
            <SearchResults results={searchResults} query={searchQuery} />
          )}
        </section>
      )}

    </div>
  );
}

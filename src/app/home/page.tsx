// ─────────────────────────────────────────────
//  Home Page 
// ─────────────────────────────────────────────

import { Music2, Heart } from "lucide-react";
import SearchBar from "@/components/search/SearchBar";
import PlaylistSection from "@/components/playlist/PlaylistSection";


export default function HomePage() {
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
      <div className="search-section" style={{ marginBottom: "14px" }}>
        <SearchBar isLoading={false} />
      </div>

      {/* ── View Router  ─────────────────────────── */}
       <PlaylistSection/>

    </div>
  );
}

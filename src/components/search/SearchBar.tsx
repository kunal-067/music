"use client";

// ─────────────────────────────────────────────
//  SearchBar
//  The input field + button that triggers a
//  YouTube Data API v3 search.
//  Props:
//    onSearch(query) — called when user submits
//    isLoading       — shows spinner on button
// ─────────────────────────────────────────────

import { useState, useRef } from "react";
import { Search, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface Props {
  text?:string,
  onSearch?: (query: string) => void;
  isLoading: boolean;
}

export default function SearchBar({ text, onSearch, isLoading }: Props) {
  const route = useRouter();

  const [query, setQuery] = useState(text || "");
  const inputRef = useRef<HTMLInputElement>(null);


  const homeSearch = (query: string) => {
    isLoading = true
    route.push(`/find?text=${query}`)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    if (onSearch) {
      onSearch(trimmed);
    } else {
      homeSearch(trimmed)
    }
  };

  // Also search on Enter key inside the input
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit(e as any);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-input-wrap">
        {/* Search icon inside the input */}
        <Search size={16} className="search-icon" />

        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="Search songs, artists… e.g. Arijit Singh"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          spellCheck={false}
        />

        {/* Clear button — shown when there's text */}
        {query && !isLoading && (
          <button
            type="button"
            className="search-clear"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label="Clear"
          >
            ✕
          </button>
        )}
      </div>

      <button
        type="submit"
        className="search-btn"
        disabled={isLoading || !query.trim()}
      >
        {isLoading ? (
          <Loader2 size={16} className="spin" />
        ) : (
          "Search"
        )}
      </button>
    </form>
  );
}

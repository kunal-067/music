'use client'
import SearchResults from '@/components/search/SearchResults';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { searchYouTube } from "@/lib/youtube";
import SearchBar from '@/components/search/SearchBar';
import { Track } from '@/types';
import { Heart, Music2 } from 'lucide-react';


const SearchPage = () => {
    const route = useRouter();
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get("text") || "";
    // ── Search state ────────────────────────────
    const [searchQuery, setSearchQuery] = useState(initialQuery);
    const [searchResults, setSearchResults] = useState<Track[]>([]);
    const [isSearching, setIsSearching] = useState(!!initialQuery || false);
    const [searchError, setSearchError] = useState<string | null>(null);

    useEffect(() => {
        if (initialQuery) {
            handleSearch(initialQuery)
        }
    }, [])
    const goHome = () => {
        route.push('/');
    };

    const handleSearch = async (query: string) => {
        setSearchQuery(query);
        setIsSearching(true);
        setSearchError(null);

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
            <header className="app-header">
                <div className="app-logo">
                    <Music2 size={22} />
                </div>
                <div className="app-branding">
                    <h1 className="app-name">Sidhanshi <Heart size={16} fill="currentColor" className="heart-icon" /></h1>
                    <p className="app-tagline">your little music corner ✨</p>
                </div>
            </header>


            <div className="search-section" style={{ marginBottom: "14px" }}>
                <SearchBar text={initialQuery} onSearch={handleSearch} isLoading={isSearching} />
            </div>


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
        </div>
    )
}

export default SearchPage
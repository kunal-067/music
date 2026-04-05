"use client"
import PlaylistDetail from "@/components/playlist/PlaylistDetail";
import { usePlayer } from "@/context/PlayerContext";
// import { playlists } from "@/data/playlists";
import { Music } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

export default function PlaylistPage() {
    const route = useRouter();
    const { id } = useParams();
    const {playlists} = usePlayer()
    const currentPlaylist = playlists.find((p) => p.id === id);

    if (!currentPlaylist) return (
        <div className="size-full flex justify-center items-center pt-16">
            <div className="search-empty">
                <Music size={32} className="search-empty-icon" />
                <p>No playlist found of name <strong>"{id}"</strong></p>
                <span>Try to play different song or artist name</span>
            </div>
        </div>
    )
    return (
        <div className="page">

            <PlaylistDetail playlist={currentPlaylist} onBack={() => route.back()} />

        </div>
    );
}

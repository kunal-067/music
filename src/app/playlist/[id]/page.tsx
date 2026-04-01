"use client"
import PlaylistDetail from "@/components/playlist/PlaylistDetail";
import { playlists } from "@/data/playlists";
import { useParams, useRouter } from "next/navigation";

export default function PlaylistPage({ params }: { params: { id: string } }) {
    const route = useRouter();
    const { id } = useParams();
    const currentPlaylist = playlists.find((p) => p.id === id);

    if (!currentPlaylist) return (
        <div className="page">
            <h1>Playlist not found</h1>
        </div>
    )
    return (
        <div className="page">

            <PlaylistDetail playlist={currentPlaylist} onBack={() => route.back()} />

        </div>
    );
}
